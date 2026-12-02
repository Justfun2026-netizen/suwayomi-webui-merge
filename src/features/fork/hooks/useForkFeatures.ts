/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { requestManager } from '@/lib/requests/RequestManager.ts';
import { ForkFeaturesAvailableStatus } from '@/lib/graphql/generated/graphql-base.types.ts';

export type ForkFeatures = {
    available: boolean;
    merge: boolean;
    duplicates: boolean;
    reindex: boolean;
    doctor: boolean;
    timeClear: boolean;
    trash: boolean;
    chapterLevel: boolean;
    confirmPurgeText: boolean;
    reindexDryRun: boolean;
};

/**
 * Mirrors the server gate (ForkFeatureAvailability): migration available, stock mode off and the feature's master
 * switch on. Every fork UI entry point checks this, so with features off no fork entry is shown (R8).
 */
export const useForkFeatures = (): ForkFeatures => {
    const { data } = requestManager.useGetServerSettings();
    const settings = data?.settings;
    const available =
        data?.forkFeaturesAvailable === ForkFeaturesAvailableStatus.Available && !!settings && !settings.forkStockMode;

    return {
        available,
        merge: available && !!settings?.mergeEnabled,
        duplicates: available && !!settings?.duplicatesEnabled,
        reindex: available && !!settings?.reindexEnabled,
        doctor: available && !!settings?.doctorEnabled,
        timeClear: available && !!settings?.timeClearEnabled,
        trash: available && !!settings?.mergeEnabled && !!settings?.lifecycleTrashEnabled,
        chapterLevel: available && !!settings?.mergeEnabled && !!settings?.mergeChapterLevelEnabled,
        confirmPurgeText: settings?.lifecycleConfirmPurgeText ?? true,
        reindexDryRun: settings?.reindexDefaultDryRun ?? true,
    };
};
