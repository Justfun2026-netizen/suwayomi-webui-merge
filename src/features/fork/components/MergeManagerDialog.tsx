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
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import LinkOffIcon from '@mui/icons-material/LinkOff';
import ImageIcon from '@mui/icons-material/Image';
import type { AwaitableComponentProps } from 'awaitable-component';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import {
    ForkLifecycleAction,
    ForkLinkStatus,
    ForkMergeMode,
    ForkProgressSyncStatus,
} from '@/lib/graphql/generated/graphql-base.types.ts';
import type { ApplyLifecycleActionMutation, MergeHealthMutation } from '@/lib/graphql/generated/graphql.ts';
import { useForkFeatures } from '@/features/fork/hooks/useForkFeatures.ts';
import { SortableIdList } from '@/features/fork/components/SortableIdList.tsx';
import { MergeOptionsEditor } from '@/features/fork/components/MergeOptionsEditor.tsx';
import { MergedChapterToolsDialog } from '@/features/fork/components/MergedChapterToolsDialog.tsx';
import { MangaCover } from '@/features/fork/components/MangaCovers.tsx';

type Props = AwaitableComponentProps<void> & { mangaId: number };

type Preview = ApplyLifecycleActionMutation['applyLifecycleAction']['preview'];

type PendingAction = { action: ForkLifecycleAction; sourceMangaId?: number; preview: Preview };

/** Merge manager (F2/F5): sources, order, link health, refresh, remove source, unmerge, move to trash. */
const healthSeverity = (severity: string): 'error' | 'warning' | 'info' => {
    if (severity === 'ERROR') {
        return 'error';
    }
    return severity === 'WARN' ? 'warning' : 'info';
};

export const MergeManagerDialog = ({ isVisible, onSubmit, onDismiss, onExitComplete, mangaId }: Props) => {
    const { t } = useLingui();
    const { data, loading, refetch } = requestManager.useGetMergeInfo(mangaId);
    const info = data?.mergeInfo;
    const [pending, setPending] = useState<PendingAction | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [health, setHealth] = useState<MergeHealthMutation['mergeHealth']['result'] | null>(null);
    const [busy, setBusy] = useState(false);
    const [offsetInputs, setOffsetInputs] = useState<Record<number, string>>({});
    const [chapterToolsOpen, setChapterToolsOpen] = useState(false);
    const features = useForkFeatures();

    const run = async (task: () => Promise<void>) => {
        setBusy(true);
        setError(null);
        try {
            await task();
            await refetch();
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    /** Old merge health check; with repair it re-links and corrects first, then lists what is still wrong. */
    const checkHealth = (repair: boolean) =>
        run(async () => {
            const { data: result } = await requestManager.mergeHealth({ input: { mergedMangaId: mangaId, repair } })
                .response;
            const report = result?.mergeHealth.result;
            setHealth(report ?? null);
            if (report) {
                makeToast(
                    report.ok ? t`The merge is healthy.` : t`The merge has problems.`,
                    report.ok ? 'success' : 'warning',
                    repair ? t`Repaired ${report.repaired} item(s).` : undefined,
                );
            }
        });

    /** Queues the real chapters behind the merge for download, once each. */
    const downloadAll = () =>
        run(async () => {
            const { data: result } = await requestManager.downloadMergedManga({ input: { mergedMangaId: mangaId } })
                .response;
            makeToast(t`Queued ${result?.downloadMergedManga.queued ?? 0} chapters for download.`, 'success');
        });

    /** Step 1: dry run. The server answers with the exact effect, nothing changes yet. */
    const previewAction = (action: ForkLifecycleAction, sourceMangaId?: number) =>
        run(async () => {
            const { data: result } = await requestManager.applyLifecycleAction({
                input: { mangaId, action, sourceMangaId, dryRun: true },
            }).response;
            if (result) {
                setPending({ action, sourceMangaId, preview: result.applyLifecycleAction.preview });
            }
        });

    /** Step 2: execute exactly the previewed action. */
    const confirmAction = () =>
        run(async () => {
            if (!pending) {
                return;
            }
            await requestManager.applyLifecycleAction({
                input: { mangaId, action: pending.action, sourceMangaId: pending.sourceMangaId, dryRun: false },
            }).response;
            makeToast(t`Done. You can undo this from Merge & library tools > History.`, 'success');
            setPending(null);
            if (pending.action !== ForkLifecycleAction.RemoveSourceFromMerge) {
                onSubmit();
            }
        });

    const reorderSources = (ids: number[]) =>
        run(async () => {
            if (!info) {
                return;
            }
            await requestManager.reorderMergeSources({ input: { groupId: info.groupId, sourceMangaIds: ids } })
                .response;
        });

    const moveUp = (index: number) => {
        if (!info) {
            return;
        }
        const ids = info.sources.map((source) => source.sourceMangaId);
        [ids[index - 1], ids[index]] = [ids[index], ids[index - 1]];
        reorderSources(ids);
    };

    const refresh = () =>
        run(async () => {
            const { data: result } = await requestManager.refreshMergedManga({ input: { mangaId, fetchSources: true } })
                .response;
            const failed = result?.refreshMergedManga.result.sources.filter((source) => !source.ok).length ?? 0;
            makeToast(
                failed ? t`Updated; ${failed} source(s) failed and were skipped.` : t`All sources updated.`,
                failed ? 'warning' : 'success',
            );
        });

    /** Chapter number offsets only apply in sequence mode; the server ignores them in mirror mode (D12). */
    const saveOffsets = () =>
        run(async () => {
            if (!info) {
                return;
            }
            const offsets = info.sources.map((source) => ({
                sourceMangaId: source.sourceMangaId,
                offset: Number(offsetInputs[source.sourceMangaId] ?? source.offset),
            }));
            if (offsets.some((entry) => !Number.isFinite(entry.offset))) {
                throw new Error(t`Offsets must be numbers.`);
            }
            await requestManager.setMergeOffsets({ input: { groupId: info.groupId, offsets } }).response;
            setOffsetInputs({});
            makeToast(t`Offsets saved.`, 'success');
        });

    /** `null` goes back to the default cover order. */
    const setCover = (coverSourceMangaId: number | null) =>
        run(async () => {
            if (!info) {
                return;
            }
            await requestManager.setMergeCover({ input: { groupId: info.groupId, coverSourceMangaId } }).response;
        });

    /** Removes a chapter split or merge; the hidden original chapters show again. */
    const removePart = (key: string) =>
        run(async () => {
            if (!info) {
                return;
            }
            await requestManager.removeChapterPartDefinition({ input: { groupId: info.groupId, key } }).response;
            makeToast(t`Done. The original chapters are visible again.`, 'success');
        });

    const coverColor = (sourceMangaId: number) => (info?.coverSourceMangaId === sourceMangaId ? 'primary' : 'default');

    const missing = info?.chapterLinks.filter((link) => link.status !== ForkLinkStatus.Ok).length ?? 0;

    return (
        <Dialog
            open={isVisible}
            onTransitionExited={onExitComplete}
            onClose={() => onDismiss()}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>{t`Manage merge`}</DialogTitle>
            <DialogContent dividers>
                {loading && <Typography>{t`Loading…`}</Typography>}
                {!loading && !info && <Alert severity="info">{t`This manga is not a merged manga.`}</Alert>}
                {info && (
                    <Stack spacing={2}>
                        <Stack direction="row" spacing={1}>
                            <Chip label={info.mode} />
                            <Chip
                                color={
                                    info.progressSyncStatus === ForkProgressSyncStatus.Synced ? 'success' : 'warning'
                                }
                                label={
                                    info.progressSyncStatus === ForkProgressSyncStatus.Synced
                                        ? t`Progress synced with source`
                                        : t`Progress needs review`
                                }
                            />
                        </Stack>
                        {missing > 0 && (
                            <Alert severity="warning">{t`${missing} chapter(s) lost their source or need review.`}</Alert>
                        )}
                        <SortableIdList
                            ids={info.sources.map((entry) => entry.sourceMangaId)}
                            disabled={busy}
                            onReorder={reorderSources}
                        >
                            {(sourceMangaId, index) => {
                                const source = info.sources.find((entry) => entry.sourceMangaId === sourceMangaId);
                                if (!source) {
                                    return null;
                                }
                                return (
                                    <ListItem
                                        secondaryAction={
                                            <>
                                                <IconButton
                                                    aria-label={t`Use this source's cover`}
                                                    color={coverColor(source.sourceMangaId)}
                                                    disabled={busy}
                                                    onClick={() => setCover(source.sourceMangaId)}
                                                >
                                                    <ImageIcon />
                                                </IconButton>
                                                <IconButton
                                                    aria-label={t`Move up`}
                                                    disabled={busy || index === 0}
                                                    onClick={() => moveUp(index)}
                                                >
                                                    <ArrowUpwardIcon />
                                                </IconButton>
                                                <IconButton
                                                    aria-label={t`Remove source from merge`}
                                                    disabled={busy}
                                                    onClick={() =>
                                                        previewAction(
                                                            ForkLifecycleAction.RemoveSourceFromMerge,
                                                            source.sourceMangaId,
                                                        )
                                                    }
                                                >
                                                    <LinkOffIcon />
                                                </IconButton>
                                            </>
                                        }
                                    >
                                        <ListItemAvatar>
                                            <MangaCover info={source} />
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary={source.title}
                                            secondary={index === 0 ? t`Preferred source` : t`Source ${index + 1}`}
                                        />
                                    </ListItem>
                                );
                            }}
                        </SortableIdList>
                        {info.coverSourceMangaId != null && (
                            <Button size="small" disabled={busy} onClick={() => setCover(null)}>
                                {t`Use the default cover`}
                            </Button>
                        )}
                        {info.mode === ForkMergeMode.Sequence && (
                            <Stack spacing={1}>
                                <Typography variant="subtitle2">{t`Chapter number offsets`}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {t`Added to the chapter numbers of a source. Leave at 0 unless a source numbers its chapters differently.`}
                                </Typography>
                                {info.sources.map((source) => (
                                    <TextField
                                        key={source.sourceMangaId}
                                        size="small"
                                        type="number"
                                        label={source.title}
                                        value={offsetInputs[source.sourceMangaId] ?? String(source.offset)}
                                        onChange={(event) =>
                                            setOffsetInputs((current) => ({
                                                ...current,
                                                [source.sourceMangaId]: event.target.value,
                                            }))
                                        }
                                    />
                                ))}
                                <Button
                                    size="small"
                                    disabled={busy || !Object.keys(offsetInputs).length}
                                    onClick={saveOffsets}
                                >
                                    {t`Save offsets`}
                                </Button>
                            </Stack>
                        )}
                        <MergeOptionsEditor groupId={info.groupId} disabled={busy} />
                        {features.chapterLevel && info.partDefinitions.length > 0 && (
                            <Stack spacing={1}>
                                <Typography variant="subtitle2">{t`Split and merged chapters`}</Typography>
                                <List dense>
                                    {info.partDefinitions.map((definition) => (
                                        <ListItem
                                            key={definition.key}
                                            secondaryAction={
                                                <Button
                                                    size="small"
                                                    disabled={busy}
                                                    onClick={() => removePart(definition.key)}
                                                >
                                                    {t`Undo`}
                                                </Button>
                                            }
                                        >
                                            <ListItemText
                                                primary={definition.name}
                                                secondary={t`${definition.pageCount} pages`}
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </Stack>
                        )}
                        {pending && (
                            <Alert
                                severity="warning"
                                action={
                                    <Button color="inherit" onClick={confirmAction} disabled={busy}>
                                        {t`Confirm`}
                                    </Button>
                                }
                            >
                                <div>{t`Virtual chapters removed: ${pending.preview.virtualChaptersRemoved}`}</div>
                                <div>{t`Sources made visible again: ${pending.preview.sourcesRestored.length}`}</div>
                                <div>{t`Source manga deleted: ${pending.preview.sourceRowsDeleted}`}</div>
                                <div>{t`Source files deleted: ${pending.preview.sourceFilesDeleted}`}</div>
                                {pending.preview.writesProgressBack && (
                                    <div>{t`Reading progress is written back to the sources first.`}</div>
                                )}
                            </Alert>
                        )}
                        {health &&
                            health.issues.map((issue) => (
                                <Alert
                                    key={`${issue.code}-${issue.chapterId}-${issue.sourceChapterId}`}
                                    severity={healthSeverity(issue.severity)}
                                >
                                    {issue.message}
                                    {issue.repairable ? ` (${t`can be repaired`})` : ''}
                                </Alert>
                            ))}
                        {error && <Alert severity="error">{error}</Alert>}
                    </Stack>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={() => onDismiss()}>{t`Close`}</Button>
                {info && (
                    <>
                        {features.chapterLevel && (
                            <Button onClick={() => setChapterToolsOpen(true)} disabled={busy}>
                                {t`Chapters…`}
                            </Button>
                        )}
                        <Button onClick={refresh} disabled={busy}>
                            {t`Update sources`}
                        </Button>
                        <Button onClick={downloadAll} disabled={busy}>
                            {t`Download all`}
                        </Button>
                        <Button onClick={() => checkHealth(false)} disabled={busy}>
                            {t`Health check`}
                        </Button>
                        <Button onClick={() => checkHealth(true)} disabled={busy}>
                            {t`Repair`}
                        </Button>
                        <Button onClick={() => previewAction(ForkLifecycleAction.SoftRemove)} disabled={busy}>
                            {t`Move to trash`}
                        </Button>
                        <Button
                            color="warning"
                            onClick={() => previewAction(ForkLifecycleAction.Unmerge)}
                            disabled={busy}
                        >
                            {t`Unmerge`}
                        </Button>
                    </>
                )}
            </DialogActions>
            <MergedChapterToolsDialog
                isOpen={chapterToolsOpen}
                onClose={() => setChapterToolsOpen(false)}
                mangaId={mangaId}
            />
        </Dialog>
    );
};
