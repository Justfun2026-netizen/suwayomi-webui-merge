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
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import type { AwaitableComponentProps } from 'awaitable-component';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import { MangaCover, useMangaInfo } from '@/features/fork/components/MangaCovers.tsx';
import { ForkMergeMode } from '@/lib/graphql/generated/graphql-base.types.ts';
import type { GetMergePreviewQuery } from '@/lib/graphql/generated/graphql.ts';

type Props = AwaitableComponentProps<number | undefined> & {
    mangaIds: number[];
};

type Preview = GetMergePreviewQuery['mergePreview'];

/**
 * Merge wizard (F2). The preview is the exact plan the server will create (D28); "Create merge" is enabled only
 * after a preview and the success toast is shown only after the server confirms (R12).
 */
export const MergeWizardDialog = ({ isVisible, onSubmit, onDismiss, onExitComplete, mangaIds }: Props) => {
    const { t } = useLingui();
    const [order, setOrder] = useState<number[]>(mangaIds);
    const [mode, setMode] = useState<ForkMergeMode | ''>('');
    const [title, setTitle] = useState('');
    const [preview, setPreview] = useState<Preview | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const info = useMangaInfo(order);
    const titleOf = (id: number) =>
        preview?.sources.find((source) => source.sourceMangaId === id)?.title ?? info.get(id)?.title ?? `#${id}`;

    const move = (index: number, delta: number) => {
        const next = [...order];
        const [item] = next.splice(index, 1);
        next.splice(index + delta, 0, item);
        setOrder(next);
        setPreview(null);
    };

    const runPreview = async () => {
        setBusy(true);
        setError(null);
        try {
            const { data } = await requestManager.getMergePreview({
                input: { sourceMangaIds: order, mode: mode || undefined },
            }).response;
            setPreview(data?.mergePreview ?? null);
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    const create = async () => {
        setBusy(true);
        setError(null);
        try {
            const { data } = await requestManager.createMerge({
                input: { sourceMangaIds: order, mode: mode || undefined, title: title.trim() || undefined },
            }).response;
            const result = data?.createMerge.result;
            if (!result) {
                throw new Error(t`The server returned no result.`);
            }
            makeToast(t`Merged manga created with ${result.chapterCount} chapters.`, 'success');
            onSubmit(result.mergedMangaId);
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    return (
        <Dialog
            open={isVisible}
            onTransitionExited={onExitComplete}
            onClose={() => onDismiss()}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>{t`Merge manga`}</DialogTitle>
            <DialogContent dividers>
                <Stack spacing={2}>
                    <Typography variant="body2">
                        {t`The first manga is the preferred source. Source manga stay in your library and keep their categories, trackers and downloads; they are only hidden while the merge exists.`}
                    </Typography>
                    <List dense>
                        {order.map((id, index) => (
                            <ListItem
                                key={id}
                                secondaryAction={
                                    <>
                                        <IconButton
                                            aria-label={t`Move up`}
                                            disabled={index === 0}
                                            onClick={() => move(index, -1)}
                                        >
                                            <ArrowUpwardIcon />
                                        </IconButton>
                                        <IconButton
                                            aria-label={t`Move down`}
                                            disabled={index === order.length - 1}
                                            onClick={() => move(index, 1)}
                                        >
                                            <ArrowDownwardIcon />
                                        </IconButton>
                                    </>
                                }
                            >
                                <ListItemAvatar>
                                    <MangaCover info={info.get(id) ?? { title: titleOf(id) }} />
                                </ListItemAvatar>
                                <ListItemText
                                    primary={titleOf(id)}
                                    secondary={index === 0 ? t`Preferred source` : undefined}
                                />
                            </ListItem>
                        ))}
                    </List>
                    <TextField
                        select
                        label={t`Merge mode`}
                        value={mode}
                        onChange={(event) => {
                            setMode(event.target.value as ForkMergeMode | '');
                            setPreview(null);
                        }}
                    >
                        <MenuItem value="">{t`Default from settings`}</MenuItem>
                        <MenuItem value={ForkMergeMode.Mirror}>{t`Mirror (same series on several sources)`}</MenuItem>
                        <MenuItem value={ForkMergeMode.Sequence}>{t`Sequence (parts or seasons in order)`}</MenuItem>
                    </TextField>
                    <TextField
                        label={t`Title (optional)`}
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                    />
                    {preview && (
                        <Alert severity={preview.warnings.length ? 'warning' : 'info'}>
                            {t`The merged manga will have ${preview.chapterCount} chapters.`}
                            {preview.warnings.map((warning) => (
                                <div key={warning}>{warning}</div>
                            ))}
                        </Alert>
                    )}
                    {preview && (
                        <List dense>
                            {preview.entries.slice(0, 25).map((entry) => (
                                <ListItem key={entry.entryKey}>
                                    <ListItemText
                                        primary={entry.number >= 0 ? `${entry.number} · ${entry.name}` : entry.name}
                                        secondary={`${titleOf(entry.sourceMangaId)}${
                                            entry.fallbackSourceMangaIds.length
                                                ? ` (+${entry.fallbackSourceMangaIds.length})`
                                                : ''
                                        }${entry.needsManualChoice ? ` · ${t`needs a manual source choice`}` : ''}`}
                                    />
                                </ListItem>
                            ))}
                        </List>
                    )}
                    {error && <Alert severity="error">{error}</Alert>}
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => onDismiss()}>{t`Cancel`}</Button>
                <Button onClick={runPreview} disabled={busy}>
                    {t`Preview`}
                </Button>
                <Button variant="contained" onClick={create} disabled={busy || !preview}>
                    {t`Create merge`}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
