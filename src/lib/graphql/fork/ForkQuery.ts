/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import gql from 'graphql-tag';
import {
    FORK_DOCTOR_REPORT,
    FORK_DUPLICATE_CANDIDATE,
    FORK_MERGE_INFO,
    FORK_REINDEX_REPORT,
} from '@/lib/graphql/fork/ForkFragments.ts';

export const GET_MERGE_INFO = gql`
    ${FORK_MERGE_INFO}
    query GET_MERGE_INFO($mangaId: Int!) {
        mergeInfo(mangaId: $mangaId) {
            ...FORK_MERGE_INFO
        }
    }
`;

export const GET_MERGE_PREVIEW = gql`
    query GET_MERGE_PREVIEW($input: MergePreviewInput!) {
        mergePreview(input: $input) {
            sources {
                sourceMangaId
                title
                chapterCount
                sourceId
                thumbnailUrl
                thumbnailUrlLastFetched
            }
            chapterCount
            excludedEntryKeys
            warnings
            gaps {
                afterChapterNumber
                beforeChapterNumber
            }
            conflicts {
                chapterNumber
                keptChapterId
                duplicateChapterIds
            }
            offsets {
                sourceMangaId
                offset
            }
            entries {
                entryKey
                number
                name
                scanlator
                sourceMangaId
                sourceChapterId
                fallbackSourceMangaIds
                kind
                needsManualChoice
            }
        }
    }
`;

export const GET_MERGE_PRESETS = gql`
    query GET_MERGE_PRESETS {
        mergePresets {
            name
            dedupeStrategy
            chapterOrder
            offlineMode
            keepFirstMangaChapters
            onlyMissingFromLaterSources
            chapterFilter {
                downloaded
                read
                bookmarked
            }
        }
    }
`;

export const GET_TRASH_MANGAS = gql`
    query GET_TRASH_MANGAS {
        trashMangas {
            mangaId
            title
            reason
            removedAt
            ownerGroupId
            isMerged
            purgeAfter
        }
    }
`;

export const GET_FORK_JOURNAL = gql`
    query GET_FORK_JOURNAL($limit: Int) {
        forkJournal(limit: $limit) {
            id
            operation
            state
            groupId
            mangaId
            reversible
            createdAt
            undoneAt
            errorMessage
        }
    }
`;

export const GET_FORK_MIGRATION_CHECK = gql`
    query GET_FORK_MIGRATION_CHECK($mangaId: Int!) {
        forkMigrationCheck(mangaId: $mangaId) {
            mangaId
            allowed
            reason
        }
    }
`;

export const GET_FORK_MANGA_STATES = gql`
    query GET_FORK_MANGA_STATES($mangaIds: [Int!]!) {
        forkMangaStates(mangaIds: $mangaIds) {
            mangaId
            mergedIntoMangaId
        }
    }
`;

export const GET_DUPLICATE_CANDIDATES = gql`
    ${FORK_DUPLICATE_CANDIDATE}
    query GET_DUPLICATE_CANDIDATES($mangaId: Int, $limit: Int) {
        duplicateCandidates(mangaId: $mangaId, limit: $limit) {
            ...FORK_DUPLICATE_CANDIDATE
        }
    }
`;

export const GET_AUTO_MERGE_PLAN = gql`
    query GET_AUTO_MERGE_PLAN($limit: Int, $includeBorderline: Boolean, $mangaIds: [Int!]) {
        autoMergePlan(limit: $limit, includeBorderline: $includeBorderline, mangaIds: $mangaIds) {
            groups {
                score
                bucket
                suggestedTitle
                recommendedMode
                reasons
                warnings
                members {
                    mangaId
                    sourceId
                    title
                    chapterCount
                    lastChapter
                    ordinal
                    thumbnailUrl
                    thumbnailUrlLastFetched
                    suggestedOffset
                }
                pairs {
                    mangaIdA
                    mangaIdB
                    score
                }
            }
            families {
                title
                matchedBy
                recommendedMode
                warnings
                members {
                    ordinal
                    suggestedOffset
                    defaultSelected
                    member {
                        mangaId
                        sourceId
                        title
                        chapterCount
                        lastChapter
                        ordinal
                        thumbnailUrl
                        thumbnailUrlLastFetched
                    }
                }
            }
            stats {
                libraryCount
                candidatePairs
                scoredPairs
                strongGroups
                likelyGroups
                borderlineGroups
                families
                durationMs
                algorithmVersion
            }
        }
    }
`;

export const GET_MERGE_SUGGESTIONS = gql`
    ${FORK_DUPLICATE_CANDIDATE}
    query GET_MERGE_SUGGESTIONS($limit: Int) {
        mergeSuggestions(limit: $limit) {
            ...FORK_DUPLICATE_CANDIDATE
        }
    }
`;

export const GET_DOCTOR_LAST_REPORT = gql`
    ${FORK_DOCTOR_REPORT}
    query GET_DOCTOR_LAST_REPORT {
        doctorLastReport {
            ...FORK_DOCTOR_REPORT
        }
    }
`;

export const GET_REINDEX_LAST_REPORT = gql`
    ${FORK_REINDEX_REPORT}
    query GET_REINDEX_LAST_REPORT {
        reindexLastReport {
            ...FORK_REINDEX_REPORT
        }
    }
`;
