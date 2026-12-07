/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useMemo } from 'react';
import Avatar from '@mui/material/Avatar';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { GET_MANGAS_BASE } from '@/lib/graphql/manga/MangaQuery.ts';
import { Mangas } from '@/features/manga/services/Mangas.ts';
import type { GetMangasBaseQuery, GetMangasBaseQueryVariables } from '@/lib/graphql/generated/graphql.ts';

export type CoverInfo = {
    title: string;
    sourceId?: string;
    thumbnailUrl?: string | null;
    thumbnailUrlLastFetched?: string | null;
};

/** The cover of one manga, so a match can be judged by looking at it (the old fork showed one per entry). */
export const MangaCover = ({ info, width = 40, height = 56 }: { info: CoverInfo; width?: number; height?: number }) => (
    <Avatar
        variant="rounded"
        alt={info.title}
        src={info.thumbnailUrl ? Mangas.getThumbnailUrl(info) : undefined}
        sx={{ width, height }}
    >
        {info.title.slice(0, 1)}
    </Avatar>
);

/**
 * Title and cover data for manga that are only known by id (the batch matches, the wizard before its preview).
 * One query for the whole list; ids that the server does not return stay out of the map.
 */
export const useMangaInfo = (ids: number[]): Map<number, CoverInfo> => {
    const unique = useMemo(() => [...new Set(ids)].sort((left, right) => left - right), [ids.join(',')]);
    const request = requestManager.useGetMangas<GetMangasBaseQuery, GetMangasBaseQueryVariables>(
        GET_MANGAS_BASE,
        { filter: { id: { in: unique } }, first: Math.max(unique.length, 1) },
        { skip: unique.length === 0 },
    );
    return useMemo(() => {
        const map = new Map<number, CoverInfo>();
        request.data?.mangas.nodes.forEach((manga) => map.set(manga.id, manga));
        return map;
    }, [request.data]);
};
