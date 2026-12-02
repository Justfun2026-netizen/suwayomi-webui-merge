/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useEffect } from 'react';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { useForkFeatures } from '@/features/fork/hooks/useForkFeatures.ts';
import type { ForkTimeClearKind } from '@/lib/graphql/generated/graphql-base.types.ts';

export type TimeClearState = {
    /** The feature master switch is on and available. */
    enabled: boolean;
    /** Epoch seconds as sent by the server, or null when not paused. */
    pausedSince: string | null;
    /**
     * False while the pause state is still unknown. A list must not load before this is true, otherwise a paused list
     * would flash its unfrozen content.
     */
    ready: boolean;
    lastAutoClearJournalId: number | null;
    lastAutoClearCount: number | null;
};

export const useTimeClearState = (kind: ForkTimeClearKind): TimeClearState => {
    const { timeClear } = useForkFeatures();
    const { data: settingsData } = requestManager.useGetServerSettings();
    const { data } = requestManager.useGetTimeClearStatus(kind, {
        skip: !timeClear,
        fetchPolicy: 'cache-and-network',
    });

    const settingsReady = !!settingsData;
    const status = data?.timeClearStatus;

    return {
        enabled: timeClear,
        pausedSince: status?.pausedSince ?? null,
        ready: settingsReady && (!timeClear || !!status),
        lastAutoClearJournalId: status?.lastAutoClearJournalId ?? null,
        lastAutoClearCount: status?.lastAutoClearCount ?? null,
    };
};

/** Runs `onChange` once per distinct value. Used to show the auto-clear notice a single time. */
export const useOnceFor = (key: string | null, onChange: (key: string) => void) => {
    useEffect(() => {
        if (key != null) {
            onChange(key);
        }
    }, [key]);
};
