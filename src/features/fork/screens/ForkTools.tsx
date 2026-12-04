/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useLingui } from '@lingui/react/macro';
import { useAppTitle } from '@/features/navigation-bar/hooks/useAppTitle.ts';
import { useForkFeatures } from '@/features/fork/hooks/useForkFeatures.ts';
import { AutoMergePanel } from '@/features/fork/components/AutoMergePanel.tsx';
import {
    DoctorPanel,
    DuplicatesPanel,
    JournalPanel,
    ReindexPanel,
    TrashPanel,
} from '@/features/fork/components/ForkPanels.tsx';

type TabKey = 'auto' | 'trash' | 'doctor' | 'reindex' | 'duplicates' | 'history';

/** "Merge & library tools": only the tabs whose server feature is enabled are shown (R8). */
export const ForkTools = () => {
    const { t } = useLingui();
    useAppTitle(t`Merge & library tools`);
    const features = useForkFeatures();

    const tabs = (
        [
            ['auto', t`Auto merge`, features.merge && features.duplicates],
            ['trash', t`Trash`, features.trash],
            ['history', t`History`, features.merge],
            ['doctor', t`Doctor`, features.doctor],
            ['reindex', t`Reindex downloads`, features.reindex],
            ['duplicates', t`Duplicates`, features.duplicates],
        ] as [TabKey, string, boolean][]
    ).filter(([, , enabled]) => enabled);

    const [selected, setSelected] = useState<TabKey | null>(null);
    const active = tabs.find(([key]) => key === selected)?.[0] ?? tabs[0]?.[0];

    if (!tabs.length) {
        return (
            <Alert severity="info">{t`No merge or library tool is enabled. Enable them in Settings > Server.`}</Alert>
        );
    }

    return (
        <Box sx={{ p: 2 }}>
            <Tabs value={active} onChange={(_, value: TabKey) => setSelected(value)} variant="scrollable">
                {tabs.map(([key, label]) => (
                    <Tab key={key} value={key} label={label} />
                ))}
            </Tabs>
            <Box sx={{ pt: 2 }}>
                {active === 'auto' && <AutoMergePanel />}
                {active === 'trash' && <TrashPanel features={features} />}
                {active === 'history' && <JournalPanel />}
                {active === 'doctor' && <DoctorPanel />}
                {active === 'reindex' && <ReindexPanel features={features} />}
                {active === 'duplicates' && <DuplicatesPanel />}
            </Box>
        </Box>
    );
};
