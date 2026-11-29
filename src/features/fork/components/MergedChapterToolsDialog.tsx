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
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import { ForkLinkKind } from '@/lib/graphql/generated/graphql-base.types.ts';

type Props = { isOpen: boolean; onClose: () => void; mangaId: number };

/**
 * Parses "3, 7" (page numbers counted from 1, each the first page of a new part) into the 0-based indexes the
 * server expects. Page 1 is always the start of the first part, so the smallest allowed number is 2.
 */
export const parseSplitPages = (value: string): number[] | null => {
    const parts = value
        .split(',')
        .map((part) => part.trim())
        .filter((part) => part.length > 0);
    const numbers = parts.map(Number);
    if (!numbers.length || numbers.some((number) => !Number.isInteger(number) || number < 2)) {
        return null;
    }
    return numbers.map((number) => number - 1);
};

/**
 * Chapter-level tools (F3), only inside a merged manga: merge several chapters into one, or split one chapter at
 * page boundaries. The server journals both and never deletes a source chapter, so they can be undone from
 * "Manage merge > Split and merged chapters".
 */
export const MergedChapterToolsDialog = ({ isOpen, onClose, mangaId }: Props) => {
    const { t } = useLingui();
    const { data, loading, refetch } = requestManager.useGetMergeInfo(mangaId);
    const info = data?.mergeInfo;
    const [selected, setSelected] = useState<number[]>([]);
    const [name, setName] = useState('');
    const [splitPages, setSplitPages] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const chapters = [...(info?.chapterLinks ?? [])]
        .filter((link) => link.kind === ForkLinkKind.Chapter)
        .sort((a, b) => a.originalNumber - b.originalNumber);
    // The server uses the order it is given, so always send the ids in reading order.
    const selectedInOrder = chapters.filter((chapter) => selected.includes(chapter.mergedChapterId));

    const toggle = (mergedChapterId: number) =>
        setSelected((current) =>
            current.includes(mergedChapterId)
                ? current.filter((id) => id !== mergedChapterId)
                : [...current, mergedChapterId],
        );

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

    const mergeSelected = () =>
        run(async () => {
            const chapterIds = selectedInOrder.map((chapter) => chapter.mergedChapterId);
            await requestManager.mergeMergedChapters({ input: { chapterIds, name: name.trim() || null } }).response;
            setSelected([]);
            setName('');
            makeToast(t`Chapters merged. Undo it from Manage merge > Split and merged chapters.`, 'success');
        });

    const splitSelected = () =>
        run(async () => {
            const pages = parseSplitPages(splitPages);
            if (!pages || selectedInOrder.length !== 1) {
                throw new Error(t`Enter page numbers of 2 or more, separated by commas.`);
            }
            await requestManager.splitMergedChapter({
                input: { chapterId: selectedInOrder[0].mergedChapterId, splitAtPages: pages },
            }).response;
            setSelected([]);
            setSplitPages('');
            makeToast(t`Chapter split. Undo it from Manage merge > Split and merged chapters.`, 'success');
        });

    return (
        <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{t`Merge or split chapters`}</DialogTitle>
            <DialogContent dividers>
                {loading && <Typography>{t`Loading…`}</Typography>}
                {!loading && !info && <Alert severity="info">{t`This manga is not a merged manga.`}</Alert>}
                {info && (
                    <Stack spacing={2}>
                        <Typography variant="body2" color="text.secondary">
                            {t`Select two or more chapters to merge them into one, or one chapter to split it. Source chapters are never deleted and every change can be undone.`}
                        </Typography>
                        {!chapters.length && <Alert severity="info">{t`There are no whole chapters to change.`}</Alert>}
                        <List dense sx={{ maxHeight: 320, overflow: 'auto' }}>
                            {chapters.map((chapter) => (
                                <ListItem key={chapter.mergedChapterId} disablePadding>
                                    <ListItemButton
                                        dense
                                        disabled={busy || chapter.sourceChapterId == null}
                                        onClick={() => toggle(chapter.mergedChapterId)}
                                    >
                                        <ListItemIcon>
                                            <Checkbox
                                                edge="start"
                                                checked={selected.includes(chapter.mergedChapterId)}
                                                tabIndex={-1}
                                                disableRipple
                                            />
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={`${chapter.originalNumber} · ${chapter.originalName}`}
                                            secondary={chapter.sourceChapterId == null && t`Source chapter missing`}
                                        />
                                    </ListItemButton>
                                </ListItem>
                            ))}
                        </List>
                        {selectedInOrder.length >= 2 && (
                            <TextField
                                size="small"
                                label={t`Name of the merged chapter (optional)`}
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                            />
                        )}
                        {selectedInOrder.length === 1 && (
                            <TextField
                                size="small"
                                label={t`Start new parts at page numbers`}
                                helperText={t`Pages count from 1. For example "5, 9" makes three parts.`}
                                value={splitPages}
                                onChange={(event) => setSplitPages(event.target.value)}
                            />
                        )}
                        {error && <Alert severity="error">{error}</Alert>}
                    </Stack>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>{t`Close`}</Button>
                <Button onClick={splitSelected} disabled={busy || selectedInOrder.length !== 1 || !splitPages.trim()}>
                    {t`Split chapter`}
                </Button>
                <Button onClick={mergeSelected} disabled={busy || selectedInOrder.length < 2}>
                    {t`Merge chapters`}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
