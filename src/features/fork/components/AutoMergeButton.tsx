/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { Link } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import MergeTypeIcon from '@mui/icons-material/MergeType';
import Tooltip from '@mui/material/Tooltip';
import { useLingui } from '@lingui/react/macro';
import { AppRoutes } from '@/base/AppRoute.constants.ts';
import { useForkFeatures } from '@/features/fork/hooks/useForkFeatures.ts';

/** Fork F10b: always-visible entry to the batch merge tool; hidden while merging or duplicates is off. */
export const AutoMergeButton = () => {
    const { t } = useLingui();
    const features = useForkFeatures();

    if (!features.merge || !features.duplicates) {
        return null;
    }

    return (
        <Tooltip title={t`Auto merge`}>
            <IconButton component={Link} to={AppRoutes.autoMerge.path} color="inherit" aria-label={t`Auto merge`}>
                <MergeTypeIcon />
            </IconButton>
        </Tooltip>
    );
};
