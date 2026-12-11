/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import gql from 'graphql-tag';
import { FORK_DOCTOR_REPORT, FORK_LIFECYCLE_PREVIEW, FORK_REINDEX_REPORT } from '@/lib/graphql/fork/ForkFragments.ts';

export const CREATE_MERGE = gql`
    mutation CREATE_MERGE($input: CreateMergeInput!) {
        createMerge(input: $input) {
            result {
                groupId
                mergedMangaId
                journalId
                chaptersAdded
                chapterCount
                warnings
            }
        }
    }
`;

export const CREATE_MERGES = gql`
    mutation CREATE_MERGES($input: CreateMergesInput!) {
        createMerges(input: $input) {
            results {
                index
                ok
                mergedMangaId
                errorCode
                errorMessage
            }
        }
    }
`;

export const REORDER_MERGE_SOURCES = gql`
    mutation REORDER_MERGE_SOURCES($input: ReorderMergeSourcesInput!) {
        reorderMergeSources(input: $input) {
            result {
                chapterCount
            }
        }
    }
`;

export const SET_MERGE_ENTRY = gql`
    mutation SET_MERGE_ENTRY($input: SetMergeEntryInput!) {
        setMergeEntry(input: $input) {
            result {
                chapterCount
            }
        }
    }
`;

export const REFRESH_MERGED_MANGA = gql`
    mutation REFRESH_MERGED_MANGA($input: RefreshMergedMangaInput!) {
        refreshMergedManga(input: $input) {
            result {
                mergedMangaId
                chaptersAdded
                chaptersRemoved
                chapterCount
                flaggedForReview
                sources {
                    sourceMangaId
                    ok
                    error
                }
            }
        }
    }
`;

export const SPLIT_MERGED_CHAPTER = gql`
    mutation SPLIT_MERGED_CHAPTER($input: SplitMergedChapterInput!) {
        splitMergedChapter(input: $input) {
            result {
                chapterCount
            }
        }
    }
`;

export const APPLY_LIFECYCLE_ACTION = gql`
    ${FORK_LIFECYCLE_PREVIEW}
    mutation APPLY_LIFECYCLE_ACTION($input: LifecycleActionInput!) {
        applyLifecycleAction(input: $input) {
            preview {
                ...FORK_LIFECYCLE_PREVIEW
            }
            result {
                journalId
                progressWrittenBack
            }
        }
    }
`;

export const RESTORE_FROM_TRASH = gql`
    mutation RESTORE_FROM_TRASH($input: RestoreFromTrashInput!) {
        restoreFromTrash(input: $input) {
            journalId
        }
    }
`;

export const PREVIEW_PURGE = gql`
    mutation PREVIEW_PURGE($input: PreviewPurgeInput!) {
        previewPurge(input: $input) {
            preview {
                nonce
                mangaIds
                mergedMangaRows
                virtualChapterRows
                libraryRemovals
                sourceRowsDeleted
                sourceFilesDeleted
                expiresAt
            }
        }
    }
`;

export const CONFIRM_PURGE = gql`
    mutation CONFIRM_PURGE($input: ConfirmPurgeInput!) {
        confirmPurge(input: $input) {
            purged
        }
    }
`;

export const UNDO_FORK_OPERATION = gql`
    mutation UNDO_FORK_OPERATION($input: UndoForkOperationInput!) {
        undoForkOperation(input: $input) {
            journalId
        }
    }
`;

export const IGNORE_DUPLICATE_PAIR = gql`
    mutation IGNORE_DUPLICATE_PAIR($input: IgnoreDuplicatePairInput!) {
        ignoreDuplicatePair(input: $input) {
            count
        }
    }
`;

export const DOCTOR_RUN = gql`
    ${FORK_DOCTOR_REPORT}
    mutation DOCTOR_RUN($input: DoctorRunInput!) {
        doctorRun(input: $input) {
            report {
                ...FORK_DOCTOR_REPORT
            }
        }
    }
`;

export const REINDEX_SCAN = gql`
    ${FORK_REINDEX_REPORT}
    mutation REINDEX_SCAN($input: ReindexScanInput!) {
        reindexScan(input: $input) {
            report {
                ...FORK_REINDEX_REPORT
            }
        }
    }
`;

export const REINDEX_FIX_FLAGS = gql`
    mutation REINDEX_FIX_FLAGS($input: ReindexFixFlagsInput!) {
        reindexFixFlags(input: $input) {
            count
        }
    }
`;

export const SET_MERGE_OFFSETS = gql`
    mutation SET_MERGE_OFFSETS($input: SetMergeOffsetsInput!) {
        setMergeOffsets(input: $input) {
            result {
                chapterCount
            }
        }
    }
`;

export const SET_MERGE_COVER = gql`
    mutation SET_MERGE_COVER($input: SetMergeCoverInput!) {
        setMergeCover(input: $input) {
            groupId
        }
    }
`;

export const MERGE_MERGED_CHAPTERS = gql`
    mutation MERGE_MERGED_CHAPTERS($input: MergeChaptersInput!) {
        mergeMergedChapters(input: $input) {
            result {
                chapterCount
            }
        }
    }
`;

export const REMOVE_CHAPTER_PART_DEFINITION = gql`
    mutation REMOVE_CHAPTER_PART_DEFINITION($input: RemovePartDefinitionInput!) {
        removeChapterPartDefinition(input: $input) {
            result {
                chapterCount
            }
        }
    }
`;

export const SPLIT_SERIES = gql`
    mutation SPLIT_SERIES($input: SplitSeriesInput!) {
        splitSeries(input: $input) {
            chapterCounts
            createdMangaIds
        }
    }
`;

export const SET_MERGE_OPTIONS = gql`
    mutation SET_MERGE_OPTIONS($input: SetMergeOptionsInput!) {
        setMergeOptions(input: $input) {
            result {
                chapterCount
            }
        }
    }
`;

export const REORDER_MERGED_CHAPTERS = gql`
    mutation REORDER_MERGED_CHAPTERS($input: ReorderMergedChaptersInput!) {
        reorderMergedChapters(input: $input) {
            result {
                chapterCount
            }
        }
    }
`;

export const SAVE_MERGE_PRESET = gql`
    mutation SAVE_MERGE_PRESET($input: SaveMergePresetInput!) {
        saveMergePreset(input: $input) {
            preset {
                name
            }
        }
    }
`;

export const DELETE_MERGE_PRESET = gql`
    mutation DELETE_MERGE_PRESET($input: DeleteMergePresetInput!) {
        deleteMergePreset(input: $input) {
            deleted
        }
    }
`;

export const DOWNLOAD_MERGED_MANGA = gql`
    mutation DOWNLOAD_MERGED_MANGA($input: DownloadMergedMangaInput!) {
        downloadMergedManga(input: $input) {
            queued
        }
    }
`;

export const MERGE_HEALTH = gql`
    mutation MERGE_HEALTH($input: MergeHealthInput!) {
        mergeHealth(input: $input) {
            result {
                mergedMangaId
                ok
                repaired
                issues {
                    severity
                    code
                    message
                    chapterId
                    sourceMangaId
                    sourceChapterId
                    repairable
                }
            }
        }
    }
`;
