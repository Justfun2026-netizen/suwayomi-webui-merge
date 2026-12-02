/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useState } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { plural } from '@lingui/core/macro';
import { useLingui } from '@lingui/react/macro';
import { CustomTooltip } from '@/base/components/CustomTooltip.tsx';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import { ForkTimeClearKind } from '@/lib/graphql/generated/graphql-base.types.ts';
import { ResumeTimeClearDialog, TimeClearDialog } from '@/features/time-clear/components/TimeClearDialogs.tsx';
import { useOnceFor, useTimeClearState } from '@/features/time-clear/hooks/useTimeClearState.ts';

const NOTICE_STORAGE_KEY = 'fork.timeClear.lastNotice';

const wasNoticeShown = (key: string): boolean => {
    try {
        return localStorage.getItem(`${NOTICE_STORAGE_KEY}.${key}`) === '1';
    } catch {
        return false;
    }
};

const markNoticeShown = (key: string) => {
    try {
        localStorage.setItem(`${NOTICE_STORAGE_KEY}.${key}`, '1');
    } catch {
        // storage can be unavailable; the notice may then show again, which is harmless
    }
};

/**
 * App bar buttons for History and Updates: a single Pause/Play icon and a clear button. Renders nothing when the
 * feature is off, so stock mode keeps the stock screens.
 */
export const TimeClearControls = ({ kind }: { kind: ForkTimeClearKind }) => {
    const { t } = useLingui();
    const state = useTimeClearState(kind);
    const [clearOpen, setClearOpen] = useState(false);
    const [resumeOpen, setResumeOpen] = useState(false);

    // After a restart that cleared a paused period, tell the owner once.
    const noticeKey =
        state.enabled && state.lastAutoClearJournalId != null ? `${kind}.${state.lastAutoClearJournalId}` : null;
    useOnceFor(noticeKey, (key) => {
        if (wasNoticeShown(key)) {
            return;
        }
        markNoticeShown(key);
        const count = state.lastAutoClearCount ?? 0;
        makeToast(
            kind === ForkTimeClearKind.History
                ? plural(count, {
                      one: 'Deleted # paused history entry on startup',
                      other: 'Deleted # paused history entries on startup',
                  })
                : plural(count, {
                      one: 'Deleted # paused update entry on startup',
                      other: 'Deleted # paused update entries on startup',
                  }),
            'info',
        );
    });

    if (!state.enabled) {
        return null;
    }

    const paused = state.pausedSince != null;

    const pause = async () => {
        try {
            await requestManager.pauseTimeClear({ input: { kind } }).response;
        } catch (e) {
            makeToast(t`Could not pause`, 'error', getErrorMessage(e));
        }
    };

    const isHistory = kind === ForkTimeClearKind.History;
    const pauseLabels = {
        pause: isHistory ? t`Pause history` : t`Pause updates`,
        resume: isHistory ? t`Turn history pause off` : t`Turn updates pause off`,
    };
    const pauseLabel = paused ? pauseLabels.resume : pauseLabels.pause;

    return (
        <>
            <CustomTooltip title={pauseLabel}>
                <IconButton
                    color="inherit"
                    aria-label={pauseLabel}
                    aria-pressed={paused}
                    onClick={() => (paused ? setResumeOpen(true) : pause())}
                >
                    {paused ? <PlayArrowIcon /> : <PauseIcon />}
                </IconButton>
            </CustomTooltip>
            <CustomTooltip title={kind === ForkTimeClearKind.History ? t`Clear history` : t`Clear updates`}>
                <IconButton
                    color="inherit"
                    aria-label={kind === ForkTimeClearKind.History ? t`Clear history` : t`Clear updates`}
                    onClick={() => setClearOpen(true)}
                >
                    <DeleteSweepIcon />
                </IconButton>
            </CustomTooltip>
            <TimeClearDialog kind={kind} open={clearOpen} onClose={() => setClearOpen(false)} />
            <ResumeTimeClearDialog kind={kind} open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </>
    );
};
