/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { AwaitableComponent } from 'awaitable-component';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import type { ForkFeatures } from '@/features/fork/hooks/useForkFeatures.ts';
import { MergeWizardDialog } from '@/features/fork/components/MergeWizardDialog.tsx';
import type { DoctorRunMutation, PreviewPurgeMutation, ReindexScanMutation } from '@/lib/graphql/generated/graphql.ts';

const formatDate = (epochSeconds: string) => new Date(Number(epochSeconds) * 1000).toLocaleString();

const useAsync = () => {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const run = async (task: () => Promise<void>) => {
        setBusy(true);
        setError(null);
        try {
            await task();
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };
    return { busy, error, run };
};

/** Trash (F5, D22): restore, or purge after an exact preview and the typed word PURGE. */
export const TrashPanel = ({ features }: { features: ForkFeatures }) => {
    const { t } = useLingui();
    const { data, refetch } = requestManager.useGetTrashMangas();
    const [selected, setSelected] = useState<number[]>([]);
    const [purge, setPurge] = useState<PreviewPurgeMutation['previewPurge']['preview'] | null>(null);
    const [typed, setTyped] = useState('');
    const { busy, error, run } = useAsync();
    const items = data?.trashMangas ?? [];

    const toggle = (id: number) =>
        setSelected((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

    return (
        <Stack spacing={2}>
            {!items.length && <Typography>{t`The trash is empty.`}</Typography>}
            <List>
                {items.map((item) => (
                    <ListItem
                        key={item.mangaId}
                        secondaryAction={
                            <Button
                                disabled={busy}
                                onClick={() =>
                                    run(async () => {
                                        await requestManager.restoreFromTrash({ input: { mangaId: item.mangaId } })
                                            .response;
                                        makeToast(t`Restored.`, 'success');
                                        await refetch();
                                    })
                                }
                            >
                                {t`Restore`}
                            </Button>
                        }
                    >
                        <Checkbox checked={selected.includes(item.mangaId)} onChange={() => toggle(item.mangaId)} />
                        <ListItemText
                            primary={item.title}
                            secondary={`${item.reason ?? ''} · ${formatDate(item.removedAt)}${
                                item.purgeAfter !== '0' ? ` · ${t`purged after`} ${formatDate(item.purgeAfter)}` : ''
                            }`}
                        />
                    </ListItem>
                ))}
            </List>
            <Button
                color="error"
                disabled={busy || !selected.length}
                onClick={() =>
                    run(async () => {
                        const { data: result } = await requestManager.previewPurge({ input: { mangaIds: selected } })
                            .response;
                        setPurge(result?.previewPurge.preview ?? null);
                        setTyped('');
                    })
                }
            >
                {t`Purge permanently`}
            </Button>
            {purge && (
                <Alert severity="error">
                    <div>{t`Merged manga deleted: ${purge.mergedMangaRows}`}</div>
                    <div>{t`Virtual chapters deleted: ${purge.virtualChapterRows}`}</div>
                    <div>{t`Removed from library: ${purge.libraryRemovals}`}</div>
                    <div>{t`Source manga deleted: ${purge.sourceRowsDeleted}; source files deleted: ${purge.sourceFilesDeleted}`}</div>
                    {features.confirmPurgeText && (
                        <TextField
                            size="small"
                            label={t`Type PURGE to permanently delete the listed items. This cannot be undone.`}
                            value={typed}
                            onChange={(event) => setTyped(event.target.value)}
                        />
                    )}
                    <Button
                        color="error"
                        disabled={busy || (features.confirmPurgeText && typed !== 'PURGE')}
                        onClick={() =>
                            run(async () => {
                                const { data: result } = await requestManager.confirmPurge({
                                    input: { nonce: purge.nonce, confirmation: typed },
                                }).response;
                                makeToast(t`Purged ${result?.confirmPurge.purged ?? 0} item(s).`, 'success');
                                setPurge(null);
                                setSelected([]);
                                await refetch();
                            })
                        }
                    >
                        {t`Purge permanently`}
                    </Button>
                </Alert>
            )}
            {error && <Alert severity="error">{error}</Alert>}
        </Stack>
    );
};

/** Doctor (F12): report first; repairs only on an explicit second step. Counts per stable issue code. */
export const DoctorPanel = () => {
    const { t } = useLingui();
    const { data } = requestManager.useGetDoctorLastReport();
    const [report, setReport] = useState<DoctorRunMutation['doctorRun']['report'] | null>(null);
    const { busy, error, run } = useAsync();
    const shown = report ?? data?.doctorLastReport ?? null;

    const execute = (dryRun: boolean) =>
        run(async () => {
            const { data: result } = await requestManager.doctorRun({ input: { dryRun } }).response;
            setReport(result?.doctorRun.report ?? null);
        });

    return (
        <Stack spacing={2}>
            <Stack direction="row" spacing={1}>
                <Button variant="contained" disabled={busy} onClick={() => execute(true)}>
                    {t`Check library`}
                </Button>
                <Button
                    color="warning"
                    disabled={busy || !shown?.issues.some((issue) => issue.repairable)}
                    onClick={() => execute(false)}
                >
                    {t`Repair repairable issues`}
                </Button>
            </Stack>
            {shown && (
                <>
                    <Typography variant="body2">
                        {shown.dryRun ? t`Report only (nothing changed).` : t`Repaired ${shown.repaired} issue(s).`}{' '}
                        {formatDate(shown.createdAt)}
                    </Typography>
                    {!shown.counts.length && <Alert severity="success">{t`No issues found.`}</Alert>}
                    <List dense>
                        {shown.counts.map((count) => (
                            <ListItem key={count.code}>
                                <ListItemText primary={count.code} secondary={t`${count.count} issue(s)`} />
                            </ListItem>
                        ))}
                    </List>
                </>
            )}
            {error && <Alert severity="error">{error}</Alert>}
        </Stack>
    );
};

/** Reindex (F11): scan, then fix flags (dry run by default). Never deletes files. */
export const ReindexPanel = ({ features }: { features: ForkFeatures }) => {
    const { t } = useLingui();
    const { data } = requestManager.useGetReindexLastReport();
    const [report, setReport] = useState<ReindexScanMutation['reindexScan']['report'] | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const { busy, error, run } = useAsync();
    const shown = report ?? data?.reindexLastReport ?? null;

    const fixFlags = (dryRun: boolean) =>
        run(async () => {
            if (!shown) {
                return;
            }
            const { data: result } = await requestManager.reindexFixFlags({
                input: {
                    clearMissingChapterIds: shown.flaggedButMissing,
                    markPresentChapterIds: shown.presentButUnflagged,
                    dryRun,
                },
            }).response;
            const count = result?.reindexFixFlags.count ?? 0;
            setMessage(
                dryRun
                    ? t`${count} download flag(s) would change. No files are touched.`
                    : t`${count} download flag(s) changed.`,
            );
        });

    return (
        <Stack spacing={2}>
            <Button
                variant="contained"
                disabled={busy}
                onClick={() =>
                    run(async () => {
                        const { data: result } = await requestManager.reindexScan({ input: {} }).response;
                        setReport(result?.reindexScan.report ?? null);
                    })
                }
            >
                {t`Scan downloads`}
            </Button>
            {shown && (
                <>
                    <Typography variant="body2">
                        {t`Marked downloaded but missing: ${shown.flaggedButMissing.length}`}
                        <br />
                        {t`Present but not marked: ${shown.presentButUnflagged.length}`}
                        <br />
                        {t`Unmatched files or folders: ${shown.orphans.length}`}
                    </Typography>
                    <Stack direction="row" spacing={1}>
                        <Button disabled={busy} onClick={() => fixFlags(true)}>
                            {t`Preview flag fixes`}
                        </Button>
                        <Button
                            color="warning"
                            disabled={busy || features.reindexDryRun}
                            onClick={() => fixFlags(false)}
                        >
                            {t`Apply flag fixes`}
                        </Button>
                    </Stack>
                    {features.reindexDryRun && (
                        <Typography variant="caption">{t`Dry run is the default (setting). Turn it off to apply changes.`}</Typography>
                    )}
                </>
            )}
            {message && <Alert severity="info">{message}</Alert>}
            {error && <Alert severity="error">{error}</Alert>}
        </Stack>
    );
};

/** Duplicates (F10): server scorer only (D19); evidence shown; ignore or open the merge wizard. */
export const DuplicatesPanel = () => {
    const { t } = useLingui();
    const [suggestionsOnly, setSuggestionsOnly] = useState(false);
    const duplicates = requestManager.useGetDuplicateCandidates({ limit: 100 }, { skip: suggestionsOnly });
    const suggestions = requestManager.useGetMergeSuggestions({ limit: 50 }, { skip: !suggestionsOnly });
    const { busy, error, run } = useAsync();
    const candidates =
        (suggestionsOnly ? suggestions.data?.mergeSuggestions : duplicates.data?.duplicateCandidates) ?? [];
    const refresh = () => (suggestionsOnly ? suggestions.refetch() : duplicates.refetch());

    return (
        <Stack spacing={2}>
            <FormControlLabel
                control={
                    <Switch checked={suggestionsOnly} onChange={(event) => setSuggestionsOnly(event.target.checked)} />
                }
                label={t`Only show strong matches (auto-merge suggestions)`}
            />
            {!candidates.length && <Typography>{t`No possible duplicates found.`}</Typography>}
            <List>
                {candidates.map((candidate) => (
                    <ListItem
                        key={`${candidate.mangaIdA}-${candidate.mangaIdB}`}
                        secondaryAction={
                            <>
                                <Button
                                    disabled={busy}
                                    onClick={() =>
                                        AwaitableComponent.show(MergeWizardDialog, {
                                            mangaIds: [candidate.mangaIdA, candidate.mangaIdB],
                                        })
                                    }
                                >
                                    {t`Merge`}
                                </Button>
                                <Button
                                    disabled={busy}
                                    onClick={() =>
                                        run(async () => {
                                            await requestManager.ignoreDuplicatePair({
                                                input: { mangaIdA: candidate.mangaIdA, mangaIdB: candidate.mangaIdB },
                                            }).response;
                                            await refresh();
                                        })
                                    }
                                >
                                    {t`Not a duplicate`}
                                </Button>
                            </>
                        }
                    >
                        <ListItemText
                            primary={`#${candidate.mangaIdA} ↔ #${candidate.mangaIdB} · ${candidate.score}%${
                                candidate.sequelBlocked ? ` · ${t`different season or part`}` : ''
                            }`}
                            secondary={candidate.breakdown
                                .map((signal) => `${signal.signal} ${Math.round(signal.similarity * 100)}%`)
                                .join(' · ')}
                        />
                    </ListItem>
                ))}
            </List>
            {error && <Alert severity="error">{error}</Alert>}
        </Stack>
    );
};

/** History (journal): every fork operation, undo where reversible. */
export const JournalPanel = () => {
    const { t } = useLingui();
    const { data, refetch } = requestManager.useGetForkJournal(100);
    const { busy, error, run } = useAsync();

    return (
        <Stack spacing={2}>
            <List dense>
                {(data?.forkJournal ?? []).map((entry) => (
                    <ListItem
                        key={entry.id}
                        secondaryAction={
                            entry.reversible &&
                            entry.state === 'APPLIED' &&
                            entry.operation.startsWith('LIFECYCLE_') ? (
                                <Button
                                    disabled={busy}
                                    onClick={() =>
                                        run(async () => {
                                            await requestManager.undoForkOperation({ input: { journalId: entry.id } })
                                                .response;
                                            makeToast(t`Undone.`, 'success');
                                            await refetch();
                                        })
                                    }
                                >
                                    {t`Undo`}
                                </Button>
                            ) : undefined
                        }
                    >
                        <ListItemText
                            primary={`${entry.operation} · ${entry.state}`}
                            secondary={`${formatDate(entry.createdAt)}${entry.errorMessage ? ` · ${entry.errorMessage}` : ''}`}
                        />
                    </ListItem>
                ))}
            </List>
            {error && <Alert severity="error">{error}</Alert>}
        </Stack>
    );
};
