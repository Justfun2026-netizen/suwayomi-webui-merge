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
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import LinkOffIcon from '@mui/icons-material/LinkOff';
import type { AwaitableComponentProps } from 'awaitable-component';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import {
    ForkLifecycleAction,
    ForkLinkStatus,
    ForkProgressSyncStatus,
} from '@/lib/graphql/generated/graphql-base.types.ts';
import type { ApplyLifecycleActionMutation } from '@/lib/graphql/generated/graphql.ts';

type Props = AwaitableComponentProps<void> & { mangaId: number };

type Preview = ApplyLifecycleActionMutation['applyLifecycleAction']['preview'];

type PendingAction = { action: ForkLifecycleAction; sourceMangaId?: number; preview: Preview };

/** Merge manager (F2/F5): sources, order, link health, refresh, remove source, unmerge, move to trash. */
export const MergeManagerDialog = ({ isVisible, onSubmit, onDismiss, onExitComplete, mangaId }: Props) => {
    const { t } = useLingui();
    const { data, loading, refetch } = requestManager.useGetMergeInfo(mangaId);
    const info = data?.mergeInfo;
    const [pending, setPending] = useState<PendingAction | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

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

    const moveUp = (index: number) =>
        run(async () => {
            if (!info) {
                return;
            }
            const ids = info.sources.map((source) => source.sourceMangaId);
            [ids[index - 1], ids[index]] = [ids[index], ids[index - 1]];
            await requestManager.reorderMergeSources({ input: { groupId: info.groupId, sourceMangaIds: ids } })
                .response;
        });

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
                        <List dense>
                            {info.sources.map((source, index) => (
                                <ListItem
                                    key={source.sourceMangaId}
                                    secondaryAction={
                                        <>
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
                                    <ListItemText
                                        primary={source.title}
                                        secondary={index === 0 ? t`Preferred source` : t`Source ${index + 1}`}
                                    />
                                </ListItem>
                            ))}
                        </List>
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
                        {error && <Alert severity="error">{error}</Alert>}
                    </Stack>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={() => onDismiss()}>{t`Close`}</Button>
                {info && (
                    <>
                        <Button onClick={refresh} disabled={busy}>
                            {t`Update sources`}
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
        </Dialog>
    );
};
