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
import Collapse from '@mui/material/Collapse';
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
import { MergeProgressOverlay } from '@/features/fork/components/MergeProgressOverlay.tsx';
import {
    DEFAULT_MERGE_OPTIONS,
    MergeOptionsPanel,
    toMergeOptionsInput,
} from '@/features/fork/components/MergeOptionsPanel.tsx';
import type { MergeOptionsState } from '@/features/fork/components/MergeOptionsPanel.tsx';
import { SortableIdList } from '@/features/fork/components/SortableIdList.tsx';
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
    const [creating, setCreating] = useState(false);
    const [advanced, setAdvanced] = useState(false);
    const [options, setOptions] = useState<MergeOptionsState>(DEFAULT_MERGE_OPTIONS);
    // Offsets typed by the user; null = the server's automatic ones.
    const [offsets, setOffsets] = useState<Record<number, string> | null>(null);
    // The automatic offsets of the last preview; they stay editable while the preview is outdated.
    const [autoOffsets, setAutoOffsets] = useState<{ sourceMangaId: number; offset: number }[]>([]);

    const offsetsInput = () =>
        offsets ? order.map((id) => ({ sourceMangaId: id, offset: Number(offsets[id] ?? 0) || 0 })) : undefined;
    const requestInput = () => ({
        sourceMangaIds: order,
        mode: mode || undefined,
        offsets: offsetsInput(),
        options: toMergeOptionsInput(options),
    });

    const info = useMangaInfo(order);
    const titleOf = (id: number) =>
        preview?.sources.find((source) => source.sourceMangaId === id)?.title ?? info.get(id)?.title ?? `#${id}`;

    const reorder = (next: number[]) => {
        setOrder(next);
        setPreview(null);
        setOffsets(null);
        setAutoOffsets([]);
    };

    const move = (index: number, delta: number) => {
        const next = [...order];
        const [item] = next.splice(index, 1);
        next.splice(index + delta, 0, item);
        reorder(next);
    };

    const runPreview = async () => {
        setBusy(true);
        setError(null);
        try {
            const { data } = await requestManager.getMergePreview({
                input: requestInput(),
            }).response;
            setPreview(data?.mergePreview ?? null);
            setAutoOffsets(data?.mergePreview.offsets ?? []);
        } catch (e) {
            setError(getErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    const create = async () => {
        setBusy(true);
        setCreating(true);
        setError(null);
        try {
            const { data } = await requestManager.createMerge({
                input: { ...requestInput(), title: title.trim() || undefined },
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
            setCreating(false);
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
                    <SortableIdList ids={order} onReorder={reorder}>
                        {(id, index) => (
                            <ListItem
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
                        )}
                    </SortableIdList>
                    <TextField
                        select
                        label={t`Merge mode`}
                        value={mode}
                        onChange={(event) => {
                            setMode(event.target.value as ForkMergeMode | '');
                            setPreview(null);
                            setOffsets(null);
                            setAutoOffsets([]);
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
                    <Button
                        size="small"
                        onClick={() => setAdvanced((value) => !value)}
                        sx={{ alignSelf: 'flex-start' }}
                    >
                        {advanced ? t`Hide advanced options` : t`Advanced options`}
                    </Button>
                    <Collapse in={advanced} unmountOnExit>
                        <MergeOptionsPanel
                            state={options}
                            onChange={(next) => {
                                setOptions(next);
                                setPreview(null);
                            }}
                        />
                    </Collapse>
                    {preview && (
                        <Alert severity={preview.warnings.length ? 'warning' : 'info'}>
                            {t`The merged manga will have ${preview.chapterCount} chapters.`}
                            {preview.warnings.map((warning) => (
                                <div key={warning}>{warning}</div>
                            ))}
                        </Alert>
                    )}
                    {autoOffsets.length > 0 && (
                        <Stack spacing={1}>
                            <Typography variant="subtitle2">{t`Chapter number offsets`}</Typography>
                            <Typography variant="caption" color="text.secondary">
                                {t`Each manga continues after the one before it. Change a value to place a manga differently.`}
                            </Typography>
                            {autoOffsets.map((entry) => (
                                <TextField
                                    key={entry.sourceMangaId}
                                    size="small"
                                    type="number"
                                    label={titleOf(entry.sourceMangaId)}
                                    value={offsets ? (offsets[entry.sourceMangaId] ?? '0') : String(entry.offset)}
                                    onChange={(event) => {
                                        setOffsets({
                                            ...Object.fromEntries(
                                                autoOffsets.map((o) => [o.sourceMangaId, String(o.offset)]),
                                            ),
                                            ...(offsets ?? {}),
                                            [entry.sourceMangaId]: event.target.value,
                                        });
                                        setPreview(null);
                                    }}
                                />
                            ))}
                        </Stack>
                    )}
                    {preview && preview.conflicts.length > 0 && (
                        <Alert severity="info">
                            {t`${preview.conflicts.length} chapter numbers exist in more than one manga.`}
                        </Alert>
                    )}
                    {preview && preview.gaps.length > 0 && (
                        <Alert severity="warning">
                            {t`Missing chapters between:`}{' '}
                            {preview.gaps
                                .slice(0, 8)
                                .map((gap) => `${gap.afterChapterNumber} → ${gap.beforeChapterNumber}`)
                                .join(', ')}
                            {preview.gaps.length > 8 ? ' …' : ''}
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
                    <MergeProgressOverlay active={creating} />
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
