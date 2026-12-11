/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import type { ReactNode } from 'react';
import List from '@mui/material/List';
import type { DragEndEvent } from '@dnd-kit/core';
import { closestCenter, DndContext } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { DndSortableItem } from '@/lib/dnd-kit/DndSortableItem.tsx';
import { DndKitUtil } from '@/lib/dnd-kit/DndKitUtil.ts';

/** A list whose rows can be dragged into a new order (old merge screens); the rows keep their own up/down buttons. */
export const SortableIdList = ({
    ids,
    disabled,
    onReorder,
    children,
}: {
    ids: number[];
    disabled?: boolean;
    onReorder: (next: number[]) => void;
    children: (id: number, index: number) => ReactNode;
}) => {
    const sensors = DndKitUtil.useSensorsForDevice();

    const handleDragEnd = ({ active, over }: DragEndEvent) => {
        if (disabled || !over || active.id === over.id) {
            return;
        }
        const from = ids.indexOf(Number(active.id));
        const to = ids.indexOf(Number(over.id));
        if (from < 0 || to < 0) {
            return;
        }
        onReorder(arrayMove(ids, from, to));
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={ids} strategy={verticalListSortingStrategy}>
                <List dense>
                    {ids.map((id, index) => (
                        <DndSortableItem key={id} id={id}>
                            {children(id, index)}
                        </DndSortableItem>
                    ))}
                </List>
            </SortableContext>
        </DndContext>
    );
};
