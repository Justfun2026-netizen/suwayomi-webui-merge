/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

/** Reserved source id of merged manga (server `ForkMergedSource.ID`, ASCII "SWMERGED"), as the decimal string the API returns. */
export const FORK_MERGED_SOURCE_ID = '6005353588250330436';

export const isMergedManga = (manga: { sourceId: string }): boolean => manga.sourceId === FORK_MERGED_SOURCE_ID;
