/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { requestManager } from '@/lib/requests/RequestManager.ts';

/** Stage and message of the merge that is being created (the old merge progress overlay). */
export const MergeProgressOverlay = ({ active }: { active: boolean }) => {
    const { data } = requestManager.useMergeProgress({ skip: !active });
    const progress = data?.mergeProgress;

    if (!active || !progress) {
        return null;
    }

    const value = progress.total > 0 ? Math.min(100, (progress.done / progress.total) * 100) : undefined;

    return (
        <Stack sx={{ gap: 1, py: 1 }}>
            <LinearProgress variant={value === undefined ? 'indeterminate' : 'determinate'} value={value} />
            <Typography variant="body2" color="text.secondary">
                {progress.message ?? progress.stage}
            </Typography>
        </Stack>
    );
};
