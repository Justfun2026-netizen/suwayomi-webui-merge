/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import type { ChapterFilterInput } from '@/lib/graphql/generated/graphql-base.types.ts';

export type TimeClearPreset = 'HOUR' | 'DAY' | 'WEEK' | 'FOUR_WEEKS' | 'ALL' | 'CUSTOM';

export const TIME_CLEAR_PRESETS: TimeClearPreset[] = ['HOUR', 'DAY', 'WEEK', 'FOUR_WEEKS', 'ALL', 'CUSTOM'];

const PRESET_SECONDS: Record<Exclude<TimeClearPreset, 'ALL' | 'CUSTOM'>, number> = {
    HOUR: 60 * 60,
    DAY: 24 * 60 * 60,
    WEEK: 7 * 24 * 60 * 60,
    FOUR_WEEKS: 28 * 24 * 60 * 60,
};

export type TimeClearRange = { from: number; to: number };

/** Epoch-second range of a preset. Returns null for an incomplete or reversed custom range. */
export const getTimeClearRange = (
    preset: TimeClearPreset,
    nowSeconds: number,
    custom?: { from?: number | null; to?: number | null },
): TimeClearRange | null => {
    if (preset === 'ALL') {
        return { from: 1, to: nowSeconds };
    }

    if (preset === 'CUSTOM') {
        if (custom?.from == null || custom.to == null || Number.isNaN(custom.from) || Number.isNaN(custom.to)) {
            return null;
        }
        return custom.from <= custom.to ? { from: custom.from, to: custom.to } : null;
    }

    return { from: nowSeconds - PRESET_SECONDS[preset], to: nowSeconds };
};

/**
 * History list filter. While paused only entries older than the pause are shown, so the list stays frozen.
 * Without a pause (or with the feature off) this is the stock filter.
 */
export const getHistoryFilter = (pausedSince?: string | null): ChapterFilterInput => ({
    lastReadAt: { isNull: false, notEqualToAll: ['0'], ...(pausedSince ? { lessThan: pausedSince } : {}) },
});

/**
 * Updates list filter. With the feature on, cleared chapters (fetchedAt 0) are hidden and a pause freezes the list.
 * With the feature off this is the stock filter.
 */
export const getUpdatesFilter = (timeClearEnabled: boolean, pausedSince?: string | null): ChapterFilterInput => ({
    inLibrary: { equalTo: true },
    ...(timeClearEnabled
        ? { fetchedAt: { greaterThan: '0', ...(pausedSince ? { lessThan: pausedSince } : {}) } }
        : {}),
});
