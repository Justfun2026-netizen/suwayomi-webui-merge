/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useState } from 'react';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import { MergeChapterOrder, MergeDedupeStrategy } from '@/lib/graphql/generated/graphql-base.types.ts';

/**
 * Changes the options of an existing merge (old merge manager "options" section). Everything left on "Keep as it is"
 * is not sent, so the server keeps the value the merge already has.
 */
export const MergeOptionsEditor = ({ groupId, disabled }: { groupId: number; disabled: boolean }) => {
    const { t } = useLingui();
    const [dedupe, setDedupe] = useState<MergeDedupeStrategy | ''>('');
    const [order, setOrder] = useState<MergeChapterOrder | ''>('');
    const [onlyMissing, setOnlyMissing] = useState<'' | 'yes' | 'no'>('');
    const [saving, setSaving] = useState(false);

    const apply = async () => {
        setSaving(true);
        try {
            await requestManager.setMergeOptions({
                input: {
                    groupId,
                    dedupeStrategy: dedupe || undefined,
                    chapterOrder: order || undefined,
                    onlyMissingFromLaterSources: onlyMissing === '' ? undefined : onlyMissing === 'yes',
                },
            }).response;
            makeToast(t`Merge options changed.`, 'success');
            setDedupe('');
            setOrder('');
            setOnlyMissing('');
        } catch (e) {
            makeToast(getErrorMessage(e), 'error');
        } finally {
            setSaving(false);
        }
    };

    return (
        <Stack spacing={1}>
            <Typography variant="subtitle2">{t`Merge options`}</Typography>
            <TextField
                select
                size="small"
                label={t`Duplicate chapters`}
                value={dedupe}
                onChange={(event) => setDedupe(event.target.value as MergeDedupeStrategy | '')}
            >
                <MenuItem value="">{t`Keep as it is`}</MenuItem>
                <MenuItem
                    value={MergeDedupeStrategy.PreferredSource}
                >{t`Keep the preferred source's chapter`}</MenuItem>
                <MenuItem value={MergeDedupeStrategy.MostPages}>{t`Keep the chapter with the most pages`}</MenuItem>
                <MenuItem value={MergeDedupeStrategy.NewestUpload}>{t`Keep the newest upload`}</MenuItem>
                <MenuItem value={MergeDedupeStrategy.ManualPerChapter}>{t`Choose per chapter`}</MenuItem>
                <MenuItem
                    value={MergeDedupeStrategy.KeepFirstManga}
                >{t`Keep all chapters of the first manga`}</MenuItem>
                <MenuItem value={MergeDedupeStrategy.KeepAll}>{t`Keep all chapters`}</MenuItem>
            </TextField>
            <TextField
                select
                size="small"
                label={t`Chapter order`}
                value={order}
                onChange={(event) => setOrder(event.target.value as MergeChapterOrder | '')}
            >
                <MenuItem value="">{t`Keep as it is`}</MenuItem>
                <MenuItem value={MergeChapterOrder.InterleaveByChapterNumber}>{t`By chapter number`}</MenuItem>
                <MenuItem value={MergeChapterOrder.SourceBlocks}>{t`One manga after the other`}</MenuItem>
                <MenuItem value={MergeChapterOrder.UploadDate}>{t`By upload date`}</MenuItem>
                <MenuItem value={MergeChapterOrder.FetchedAt}>{t`By fetch time`}</MenuItem>
                <MenuItem value={MergeChapterOrder.NameNatural}>{t`By name`}</MenuItem>
            </TextField>
            <TextField
                select
                size="small"
                label={t`Only add missing chapters from later manga`}
                value={onlyMissing}
                onChange={(event) => setOnlyMissing(event.target.value as '' | 'yes' | 'no')}
            >
                <MenuItem value="">{t`Keep as it is`}</MenuItem>
                <MenuItem value="yes">{t`Yes`}</MenuItem>
                <MenuItem value="no">{t`No`}</MenuItem>
            </TextField>
            <Button
                size="small"
                variant="outlined"
                disabled={disabled || saving || (!dedupe && !order && !onlyMissing)}
                onClick={apply}
            >
                {t`Apply options`}
            </Button>
        </Stack>
    );
};
