/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import gql from 'graphql-tag';

export const FORK_MERGE_INFO = gql`
    fragment FORK_MERGE_INFO on ForkMergeInfoType {
        groupId
        mergedMangaId
        mode
        coverSourceMangaId
        excludedEntryKeys
        progressSyncStatus
        sources {
            sourceMangaId
            rank
            offset
            enabled
            title
            sourceId
            state
            thumbnailUrl
            thumbnailUrlLastFetched
        }
        partDefinitions {
            key
            name
            number
            pageCount
            sourceChapterIds
        }
        chapterLinks {
            mergedChapterId
            sourceChapterId
            sourceMangaId
            originalNumber
            originalName
            originalScanlator
            status
            kind
            entryKey
            pageStart
            pageEnd
            fallbackSourceMangaIds
            sourceDownloaded
        }
    }
`;

export const FORK_LIFECYCLE_PREVIEW = gql`
    fragment FORK_LIFECYCLE_PREVIEW on ForkLifecyclePreviewType {
        action
        targetState
        virtualChaptersRemoved
        sourcesRestored
        sourceRowsDeleted
        sourceFilesDeleted
        materializedFilesDeleted
        writesProgressBack
        sourceImpact
    }
`;

export const FORK_DUPLICATE_CANDIDATE = gql`
    fragment FORK_DUPLICATE_CANDIDATE on ForkDuplicateCandidateType {
        mangaIdA
        mangaIdB
        score
        strong
        sequelBlocked
        breakdown {
            signal
            weight
            similarity
        }
    }
`;

export const FORK_DOCTOR_REPORT = gql`
    fragment FORK_DOCTOR_REPORT on ForkDoctorReportType {
        dryRun
        repaired
        createdAt
        counts {
            code
            count
        }
        issues {
            code
            repairable
            mangaId
            chapterId
            groupId
            detail
        }
    }
`;

export const FORK_REINDEX_REPORT = gql`
    fragment FORK_REINDEX_REPORT on ForkReindexReportType {
        flaggedButMissing
        presentButUnflagged
        skippedMergedManga
        createdAt
        orphans {
            mangaId
            path
            match
            chapterIds
        }
    }
`;
