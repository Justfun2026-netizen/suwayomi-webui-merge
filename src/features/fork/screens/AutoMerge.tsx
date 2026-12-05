/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import { useLocation } from 'react-router-dom';
import { useLingui } from '@lingui/react/macro';
import { useAppTitle } from '@/features/navigation-bar/hooks/useAppTitle.ts';
import { useForkFeatures } from '@/features/fork/hooks/useForkFeatures.ts';
import { AutoMergePanel } from '@/features/fork/components/AutoMergePanel.tsx';

/** Fork F10b: full-page batch merge tool (duplicates and seasons). */
export const AutoMerge = () => {
    const { t } = useLingui();
    useAppTitle(t`Auto merge`);
    const features = useForkFeatures();
    const state = useLocation().state as { mangaIds?: number[] } | null;

    if (!features.merge || !features.duplicates) {
        return (
            <Box sx={{ p: 2 }}>
                <Alert severity="info">{t`Auto merge needs "Manga merging" and "Duplicates" enabled in Settings > Server.`}</Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 2 }}>
            <AutoMergePanel mangaIds={state?.mangaIds} />
        </Box>
    );
};
