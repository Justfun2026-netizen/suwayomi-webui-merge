/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { requestManager } from '@/lib/requests/RequestManager.ts';
import { GET_SERVER_SETTINGS } from '@/lib/graphql/settings/SettingsQuery.ts';
import type { GetServerSettingsQuery, GetServerSettingsQueryVariables } from '@/lib/graphql/generated/graphql.ts';
import { ForkFeaturesAvailableStatus } from '@/lib/graphql/generated/graphql-base.types.ts';

const isMergeActiveInCache = (): boolean => {
    try {
        const result = requestManager.graphQLClient.client.readQuery<
            GetServerSettingsQuery,
            GetServerSettingsQueryVariables
        >({ query: GET_SERVER_SETTINGS });

        return (
            result?.forkFeaturesAvailable === ForkFeaturesAvailableStatus.Available &&
            !result.settings.forkStockMode &&
            result.settings.mergeEnabled
        );
    } catch {
        return false;
    }
};

/**
 * Returns the server's reason for every manga that must not be migrated (merged manga and merge sources), D11.
 * Makes no request while merging is off or unknown (off = stock); the server re-checks on its side regardless.
 */
export const getForkMigrationBlocks = async (mangaIds: number[]): Promise<string[]> => {
    if (!isMergeActiveInCache()) {
        return [];
    }

    const checks = await Promise.all(
        mangaIds.map(async (mangaId) => (await requestManager.getForkMigrationCheck(mangaId).response).data),
    );

    return checks
        .map((check) => check?.forkMigrationCheck)
        .filter((check) => !!check && !check.allowed)
        .map((check) => check!.reason ?? '');
};
