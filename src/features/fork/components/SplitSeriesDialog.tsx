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
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { AwaitableComponentProps } from 'awaitable-component';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import { GET_CHAPTERS_MANGA } from '@/lib/graphql/chapter/ChapterQuery.ts';
import type { GetChaptersMangaQuery, GetChaptersMangaQueryVariables } from '@/lib/graphql/generated/graphql.ts';

type Props = AwaitableComponentProps<void> & { mangaId: number };

/**
 * Series split (F4): a chosen set of chapters of one normal manga becomes its own series (a "view"). The original
 * manga and its chapters are not changed. The server validates first (dry run), and creates nothing unless every
 * check passes, so the preview shown here is exactly what the create step will do (D28).
 */
export const SplitSeriesDialog = ({ isVisible, onSubmit, onDismiss, onExitComplete, mangaId }: Props) => {
    const { t } = useLingui();
    const { data, loading } = requestManager.useGetMangaChapters<GetChaptersMangaQuery, GetChaptersMangaQueryVariables>(
        GET_CHAPTERS_MANGA,
        mangaId,
    );
    // The list comes newest-first; show it in reading order.
    const chapters = [...(data?.chapters.nodes ?? [])].reverse();
    const [title, setTitle] = useState('');
    const [selected, setSelected] = useState<number[]>([]);
    const [previewCount, setPreviewCount] = useState<number | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const chapterIds = chapters.filter((chapter) => selected.includes(chapter.id)).map((chapter) => chapter.id);
    const canSubmit = title.trim().length > 0 && chapterIds.length > 0;

    const changeSelection = (next: number[]) => {
        setSelected(next);
        setPreviewCount(null);
    };

    const selectAll = () => changeSelection(chapters.map((chapter) => chapter.id));

    const toggle = (chapterId: number) =>
        changeSelection(
            selected.includes(chapterId) ? selected.filter((id) => id !== chapterId) : [...selected, chapterId],
        );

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

    const preview = () =>
        run(async () => {
            const { data: result } = await requestManager.splitSeries({
                input: { mangaId, views: [{ title: title.trim(), chapterIds }], dryRun: true },
            }).response;
            setPreviewCount(result?.splitSeries.chapterCounts[0] ?? null);
        });

    /** Execute needs an explicit `dryRun: false`; the server treats anything else as a preview. */
    const create = () =>
        run(async () => {
            await requestManager.splitSeries({
                input: { mangaId, views: [{ title: title.trim(), chapterIds }], dryRun: false },
            }).response;
            makeToast(t`New series created. The original manga was not changed.`, 'success');
            onSubmit();
        });

    return (
        <Dialog
            open={isVisible}
            onTransitionExited={onExitComplete}
            onClose={() => onDismiss()}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>{t`Split into a new series`}</DialogTitle>
            <DialogContent dividers>
                <Stack spacing={2}>
                    <Typography variant="body2" color="text.secondary">
                        {t`The chapters you select become a separate series. This manga and its chapters stay exactly as they are.`}
                    </Typography>
                    <TextField
                        size="small"
                        label={t`Title of the new series`}
                        value={title}
                        onChange={(event) => {
                            setTitle(event.target.value);
                            setPreviewCount(null);
                        }}
                    />
                    <Stack direction="row" spacing={1}>
                        <Button size="small" onClick={selectAll}>
                            {t`Select all`}
                        </Button>
                        <Button size="small" onClick={() => changeSelection([])}>
                            {t`Select none`}
                        </Button>
                    </Stack>
                    {loading && <Typography>{t`Loading…`}</Typography>}
                    <List dense sx={{ maxHeight: 320, overflow: 'auto' }}>
                        {chapters.map((chapter) => (
                            <ListItem key={chapter.id} disablePadding>
                                <ListItemButton dense disabled={busy} onClick={() => toggle(chapter.id)}>
                                    <ListItemIcon>
                                        <Checkbox
                                            edge="start"
                                            checked={selected.includes(chapter.id)}
                                            tabIndex={-1}
                                            disableRipple
                                        />
                                    </ListItemIcon>
                                    <ListItemText primary={chapter.name} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                    {previewCount != null && (
                        <Alert severity="info">{t`This creates a series with ${previewCount} chapter(s).`}</Alert>
                    )}
                    {error && <Alert severity="error">{error}</Alert>}
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => onDismiss()}>{t`Close`}</Button>
                <Button onClick={preview} disabled={busy || !canSubmit}>
                    {t`Preview`}
                </Button>
                <Button onClick={create} disabled={busy || !canSubmit || previewCount == null}>
                    {t`Create series`}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
