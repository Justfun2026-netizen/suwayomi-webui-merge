/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useMemo, useState } from 'react';
import pLimit from 'p-limit';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { Mangas } from '@/features/manga/services/Mangas.ts';
import { ForkMergeMode } from '@/lib/graphql/generated/graphql-base.types.ts';
import type { GetAutoMergePlanQuery } from '@/lib/graphql/generated/graphql.ts';

type Plan = GetAutoMergePlanQuery['autoMergePlan'];
type Group = Plan['groups'][number];
type Family = Plan['families'][number];
type Member = Group['members'][number];

type Job = {
    key: string;
    label: string;
    kind: 'group' | 'family';
    sourceMangaIds: number[];
    mode: ForkMergeMode;
    offsets: { sourceMangaId: number; offset: number }[];
    /** Name and cover for the merged manga (duplicate groups only; seasons keep the server default). */
    title?: string;
    coverSourceMangaId?: number;
};

type Outcome = { job: Job; ok: boolean; message: string };
type TabKey = 'duplicates' | 'seasons';

const BATCH_SIZE = 10;
const PAGE_SIZE = 40;

const sortedIds = (members: { mangaId: number }[]) =>
    members
        .map((member) => member.mangaId)
        .sort((left, right) => left - right)
        .join('-');

const groupKey = (group: Group) => `g:${sortedIds(group.members)}`;
const familyKey = (family: Family) => `f:${sortedIds(family.members.map((entry) => entry.member))}`;

/** Parses an offset the user typed; an empty or invalid text falls back to the suggested value. */
const parseOffset = (text: string | undefined, fallback: number) => {
    const value = Number(text);
    if (text === undefined || text.trim() === '' || Number.isNaN(value)) {
        return fallback;
    }
    return value;
};

const bucketColor = (bucket: string): 'success' | 'primary' | 'warning' => {
    if (bucket === 'STRONG') {
        return 'success';
    }
    if (bucket === 'LIKELY') {
        return 'primary';
    }
    return 'warning';
};

/** The cover of one entry, so a match can be judged by looking at it. */
const MemberCover = ({
    member,
}: {
    member: Pick<Member, 'title' | 'sourceId' | 'thumbnailUrl' | 'thumbnailUrlLastFetched'>;
}) => (
    <Avatar
        variant="rounded"
        alt={member.title}
        src={member.thumbnailUrl ? Mangas.getThumbnailUrl(member) : undefined}
        sx={{ width: 40, height: 56 }}
    >
        {member.title.slice(0, 1)}
    </Avatar>
);

/**
 * Fork F10b: the visible batch merge tool. One scan of the whole library produces duplicate groups
 * (the same series on several sources) and season families ("Tower of God", "Tower of God 2", ...).
 * Nothing is merged until the user confirms; the server reports every merge independently.
 */
export const AutoMergePanel = ({ mangaIds }: { mangaIds?: number[] }) => {
    const { t } = useLingui();
    const sourcesRequest = requestManager.useGetSourceList();

    const [plan, setPlan] = useState<Plan | null>(null);
    const [scanning, setScanning] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [includeBorderline, setIncludeBorderline] = useState(true);
    const [tab, setTab] = useState<TabKey>('duplicates');
    const [search, setSearch] = useState('');
    const [visible, setVisible] = useState(PAGE_SIZE);
    const [pickedKeys, setPickedKeys] = useState<string[]>([]);
    const [flipped, setFlipped] = useState<Record<string, number[]>>({});
    const [preferred, setPreferred] = useState<Record<string, number>>({});
    const [offsetText, setOffsetText] = useState<Record<string, string>>({});
    const [confirming, setConfirming] = useState(false);
    const [running, setRunning] = useState(false);
    const [progress, setProgress] = useState({ done: 0, total: 0 });
    const [outcomes, setOutcomes] = useState<Outcome[]>([]);

    const sourceNames = useMemo(() => {
        const names = new Map<string, string>();
        sourcesRequest.data?.sources.nodes.forEach((source) => names.set(source.id, source.displayName));
        return names;
    }, [sourcesRequest.data]);

    const sourceName = (sourceId: string) => sourceNames.get(sourceId) ?? sourceId;

    const isIncluded = (key: string, mangaId: number, byDefault: boolean) =>
        byDefault !== (flipped[key]?.includes(mangaId) ?? false);

    const flip = (key: string, mangaId: number) =>
        setFlipped((current) => {
            const list = current[key] ?? [];
            const next = list.includes(mangaId) ? list.filter((id) => id !== mangaId) : [...list, mangaId];
            return { ...current, [key]: next };
        });

    const orderedMembers = (group: Group): Member[] => {
        const first = preferred[groupKey(group)];
        if (first === undefined) {
            return group.members;
        }
        return [
            ...group.members.filter((member) => member.mangaId === first),
            ...group.members.filter((member) => member.mangaId !== first),
        ];
    };

    const groupJob = (group: Group): Job | null => {
        const key = groupKey(group);
        const ids = orderedMembers(group)
            .filter((member) => isIncluded(key, member.mangaId, true))
            .map((member) => member.mangaId);
        if (ids.length < 2) {
            return null;
        }
        const sequence = group.recommendedMode === 'SEQUENCE';
        return {
            key,
            label: group.suggestedTitle || group.members[0]?.title || key,
            kind: 'group',
            sourceMangaIds: ids,
            mode: sequence ? ForkMergeMode.Sequence : ForkMergeMode.Mirror,
            offsets: sequence
                ? ids.map((id) => ({
                      sourceMangaId: id,
                      offset: parseOffset(
                          offsetText[`${key}:${id}`],
                          group.members.find((member) => member.mangaId === id)?.suggestedOffset ?? 0,
                      ),
                  }))
                : [],
            title: group.suggestedTitle || undefined,
            coverSourceMangaId: ids[0],
        };
    };

    const familyJob = (family: Family): Job | null => {
        const key = familyKey(family);
        const included = family.members.filter((entry) => isIncluded(key, entry.member.mangaId, entry.defaultSelected));
        const distinctSeasons = new Set(included.map((entry) => entry.ordinal)).size;
        if (included.length < 2 || distinctSeasons !== included.length) {
            return null;
        }
        return {
            key,
            label: family.title,
            kind: 'family',
            sourceMangaIds: included.map((entry) => entry.member.mangaId),
            mode: ForkMergeMode.Sequence,
            offsets: included.map((entry) => ({
                sourceMangaId: entry.member.mangaId,
                offset: parseOffset(offsetText[`${key}:${entry.member.mangaId}`], entry.suggestedOffset),
            })),
        };
    };

    const jobFor = (key: string): Job | null => {
        const group = plan?.groups.find((candidate) => groupKey(candidate) === key);
        if (group) {
            return groupJob(group);
        }
        const family = plan?.families.find((candidate) => familyKey(candidate) === key);
        return family ? familyJob(family) : null;
    };

    const jobs = pickedKeys.map(jobFor).filter((job): job is Job => job !== null);
    const usedIds = new Set(jobs.flatMap((job) => job.sourceMangaIds));

    const togglePicked = (key: string, allIds: number[]) => {
        if (pickedKeys.includes(key)) {
            setPickedKeys(pickedKeys.filter((picked) => picked !== key));
            return;
        }
        if (allIds.some((id) => usedIds.has(id))) {
            setError(t`A manga can only be in one selected merge. Unselect the other group that contains it first.`);
            return;
        }
        setError(null);
        setPickedKeys([...pickedKeys, key]);
    };

    const scan = async () => {
        setScanning(true);
        setError(null);
        setOutcomes([]);
        try {
            const { data } = await requestManager.getAutoMergePlan({ limit: 500, includeBorderline, mangaIds })
                .response;
            if (!data?.autoMergePlan) {
                throw new Error(t`The server returned no plan.`);
            }
            setPlan(data.autoMergePlan);
            setPickedKeys([]);
            setFlipped({});
            setPreferred({});
            setOffsetText({});
            setVisible(PAGE_SIZE);
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setScanning(false);
        }
    };

    const removeKeys = (keys: string[]) => {
        setPlan((current) =>
            current
                ? {
                      ...current,
                      groups: current.groups.filter((group) => !keys.includes(groupKey(group))),
                      families: current.families.filter((family) => !keys.includes(familyKey(family))),
                  }
                : current,
        );
        setPickedKeys((current) => current.filter((key) => !keys.includes(key)));
    };

    /** "Not the same series": remembers the pairs on the server so the scan never suggests them again. */
    const dismiss = async (key: string, pairs: [number, number][]) => {
        setError(null);
        try {
            const limit = pLimit(1);
            await Promise.all(
                pairs.map((pair) =>
                    limit(
                        () =>
                            requestManager.ignoreDuplicatePair({ input: { mangaIdA: pair[0], mangaIdB: pair[1] } })
                                .response,
                    ),
                ),
            );
            removeKeys([key]);
        } catch (e) {
            setError(getErrorMessage(e));
        }
    };

    const runJobs = async (toRun: Job[]) => {
        setConfirming(false);
        setRunning(true);
        setError(null);
        setProgress({ done: 0, total: toRun.length });
        const collected: Outcome[] = [];
        const chunks: Job[][] = [];
        for (let start = 0; start < toRun.length; start += BATCH_SIZE) {
            chunks.push(toRun.slice(start, start + BATCH_SIZE));
        }
        try {
            const limit = pLimit(1);
            await Promise.all(
                chunks.map((chunk) =>
                    limit(async () => {
                        const { data } = await requestManager.createMerges({
                            input: {
                                merges: chunk.map((job) => ({
                                    sourceMangaIds: job.sourceMangaIds,
                                    mode: job.mode,
                                    offsets: job.offsets,
                                    title: job.title,
                                    coverSourceMangaId: job.coverSourceMangaId,
                                })),
                            },
                        }).response;
                        const results = data?.createMerges.results ?? [];
                        chunk.forEach((job, index) => {
                            const result = results.find((candidate) => candidate.index === index);
                            const failure = `${result?.errorCode ?? t`FAILED`} ${result?.errorMessage ?? ''}`;
                            collected.push({
                                job,
                                ok: !!result?.ok,
                                message: result?.ok ? t`Merged into #${result.mergedMangaId}` : failure,
                            });
                        });
                        setProgress({ done: collected.length, total: toRun.length });
                        setOutcomes([...collected]);
                    }),
                ),
            );
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setRunning(false);
            const merged = collected.filter((outcome) => outcome.ok).map((outcome) => outcome.job.key);
            if (merged.length) {
                makeToast(t`${merged.length} merges created.`, 'success');
                removeKeys(merged);
            }
        }
    };

    const matches = (title: string) => !search.trim() || title.toLowerCase().includes(search.trim().toLowerCase());
    const groups = (plan?.groups ?? []).filter((group) => group.members.some((member) => matches(member.title)));
    const families = (plan?.families ?? []).filter((family) => matches(family.title));
    const failed = outcomes.filter((outcome) => !outcome.ok);

    const selectBucket = (bucketNames: string[]) => {
        const picked = new Set(pickedKeys);
        const used = new Set(usedIds);
        (plan?.groups ?? [])
            .filter((group) => bucketNames.includes(group.bucket))
            .forEach((group) => {
                const ids = group.members.map((member) => member.mangaId);
                if (!ids.some((id) => used.has(id))) {
                    ids.forEach((id) => used.add(id));
                    picked.add(groupKey(group));
                }
            });
        setPickedKeys([...picked]);
    };

    const bucketLabel = (bucket: string) => {
        if (bucket === 'STRONG') {
            return t`Strong`;
        }
        if (bucket === 'LIKELY') {
            return t`Likely`;
        }
        return t`Borderline`;
    };

    const warningText = (code: string) => {
        if (code === 'SAME_SEASON_ALTERNATIVES') {
            return t`Some seasons exist on more than one source; only the entry with the most chapters is selected.`;
        }
        if (code === 'ORDINAL_GAP') {
            return t`A season number is missing in this chain.`;
        }
        if (code === 'NO_CHAPTERS') {
            return t`A season has no chapters yet, so its offset is a guess.`;
        }
        if (code === 'DIFFERENT_CREATORS') {
            return t`The seasons list different authors. Check that they really belong together.`;
        }
        return code;
    };

    const memberLine = (member: Pick<Member, 'sourceId' | 'chapterCount'>) =>
        `${sourceName(member.sourceId)} · ${t`${member.chapterCount} chapters`}`;

    const selectedCount = mangaIds?.length ?? 0;
    let scanLabel = t`Scan library`;
    if (plan) {
        scanLabel = t`Scan again`;
    } else if (selectedCount > 0) {
        scanLabel = t`Scan ${selectedCount} selected`;
    }

    return (
        <Stack spacing={2}>
            <Typography variant="body2" color="text.secondary">
                {selectedCount > 0
                    ? t`Scans only the ${selectedCount} entries you selected in the library, comparing them with each other.`
                    : t`Scans your whole library.`}{' '}
                {t`Duplicates are the same series on different sources. Seasons are parts of one series that sources list separately, for example "Tower of God", "Tower of God 2" and "Tower of God (Kami no Tou) 3". Nothing changes until you confirm.`}
            </Typography>
            <Stack direction="row" spacing={2} useFlexGap sx={{ alignItems: 'center', flexWrap: 'wrap' }}>
                <Button variant="contained" onClick={scan} disabled={scanning || running}>
                    {scanLabel}
                </Button>
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={includeBorderline}
                            onChange={(event) => setIncludeBorderline(event.target.checked)}
                        />
                    }
                    label={t`Include borderline matches`}
                />
            </Stack>
            {scanning && <LinearProgress />}
            {error && <Alert severity="error">{error}</Alert>}
            {plan && (
                <Typography variant="caption" color="text.secondary">
                    {t`${plan.stats.libraryCount} manga scanned, ${plan.stats.candidatePairs} pairs compared in ${plan.stats.durationMs} ms.`}
                </Typography>
            )}
            {plan && !plan.groups.length && !plan.families.length && (
                <Alert severity="info">{t`No duplicates or seasons found. Your library has no similar entries to merge yet.`}</Alert>
            )}
            {plan && (!!plan.groups.length || !!plan.families.length) && (
                <>
                    <Tabs value={tab} onChange={(_, value: TabKey) => setTab(value)} variant="scrollable">
                        <Tab value="duplicates" label={t`Duplicates (${plan.groups.length})`} />
                        <Tab value="seasons" label={t`Seasons (${plan.families.length})`} />
                    </Tabs>
                    <TextField
                        size="small"
                        label={t`Filter by title`}
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </>
            )}
            {plan && tab === 'duplicates' && (
                <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                    <Button size="small" onClick={() => selectBucket(['STRONG'])}>
                        {t`Select all strong (${plan.stats.strongGroups})`}
                    </Button>
                    <Button size="small" onClick={() => selectBucket(['STRONG', 'LIKELY'])}>
                        {t`Select strong and likely`}
                    </Button>
                    <Button size="small" onClick={() => setPickedKeys([])}>
                        {t`Clear selection`}
                    </Button>
                </Stack>
            )}
            {plan &&
                tab === 'duplicates' &&
                groups.slice(0, visible).map((group) => {
                    const key = groupKey(group);
                    const members = orderedMembers(group);
                    const sequence = group.recommendedMode === 'SEQUENCE';
                    const pairs = group.pairs.map((pair): [number, number] => [pair.mangaIdA, pair.mangaIdB]);
                    return (
                        <Card key={key} variant="outlined">
                            <CardContent>
                                <Stack spacing={1}>
                                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                        <Checkbox
                                            checked={pickedKeys.includes(key)}
                                            onChange={() =>
                                                togglePicked(
                                                    key,
                                                    group.members.map((m) => m.mangaId),
                                                )
                                            }
                                            slotProps={{ input: { 'aria-label': t`Select this group` } }}
                                        />
                                        <Chip
                                            size="small"
                                            color={bucketColor(group.bucket)}
                                            label={bucketLabel(group.bucket)}
                                        />
                                        <Typography variant="body2">{t`${group.score}% match`}</Typography>
                                        {sequence && (
                                            <Chip size="small" variant="outlined" label={t`Parts chained in order`} />
                                        )}
                                        <Box sx={{ flexGrow: 1 }} />
                                        <Button size="small" color="inherit" onClick={() => dismiss(key, pairs)}>
                                            {t`Not the same`}
                                        </Button>
                                    </Stack>
                                    {group.suggestedTitle && (
                                        <Typography sx={{ fontWeight: 'bold' }}>{group.suggestedTitle}</Typography>
                                    )}
                                    {!!group.reasons.length && (
                                        <Typography variant="caption" color="text.secondary">
                                            {group.reasons.join(' · ')}
                                        </Typography>
                                    )}
                                    {group.warnings.map((warning) => (
                                        <Typography key={warning} variant="caption" color="warning.main">
                                            {warning}
                                        </Typography>
                                    ))}
                                    {members.map((member, index) => (
                                        <Stack
                                            key={member.mangaId}
                                            direction="row"
                                            spacing={1}
                                            sx={{ alignItems: 'center' }}
                                        >
                                            <Checkbox
                                                checked={isIncluded(key, member.mangaId, true)}
                                                onChange={() => flip(key, member.mangaId)}
                                                slotProps={{ input: { 'aria-label': t`Include this entry` } }}
                                            />
                                            <MemberCover member={member} />
                                            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                                                <Typography noWrap>{member.title}</Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {memberLine(member)}
                                                </Typography>
                                            </Box>
                                            {sequence && (
                                                <TextField
                                                    size="small"
                                                    type="number"
                                                    label={t`Chapter offset`}
                                                    disabled={!isIncluded(key, member.mangaId, true)}
                                                    sx={{ width: 140 }}
                                                    value={
                                                        offsetText[`${key}:${member.mangaId}`] ??
                                                        String(member.suggestedOffset)
                                                    }
                                                    onChange={(event) =>
                                                        setOffsetText((current) => ({
                                                            ...current,
                                                            [`${key}:${member.mangaId}`]: event.target.value,
                                                        }))
                                                    }
                                                />
                                            )}
                                            {sequence && <Chip size="small" label={t`Part ${index + 1}`} />}
                                            {!sequence && index === 0 && (
                                                <Chip
                                                    size="small"
                                                    color="primary"
                                                    variant="outlined"
                                                    label={t`Preferred`}
                                                />
                                            )}
                                            {!sequence && index > 0 && (
                                                <Button
                                                    size="small"
                                                    onClick={() =>
                                                        setPreferred((current) => ({
                                                            ...current,
                                                            [key]: member.mangaId,
                                                        }))
                                                    }
                                                >
                                                    {t`Make preferred`}
                                                </Button>
                                            )}
                                        </Stack>
                                    ))}
                                </Stack>
                            </CardContent>
                        </Card>
                    );
                })}
            {plan &&
                tab === 'seasons' &&
                families.slice(0, visible).map((family) => {
                    const key = familyKey(family);
                    const job = familyJob(family);
                    const pairs: [number, number][] = [];
                    family.members.forEach((left) =>
                        family.members.forEach((right) => {
                            if (left.member.mangaId < right.member.mangaId && left.ordinal !== right.ordinal) {
                                pairs.push([left.member.mangaId, right.member.mangaId]);
                            }
                        }),
                    );
                    return (
                        <Card key={key} variant="outlined">
                            <CardContent>
                                <Stack spacing={1}>
                                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                        <Checkbox
                                            checked={pickedKeys.includes(key)}
                                            disabled={!job}
                                            onChange={() => togglePicked(key, job?.sourceMangaIds ?? [])}
                                            slotProps={{ input: { 'aria-label': t`Select this series` } }}
                                        />
                                        <Typography sx={{ fontWeight: 'bold' }}>{family.title}</Typography>
                                        <Chip size="small" variant="outlined" label={t`Seasons chained in order`} />
                                        <Box sx={{ flexGrow: 1 }} />
                                        <Button size="small" color="inherit" onClick={() => dismiss(key, pairs)}>
                                            {t`Not a series`}
                                        </Button>
                                    </Stack>
                                    {family.warnings.map((code) => (
                                        <Alert key={code} severity="warning">
                                            {warningText(code)}
                                        </Alert>
                                    ))}
                                    {family.members.map((entry) => {
                                        const id = entry.member.mangaId;
                                        const included = isIncluded(key, id, entry.defaultSelected);
                                        return (
                                            <Stack key={id} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                                <Checkbox
                                                    checked={included}
                                                    onChange={() => flip(key, id)}
                                                    slotProps={{ input: { 'aria-label': t`Include this season` } }}
                                                />
                                                <MemberCover member={entry.member} />
                                                <Chip size="small" label={t`Season ${entry.ordinal}`} />
                                                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                                                    <Typography noWrap>{entry.member.title}</Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {memberLine(entry.member)}
                                                    </Typography>
                                                </Box>
                                                <TextField
                                                    size="small"
                                                    type="number"
                                                    label={t`Chapter offset`}
                                                    disabled={!included}
                                                    sx={{ width: 140 }}
                                                    value={offsetText[`${key}:${id}`] ?? String(entry.suggestedOffset)}
                                                    onChange={(event) =>
                                                        setOffsetText((current) => ({
                                                            ...current,
                                                            [`${key}:${id}`]: event.target.value,
                                                        }))
                                                    }
                                                />
                                            </Stack>
                                        );
                                    })}
                                    {!job && (
                                        <Typography variant="caption" color="text.secondary">
                                            {t`Pick at least two different seasons to merge.`}
                                        </Typography>
                                    )}
                                </Stack>
                            </CardContent>
                        </Card>
                    );
                })}
            {plan && (tab === 'duplicates' ? groups.length : families.length) > visible && (
                <Button onClick={() => setVisible(visible + PAGE_SIZE)}>{t`Show more`}</Button>
            )}
            {running && (
                <Stack spacing={1}>
                    <LinearProgress variant="determinate" value={(progress.done / Math.max(progress.total, 1)) * 100} />
                    <Typography variant="caption">{t`${progress.done} of ${progress.total} merges done`}</Typography>
                </Stack>
            )}
            {!!outcomes.length && (
                <Stack spacing={1}>
                    {outcomes.map((outcome) => (
                        <Alert key={outcome.job.key} severity={outcome.ok ? 'success' : 'error'}>
                            {`${outcome.job.label}: ${outcome.message}`}
                        </Alert>
                    ))}
                    {!!failed.length && !running && (
                        <Button onClick={() => runJobs(failed.map((outcome) => outcome.job))}>
                            {t`Retry ${failed.length} failed`}
                        </Button>
                    )}
                </Stack>
            )}
            <Box sx={{ position: 'sticky', bottom: 0, py: 1, bgcolor: 'background.default' }}>
                <Button
                    variant="contained"
                    color="primary"
                    disabled={!jobs.length || running}
                    onClick={() => setConfirming(true)}
                >
                    {t`Merge ${jobs.length} selected`}
                </Button>
            </Box>
            <Dialog open={confirming} onClose={() => setConfirming(false)} fullWidth maxWidth="sm">
                <DialogTitle>{t`Create these merges?`}</DialogTitle>
                <DialogContent>
                    <Stack spacing={1}>
                        <Typography variant="body2">
                            {t`${jobs.filter((job) => job.kind === 'group').length} duplicate groups and ${jobs.filter((job) => job.kind === 'family').length} season chains will be merged. The original entries are kept, and each merge can be reviewed and undone in the History tab of Merge & library tools.`}
                        </Typography>
                        {jobs.slice(0, 20).map((job) => (
                            <Typography key={job.key} variant="caption">
                                {`${job.label} (${job.sourceMangaIds.length})`}
                            </Typography>
                        ))}
                        {jobs.length > 20 && (
                            <Typography variant="caption">{t`and ${jobs.length - 20} more`}</Typography>
                        )}
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirming(false)}>{t`Cancel`}</Button>
                    <Button variant="contained" onClick={() => runJobs(jobs)}>
                        {t`Merge`}
                    </Button>
                </DialogActions>
            </Dialog>
        </Stack>
    );
};
