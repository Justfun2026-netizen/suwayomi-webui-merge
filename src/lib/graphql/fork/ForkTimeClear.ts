/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import gql from 'graphql-tag';

export const GET_TIME_CLEAR_STATUS = gql`
    query GET_TIME_CLEAR_STATUS($kind: ForkTimeClearKind!) {
        timeClearStatus(kind: $kind) {
            kind
            pausedSince
            lastAutoClearJournalId
            lastAutoClearCount
            lastAutoClearAt
        }
    }
`;

export const CLEAR_TIME_RANGE = gql`
    mutation CLEAR_TIME_RANGE($input: ClearTimeRangeInput!) {
        clearTimeRange(input: $input) {
            result {
                kind
                from
                to
                count
                dryRun
                journalId
            }
        }
    }
`;

export const PAUSE_TIME_CLEAR = gql`
    mutation PAUSE_TIME_CLEAR($input: PauseTimeClearInput!) {
        pauseTimeClear(input: $input) {
            status {
                kind
                pausedSince
                lastAutoClearJournalId
                lastAutoClearCount
                lastAutoClearAt
            }
        }
    }
`;

export const RESUME_TIME_CLEAR = gql`
    mutation RESUME_TIME_CLEAR($input: ResumeTimeClearInput!) {
        resumeTimeClear(input: $input) {
            result {
                kind
                from
                to
                count
                dryRun
                journalId
            }
            status {
                kind
                pausedSince
                lastAutoClearJournalId
                lastAutoClearCount
                lastAutoClearAt
            }
        }
    }
`;
