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
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import { GET_MANGAS_LIBRARY } from '@/lib/graphql/manga/MangaQuery.ts';
import { MangaCover, useMangaInfo } from '@/features/fork/components/MangaCovers.tsx';
import { MergeProgressOverlay } from '@/features/fork/components/MergeProgressOverlay.tsx';
import type {
    GetDuplicateCandidatesQuery,
    GetMangasLibraryQuery,
    GetMangasLibraryQueryVariables,
    GetMergePreviewQuery,
} from '@/lib/graphql/generated/graphql.ts';
import type { ForkBatchMergeResultType } from '@/lib/graphql/generated/graphql-base.types.ts';

type Candidate = GetDuplicateCandidatesQuery['duplicateCandidates'][number];
type Manga = GetMangasLibraryQuery['mangas']['nodes'][number];
type Preview = GetMergePreviewQuery['mergePreview'];
type Match = { key: string; sourceMangaIds: [number, number]; candidate?: Candidate };
type BatchOutcome = ForkBatchMergeResultType;

const pairKey = (left: number, right: number) => `${Math.min(left, right)}-${Math.max(left, right)}`;

/** D20: every group must have a fresh server preview and explicit selection before batch execution. */
export const BatchMergePanel = () => {
    const { t } = useLingui();
    const { data, refetch } = requestManager.useGetDuplicateCandidates({ limit: 1000 });
    const candidates = data?.duplicateCandidates ?? [];
    const [activeTab, setActiveTab] = useState<'matches' | 'unmatched'>('matches');
    const [selected, setSelected] = useState<string[]>([]);
    const [manualMatches, setManualMatches] = useState<Match[]>([]);
    const [previews, setPreviews] = useState<Record<string, Preview>>({});
    const [previewErrors, setPreviewErrors] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState(false);
    const [creating, setCreating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [confirming, setConfirming] = useState(false);
    const [outcomes, setOutcomes] = useState<Array<{ match: Match; outcome: BatchOutcome }>>([]);
    const [library, setLibrary] = useState<Manga[] | null>(null);
    const [libraryBusy, setLibraryBusy] = useState(false);
    const [libraryError, setLibraryError] = useState<string | null>(null);
    const [librarySearch, setLibrarySearch] = useState('');
    const [unmatchedSelected, setUnmatchedSelected] = useState<number[]>([]);
    const [unmatchedVisibleCount, setUnmatchedVisibleCount] = useState(100);
    const [matchVisibleCount, setMatchVisibleCount] = useState(100);

    const matches = useMemo<Match[]>(
        () => [
            ...candidates.map((candidate) => ({
                key: pairKey(candidate.mangaIdA, candidate.mangaIdB),
                sourceMangaIds: [candidate.mangaIdA, candidate.mangaIdB] as [number, number],
                candidate,
            })),
            ...manualMatches,
        ],
        [candidates, manualMatches],
    );
    const matchesByKey = useMemo(() => new Map(matches.map((match) => [match.key, match])), [matches]);
    // Titles and covers are only fetched for the rows that are shown, so a long match list stays one small query.
    const mangaInfo = useMangaInfo(matches.slice(0, matchVisibleCount).flatMap((match) => match.sourceMangaIds));
    const infoOf = (id: number) => mangaInfo.get(id) ?? { title: `#${id}` };
    const selectedMatches = selected.map((key) => matchesByKey.get(key)).filter((match): match is Match => !!match);
    const candidateMangaIds = useMemo(
        () => new Set(candidates.flatMap(({ mangaIdA, mangaIdB }) => [mangaIdA, mangaIdB])),
        [candidates],
    );

    const loadPreview = async (match: Match) => {
        const { data: result } = await requestManager.getMergePreview({
            input: { sourceMangaIds: match.sourceMangaIds },
        }).response;
        if (!result?.mergePreview) {
            throw new Error(t`The server returned no preview for this pair.`);
        }
        setPreviews((current) => ({ ...current, [match.key]: result.mergePreview }));
        setPreviewErrors((current) => ({ ...current, [match.key]: '' }));
    };

    const previewSelected = async () => {
        setBusy(true);
        setError(null);
        setPreviews((current) => {
            const next = { ...current };
            selectedMatches.forEach(({ key }) => delete next[key]);
            return next;
        });
        const limit = pLimit(5);
        await Promise.all(
            selectedMatches.map((match) =>
                limit(async () => {
                    try {
                        await loadPreview(match);
                    } catch (e) {
                        setPreviewErrors((current) => ({ ...current, [match.key]: getErrorMessage(e) }));
                    }
                }),
            ),
        );
        setBusy(false);
    };

    const previewMatch = async (match: Match) => {
        setBusy(true);
        setPreviews((current) => {
            const next = { ...current };
            delete next[match.key];
            return next;
        });
        setPreviewErrors((current) => ({ ...current, [match.key]: '' }));
        try {
            await loadPreview(match);
        } catch (e) {
            setPreviewErrors((current) => ({ ...current, [match.key]: getErrorMessage(e) }));
        } finally {
            setBusy(false);
        }
    };

    const toggleMatch = (match: Match) => {
        if (selected.includes(match.key)) {
            setSelected(selected.filter((key) => key !== match.key));
            return;
        }
        const usedIds = new Set(selectedMatches.flatMap(({ sourceMangaIds }) => sourceMangaIds));
        if (match.sourceMangaIds.some((id) => usedIds.has(id))) {
            setError(t`A manga can only be included in one selected merge. Deselect the overlapping match first.`);
            return;
        }
        setError(null);
        setSelected([...selected, match.key]);
    };

    const ignoreMatch = async (match: Match) => {
        const { candidate } = match;
        if (!candidate) {
            return;
        }
        setBusy(true);
        setError(null);
        try {
            await requestManager.ignoreDuplicatePair({
                input: { mangaIdA: candidate.mangaIdA, mangaIdB: candidate.mangaIdB },
            }).response;
            setSelected((current) => current.filter((key) => key !== match.key));
            setPreviews((current) => {
                const next = { ...current };
                delete next[match.key];
                return next;
            });
            await refetch();
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    const refreshMatches = async () => {
        setSelected([]);
        setPreviews({});
        setPreviewErrors({});
        setOutcomes([]);
        await refetch();
    };

    const loadLibrary = async () => {
        if (library || libraryBusy) {
            return;
        }
        setLibraryBusy(true);
        setLibraryError(null);
        try {
            const mangas: Manga[] = [];
            const loadPage = async (after?: string | null): Promise<void> => {
                const variables: GetMangasLibraryQueryVariables = {
                    first: 100,
                    after,
                    condition: { inLibrary: true },
                };
                const { data: page } = await requestManager.getMangas<
                    GetMangasLibraryQuery,
                    GetMangasLibraryQueryVariables
                >(GET_MANGAS_LIBRARY, variables).response;
                if (!page) {
                    throw new Error(t`The library query returned no data.`);
                }
                const { nodes, pageInfo } = page.mangas;
                mangas.push(...nodes);
                if (pageInfo.hasNextPage) {
                    await loadPage(pageInfo.endCursor);
                }
            };
            await loadPage();
            setLibrary(mangas);
        } catch (e) {
            setLibraryError(getErrorMessage(e));
        } finally {
            setLibraryBusy(false);
        }
    };

    const unmatched = (library ?? []).filter((manga) => !candidateMangaIds.has(manga.id));
    const filteredUnmatched = unmatched.filter((manga) =>
        manga.title.toLocaleLowerCase().includes(librarySearch.toLocaleLowerCase()),
    );
    const addManualMatch = () => {
        const ids = [...unmatchedSelected] as [number, number];
        const key = `manual-${pairKey(ids[0], ids[1])}`;
        if (matchesByKey.has(key) || matchesByKey.has(pairKey(ids[0], ids[1]))) {
            setError(t`That pair is already in the review list.`);
            return;
        }
        setManualMatches((current) => [...current, { key, sourceMangaIds: ids }]);
        setUnmatchedSelected([]);
        setActiveTab('matches');
        setError(null);
    };

    const createSelected = async () => {
        setBusy(true);
        setCreating(true);
        setError(null);
        setConfirming(false);
        try {
            const { data: result } = await requestManager.createMerges({
                input: { merges: selectedMatches.map(({ sourceMangaIds }) => ({ sourceMangaIds })) },
            }).response;
            if (!result?.createMerges) {
                throw new Error(t`The server returned no batch result.`);
            }
            const batchResults = result.createMerges.results;
            setOutcomes(
                batchResults.flatMap((outcome) => {
                    const match = selectedMatches[outcome.index];
                    return match ? [{ match, outcome }] : [];
                }),
            );
            const successfulKeys = batchResults
                .filter((outcome) => outcome.ok)
                .map((outcome) => selectedMatches[outcome.index]?.key)
                .filter((key): key is string => !!key);
            setSelected((current) => current.filter((key) => !successfulKeys.includes(key)));
            setLibrary(null);
            await refetch();
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setBusy(false);
            setCreating(false);
        }
    };

    const allSelectedPreviewed = selectedMatches.length > 0 && selectedMatches.every((match) => previews[match.key]);

    return (
        <Stack spacing={2}>
            <Typography variant="body2">
                {t`Review each proposed pair, inspect the exact server-generated chapter preview, and select only the groups you want to merge. Each selected group runs independently; a failure in one does not undo the others. Source manga are not deleted.`}
            </Typography>
            <Tabs
                value={activeTab}
                onChange={(_, value: 'matches' | 'unmatched') => {
                    setActiveTab(value);
                    if (value === 'unmatched') {
                        void loadLibrary();
                    }
                }}
                variant="scrollable"
            >
                <Tab value="matches" label={t`Matches (${candidates.length})`} />
                <Tab value="unmatched" label={t`No candidate`} />
            </Tabs>

            {activeTab === 'matches' && (
                <>
                    <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
                        <Button disabled={busy || !selectedMatches.length} onClick={() => void previewSelected()}>
                            {t`Preview selected (${selectedMatches.length})`}
                        </Button>
                        <Button
                            variant="contained"
                            disabled={busy || !allSelectedPreviewed}
                            onClick={() => setConfirming(true)}
                        >
                            {t`Create selected merges`}
                        </Button>
                        <Button disabled={busy} onClick={() => void refreshMatches()}>
                            {t`Refresh matches`}
                        </Button>
                    </Stack>
                    {candidates.length === 1000 && (
                        <Alert severity="info">
                            {t`The duplicate service returns at most 1,000 candidate pairs. Items in “No candidate” have no pair in this returned set; they are not proof that two titles are unrelated.`}
                        </Alert>
                    )}
                    {!matches.length && <Typography>{t`No possible duplicates found.`}</Typography>}
                    <List>
                        {matches.slice(0, matchVisibleCount).map((match) => {
                            const preview = previews[match.key];
                            const { candidate } = match;
                            return (
                                <Stack
                                    key={match.key}
                                    spacing={1}
                                    sx={{ borderBottom: 1, borderColor: 'divider', py: 1 }}
                                >
                                    <ListItem
                                        secondaryAction={
                                            <Button disabled={busy} onClick={() => void previewMatch(match)}>
                                                {preview ? t`Refresh preview` : t`Preview`}
                                            </Button>
                                        }
                                    >
                                        <Checkbox
                                            checked={selected.includes(match.key)}
                                            disabled={busy}
                                            onChange={() => toggleMatch(match)}
                                            slotProps={{
                                                input: {
                                                    'aria-label': t`Select match ${match.sourceMangaIds[0]} and ${match.sourceMangaIds[1]}`,
                                                },
                                            }}
                                        />
                                        <ListItemAvatar sx={{ display: 'flex', gap: 0.5 }}>
                                            {match.sourceMangaIds.map((id) => (
                                                <MangaCover key={id} info={infoOf(id)} width={36} height={50} />
                                            ))}
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary={`${infoOf(match.sourceMangaIds[0]).title} ↔ ${infoOf(match.sourceMangaIds[1]).title}${candidate ? ` · ${candidate.score}%` : ` · ${t`manual pair`}`}`}
                                            secondary={
                                                candidate
                                                    ? `${candidate.sequelBlocked ? `${t`Different season or part`} · ` : ''}${candidate.breakdown.map((signal) => `${signal.signal} ${Math.round(signal.similarity * 100)}%`).join(' · ')}`
                                                    : t`Manually paired from the no-candidate list`
                                            }
                                        />
                                    </ListItem>
                                    {candidate && (
                                        <Button
                                            disabled={busy}
                                            onClick={() => void ignoreMatch(match)}
                                            sx={{ alignSelf: 'flex-start', ml: 7 }}
                                        >
                                            {t`Not a duplicate`}
                                        </Button>
                                    )}
                                    {preview && (
                                        <Stack spacing={1} sx={{ pl: 7, pr: 2 }}>
                                            <Alert severity={preview.warnings.length ? 'warning' : 'info'}>
                                                {preview.sources
                                                    .map((source) => `${source.title} (${source.chapterCount})`)
                                                    .join(' + ')}
                                                {` · ${t`Result`}: ${preview.chapterCount} ${t`chapters`}`}
                                                {preview.warnings.map((warning) => (
                                                    <div key={warning}>{warning}</div>
                                                ))}
                                            </Alert>
                                            <List dense>
                                                {preview.entries.map((entry) => (
                                                    <ListItem key={entry.entryKey}>
                                                        <ListItemText
                                                            primary={`${entry.number >= 0 ? `${entry.number} · ` : ''}${entry.name}`}
                                                            secondary={`${preview.sources.find((source) => source.sourceMangaId === entry.sourceMangaId)?.title ?? `#${entry.sourceMangaId}`}${entry.fallbackSourceMangaIds.length ? ` · ${t`Fallback sources`}: ${entry.fallbackSourceMangaIds.join(', ')}` : ''}${entry.needsManualChoice ? ` · ${t`Needs a manual source choice`}` : ''}`}
                                                        />
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </Stack>
                                    )}
                                    {previewErrors[match.key] && (
                                        <Alert severity="error">{previewErrors[match.key]}</Alert>
                                    )}
                                </Stack>
                            );
                        })}
                    </List>
                    {matches.length > matchVisibleCount && (
                        <Button onClick={() => setMatchVisibleCount((count) => count + 100)}>
                            {t`Show 100 more matches`}
                        </Button>
                    )}
                    {confirming && (
                        <Alert
                            severity="warning"
                            action={
                                <Stack direction="row" spacing={1}>
                                    <Button color="inherit" onClick={() => setConfirming(false)}>{t`Cancel`}</Button>
                                    <Button
                                        color="inherit"
                                        disabled={busy}
                                        onClick={() => void createSelected()}
                                    >{t`Confirm batch`}</Button>
                                </Stack>
                            }
                        >
                            {t`Create ${selectedMatches.length} selected merge(s)? Each group will be applied separately. Source manga and their data are retained.`}
                        </Alert>
                    )}
                </>
            )}

            {activeTab === 'unmatched' && (
                <Stack spacing={2}>
                    <Alert severity="info">
                        {t`These library manga do not appear in the current candidate results. This is not a deletion list; nothing here is changed unless you manually pair two items, preview them, select the pair, and confirm.`}
                    </Alert>
                    {libraryBusy && <Typography>{t`Loading the library…`}</Typography>}
                    {libraryError && <Alert severity="error">{libraryError}</Alert>}
                    {library && (
                        <>
                            <Typography>{t`${unmatched.length} manga have no pair in the current candidate set.`}</Typography>
                            <TextField
                                size="small"
                                label={t`Filter unmatched manga`}
                                value={librarySearch}
                                onChange={(event) => {
                                    setLibrarySearch(event.target.value);
                                    setUnmatchedVisibleCount(100);
                                }}
                            />
                            <Button disabled={unmatchedSelected.length !== 2} onClick={addManualMatch}>
                                {t`Add selected pair to review`}
                            </Button>
                            <List>
                                {filteredUnmatched.slice(0, unmatchedVisibleCount).map((manga) => (
                                    <ListItem key={manga.id}>
                                        <Checkbox
                                            checked={unmatchedSelected.includes(manga.id)}
                                            disabled={
                                                !unmatchedSelected.includes(manga.id) && unmatchedSelected.length >= 2
                                            }
                                            onChange={() =>
                                                setUnmatchedSelected((current) =>
                                                    current.includes(manga.id)
                                                        ? current.filter((id) => id !== manga.id)
                                                        : [...current, manga.id],
                                                )
                                            }
                                            slotProps={{ input: { 'aria-label': t`Select ${manga.title}` } }}
                                        />
                                        <ListItemAvatar>
                                            <MangaCover info={manga} />
                                        </ListItemAvatar>
                                        <ListItemText primary={manga.title} secondary={`#${manga.id}`} />
                                    </ListItem>
                                ))}
                            </List>
                            {filteredUnmatched.length > unmatchedVisibleCount && (
                                <Button onClick={() => setUnmatchedVisibleCount((count) => count + 100)}>
                                    {t`Show 100 more`}
                                </Button>
                            )}
                        </>
                    )}
                </Stack>
            )}

            {outcomes.length > 0 && (
                <Stack spacing={1}>
                    <Typography variant="h6">{t`Batch results`}</Typography>
                    {outcomes.map(({ match, outcome }) => (
                        <Alert key={`${match.key}-${outcome.index}`} severity={outcome.ok ? 'success' : 'error'}>
                            {`#${match.sourceMangaIds[0]} ↔ #${match.sourceMangaIds[1]}: ${outcome.ok ? `${t`created merged manga`} #${outcome.mergedMangaId}` : `${outcome.errorCode ?? t`failed`} · ${outcome.errorMessage ?? ''}`}`}
                        </Alert>
                    ))}
                </Stack>
            )}
            <MergeProgressOverlay active={creating} />
            {error && <Alert severity="error">{error}</Alert>}
        </Stack>
    );
};
