/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useState } from 'react';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import {
    MergeChapterOrder,
    MergeDedupeStrategy,
    MergeOfflineMode,
} from '@/lib/graphql/generated/graphql-base.types.ts';
import type { ForkMergeOptionsInput } from '@/lib/graphql/generated/graphql-base.types.ts';
import type { GetMergePresetsQuery } from '@/lib/graphql/generated/graphql.ts';

type TriState = '' | 'yes' | 'no';

/** The merge options of the old merge dialog; empty values mean "use the server setting" / "no condition". */
export type MergeOptionsState = {
    dedupe: MergeDedupeStrategy | '';
    order: MergeChapterOrder | '';
    onlyMissing: boolean;
    offline: MergeOfflineMode | '';
    downloaded: TriState;
    read: TriState;
    bookmarked: TriState;
};

export const DEFAULT_MERGE_OPTIONS: MergeOptionsState = {
    dedupe: '',
    order: '',
    onlyMissing: false,
    offline: '',
    downloaded: '',
    read: '',
    bookmarked: '',
};

const triToBoolean = (value: TriState): boolean | undefined => (value === '' ? undefined : value === 'yes');
const booleanToTri = (value: boolean | null | undefined): TriState => {
    if (value == null) {
        return '';
    }
    return value ? 'yes' : 'no';
};

/** The GraphQL input for the options, or undefined when everything is left at its default. */
export const toMergeOptionsInput = (state: MergeOptionsState): ForkMergeOptionsInput | undefined => {
    const filter = {
        downloaded: triToBoolean(state.downloaded),
        read: triToBoolean(state.read),
        bookmarked: triToBoolean(state.bookmarked),
    };
    const hasFilter = Object.values(filter).some((value) => value !== undefined);
    if (!state.dedupe && !state.order && !state.onlyMissing && !state.offline && !hasFilter) {
        return undefined;
    }
    return {
        dedupeStrategy: state.dedupe || undefined,
        chapterOrder: state.order || undefined,
        onlyMissingFromLaterSources: state.onlyMissing || undefined,
        offlineMode: state.offline || undefined,
        chapterFilter: hasFilter ? filter : undefined,
    };
};

type Preset = GetMergePresetsQuery['mergePresets'][number];

const presetToState = (preset: Preset): MergeOptionsState => ({
    dedupe: preset.keepFirstMangaChapters ? MergeDedupeStrategy.KeepFirstManga : preset.dedupeStrategy,
    order: preset.chapterOrder,
    onlyMissing: preset.onlyMissingFromLaterSources,
    offline: preset.offlineMode,
    downloaded: booleanToTri(preset.chapterFilter?.downloaded),
    read: booleanToTri(preset.chapterFilter?.read),
    bookmarked: booleanToTri(preset.chapterFilter?.bookmarked),
});

const TriStateSelect = ({
    label,
    value,
    onChange,
}: {
    label: string;
    value: TriState;
    onChange: (value: TriState) => void;
}) => {
    const { t } = useLingui();
    return (
        <TextField
            select
            size="small"
            label={label}
            value={value}
            onChange={(event) => onChange(event.target.value as TriState)}
            sx={{ flex: 1 }}
        >
            <MenuItem value="">{t`Any`}</MenuItem>
            <MenuItem value="yes">{t`Yes`}</MenuItem>
            <MenuItem value="no">{t`No`}</MenuItem>
        </TextField>
    );
};

/** Advanced options of the merge dialog (old "Advanced" panel): duplicates, order, filter, presets. */
export const MergeOptionsPanel = ({
    state,
    onChange,
}: {
    state: MergeOptionsState;
    onChange: (state: MergeOptionsState) => void;
}) => {
    const { t } = useLingui();
    const presets = requestManager.useGetMergePresets();
    const [presetName, setPresetName] = useState('');
    const [selectedPreset, setSelectedPreset] = useState('');
    const list = presets.data?.mergePresets ?? [];

    const set = (patch: Partial<MergeOptionsState>) => onChange({ ...state, ...patch });

    const savePreset = async () => {
        try {
            await requestManager.saveMergePreset({
                input: {
                    name: presetName,
                    dedupeStrategy: state.dedupe || MergeDedupeStrategy.PreferredSource,
                    chapterOrder: state.order || MergeChapterOrder.InterleaveByChapterNumber,
                    offlineMode: state.offline || MergeOfflineMode.UseExisting,
                    keepFirstMangaChapters: state.dedupe === MergeDedupeStrategy.KeepFirstManga,
                    onlyMissingFromLaterSources: state.onlyMissing,
                    chapterFilter: toMergeOptionsInput(state)?.chapterFilter,
                },
            }).response;
            makeToast(t`Preset saved.`, 'success');
            setSelectedPreset(presetName.trim());
            setPresetName('');
        } catch (e) {
            makeToast(getErrorMessage(e), 'error');
        }
    };

    const deletePreset = async () => {
        try {
            await requestManager.deleteMergePreset({ input: { name: selectedPreset } }).response;
            setSelectedPreset('');
        } catch (e) {
            makeToast(getErrorMessage(e), 'error');
        }
    };

    return (
        <Stack spacing={2}>
            {list.length > 0 && (
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <TextField
                        select
                        size="small"
                        label={t`Preset`}
                        value={selectedPreset}
                        onChange={(event) => {
                            const name = event.target.value;
                            setSelectedPreset(name);
                            const preset = list.find((entry) => entry.name === name);
                            if (preset) {
                                onChange(presetToState(preset));
                            }
                        }}
                        sx={{ flex: 1 }}
                    >
                        {list.map((preset) => (
                            <MenuItem key={preset.name} value={preset.name}>
                                {preset.name}
                            </MenuItem>
                        ))}
                    </TextField>
                    <Button size="small" color="error" disabled={!selectedPreset} onClick={deletePreset}>
                        {t`Delete preset`}
                    </Button>
                </Stack>
            )}
            <TextField
                select
                size="small"
                label={t`Duplicate chapters`}
                value={state.dedupe}
                onChange={(event) => set({ dedupe: event.target.value as MergeDedupeStrategy | '' })}
            >
                <MenuItem value="">{t`Default from settings`}</MenuItem>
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
                value={state.order}
                onChange={(event) => set({ order: event.target.value as MergeChapterOrder | '' })}
            >
                <MenuItem value="">{t`Default for the merge mode`}</MenuItem>
                <MenuItem value={MergeChapterOrder.InterleaveByChapterNumber}>{t`By chapter number`}</MenuItem>
                <MenuItem value={MergeChapterOrder.SourceBlocks}>{t`One manga after the other`}</MenuItem>
                <MenuItem value={MergeChapterOrder.UploadDate}>{t`By upload date`}</MenuItem>
                <MenuItem value={MergeChapterOrder.FetchedAt}>{t`By fetch time`}</MenuItem>
                <MenuItem value={MergeChapterOrder.NameNatural}>{t`By name`}</MenuItem>
            </TextField>
            <TextField
                select
                size="small"
                label={t`Offline behavior`}
                value={state.offline}
                onChange={(event) => set({ offline: event.target.value as MergeOfflineMode | '' })}
            >
                <MenuItem value="">{t`Default from settings`}</MenuItem>
                <MenuItem
                    value={MergeOfflineMode.UseExisting}
                >{t`Use existing downloads, fetch missing online`}</MenuItem>
                <MenuItem value={MergeOfflineMode.Materialize}>{t`Download merged manga for offline reading`}</MenuItem>
                <MenuItem value={MergeOfflineMode.OnlineOnly}>{t`Online only`}</MenuItem>
            </TextField>
            <FormControlLabel
                control={
                    <Checkbox
                        checked={state.onlyMissing}
                        onChange={(event) => set({ onlyMissing: event.target.checked })}
                    />
                }
                label={t`Only add missing chapters from later manga`}
            />
            <Typography variant="subtitle2">{t`Chapters to merge`}</Typography>
            <Typography variant="caption" color="text.secondary">
                {t`Chapters that do not match are hidden when the merge is created. You can show them again in the merge manager.`}
            </Typography>
            <Stack direction="row" spacing={1}>
                <TriStateSelect
                    label={t`Downloaded`}
                    value={state.downloaded}
                    onChange={(value) => set({ downloaded: value })}
                />
                <TriStateSelect label={t`Read`} value={state.read} onChange={(value) => set({ read: value })} />
                <TriStateSelect
                    label={t`Bookmarked`}
                    value={state.bookmarked}
                    onChange={(value) => set({ bookmarked: value })}
                />
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <TextField
                    size="small"
                    label={t`Save as preset`}
                    value={presetName}
                    onChange={(event) => setPresetName(event.target.value)}
                    sx={{ flex: 1 }}
                />
                <Button size="small" disabled={!presetName.trim()} onClick={savePreset}>
                    {t`Save`}
                </Button>
            </Stack>
        </Stack>
    );
};
