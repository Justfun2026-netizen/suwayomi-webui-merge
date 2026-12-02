/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { plural } from '@lingui/core/macro';
import { useLingui } from '@lingui/react/macro';
import { requestManager } from '@/lib/requests/RequestManager.ts';
import { makeToast } from '@/base/utils/Toast.ts';
import { getErrorMessage } from '@/lib/HelperFunctions.ts';
import { ForkTimeClearKind } from '@/lib/graphql/generated/graphql-base.types.ts';
import { getTimeClearRange, TIME_CLEAR_PRESETS, type TimeClearPreset } from '@/features/time-clear/TimeClear.utils.ts';

const toLocalInput = (seconds: number) => {
    const date = new Date(seconds * 1000 - new Date(seconds * 1000).getTimezoneOffset() * 60000);
    return date.toISOString().slice(0, 16);
};

const fromLocalInput = (value: string): number | null => {
    if (!value) {
        return null;
    }
    const millis = new Date(value).getTime();
    return Number.isNaN(millis) ? null : Math.floor(millis / 1000);
};

/** Entry count line shown before deleting. Reading progress is only mentioned for History. */
const describeDelete = (kind: ForkTimeClearKind, count: number) =>
    kind === ForkTimeClearKind.History
        ? plural(count, {
              one: 'This deletes # history entry. Reading progress is kept. This cannot be undone.',
              other: 'This deletes # history entries. Reading progress is kept. This cannot be undone.',
          })
        : plural(count, {
              one: 'This deletes # update entry. The chapters stay in your library. This cannot be undone.',
              other: 'This deletes # update entries. The chapters stay in your library. This cannot be undone.',
          });

/** Browser-style "clear data" dialog: pick a range, see the exact count, then delete. */
export const TimeClearDialog = ({
    kind,
    open,
    onClose,
}: {
    kind: ForkTimeClearKind;
    open: boolean;
    onClose: () => void;
}) => {
    const { t } = useLingui();

    const [preset, setPreset] = useState<TimeClearPreset>('HOUR');
    const [customFrom, setCustomFrom] = useState('');
    const [customTo, setCustomTo] = useState('');
    const [count, setCount] = useState<number | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const presetLabels: Record<TimeClearPreset, string> = {
        HOUR: t`Last hour`,
        DAY: t`Last 24 hours`,
        WEEK: t`Last 7 days`,
        FOUR_WEEKS: t`Last 4 weeks`,
        ALL: t`All time`,
        CUSTOM: t`Custom range`,
    };

    useEffect(() => {
        if (open) {
            const now = Math.floor(Date.now() / 1000);
            setCustomFrom(toLocalInput(now - 24 * 60 * 60));
            setCustomTo(toLocalInput(now));
        }
    }, [open]);

    const range = getTimeClearRange(preset, Math.floor(Date.now() / 1000), {
        from: fromLocalInput(customFrom),
        to: fromLocalInput(customTo),
    });
    const rangeKey = range ? `${preset}:${range.from}:${range.to}` : null;

    // The count always comes from the server (dry run), so the confirmation text is exact.
    useEffect(() => {
        setCount(null);
        setError(null);
        if (!open || !range) {
            return undefined;
        }

        let cancelled = false;
        requestManager
            .clearTimeRange({ input: { kind, from: String(range.from), to: String(range.to), dryRun: true } })
            .response.then((response) => {
                if (!cancelled) {
                    setCount(response.data?.clearTimeRange.result.count ?? 0);
                }
            })
            .catch((e) => {
                if (!cancelled) {
                    setError(getErrorMessage(e));
                }
            });

        return () => {
            cancelled = true;
        };
    }, [open, kind, rangeKey]);

    const confirm = async () => {
        if (!range) {
            return;
        }
        setBusy(true);
        try {
            const response = await requestManager.clearTimeRange({
                input: { kind, from: String(range.from), to: String(range.to), dryRun: false },
            }).response;
            const deleted = response.data?.clearTimeRange.result.count ?? 0;
            makeToast(
                kind === ForkTimeClearKind.History
                    ? plural(deleted, { one: 'Deleted # history entry', other: 'Deleted # history entries' })
                    : plural(deleted, { one: 'Deleted # update entry', other: 'Deleted # update entries' }),
                'success',
            );
            onClose();
        } catch (e) {
            makeToast(t`Could not clear`, 'error', getErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    return (
        <Dialog open={open} onClose={busy ? undefined : onClose} fullWidth maxWidth="xs">
            <DialogTitle>{kind === ForkTimeClearKind.History ? t`Clear history` : t`Clear updates`}</DialogTitle>
            <DialogContent>
                <RadioGroup value={preset} onChange={(event) => setPreset(event.target.value as TimeClearPreset)}>
                    {TIME_CLEAR_PRESETS.map((value) => (
                        <FormControlLabel
                            key={value}
                            value={value}
                            control={<Radio />}
                            label={presetLabels[value]}
                            disabled={busy}
                        />
                    ))}
                </RadioGroup>
                {preset === 'CUSTOM' && (
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField
                            type="datetime-local"
                            label={t`From`}
                            value={customFrom}
                            onChange={(event) => setCustomFrom(event.target.value)}
                            slotProps={{ inputLabel: { shrink: true } }}
                            disabled={busy}
                        />
                        <TextField
                            type="datetime-local"
                            label={t`To`}
                            value={customTo}
                            onChange={(event) => setCustomTo(event.target.value)}
                            slotProps={{ inputLabel: { shrink: true } }}
                            disabled={busy}
                        />
                    </Stack>
                )}
                <Typography sx={{ mt: 2, minHeight: 48 }} color={error ? 'error' : undefined}>
                    {error ??
                        (range == null ? (
                            t`Choose a valid range.`
                        ) : count == null ? (
                            <CircularProgress size={18} />
                        ) : (
                            describeDelete(kind, count)
                        ))}
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={busy}>
                    {t`Cancel`}
                </Button>
                <Button color="error" onClick={confirm} disabled={busy || !range || count == null}>
                    {t`Delete`}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

/** Confirmation for turning pause off: shows how many entries of the paused period will be deleted. */
export const ResumeTimeClearDialog = ({
    kind,
    open,
    onClose,
}: {
    kind: ForkTimeClearKind;
    open: boolean;
    onClose: () => void;
}) => {
    const { t } = useLingui();

    const [count, setCount] = useState<number | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setCount(null);
        setError(null);
        if (!open) {
            return undefined;
        }

        let cancelled = false;
        requestManager
            .resumeTimeClear({ input: { kind, dryRun: true } })
            .response.then((response) => {
                if (!cancelled) {
                    setCount(response.data?.resumeTimeClear.result.count ?? 0);
                }
            })
            .catch((e) => {
                if (!cancelled) {
                    setError(getErrorMessage(e));
                }
            });

        return () => {
            cancelled = true;
        };
    }, [open, kind]);

    const confirm = async () => {
        setBusy(true);
        try {
            await requestManager.resumeTimeClear({ input: { kind, dryRun: false } }).response;
            onClose();
        } catch (e) {
            // The server keeps the pause when the clear fails.
            makeToast(t`Could not resume. It stays paused.`, 'error', getErrorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    const message =
        count == null
            ? ''
            : kind === ForkTimeClearKind.History
              ? plural(count, {
                    one: 'Delete # history entry from the paused period? Reading progress is kept. This cannot be undone.',
                    other: 'Delete # history entries from the paused period? Reading progress is kept. This cannot be undone.',
                })
              : plural(count, {
                    one: 'Delete # update entry from the paused period? The chapters stay in your library. This cannot be undone.',
                    other: 'Delete # update entries from the paused period? The chapters stay in your library. This cannot be undone.',
                });

    return (
        <Dialog open={open} onClose={busy ? undefined : onClose} fullWidth maxWidth="xs">
            <DialogTitle>{t`Turn pause off`}</DialogTitle>
            <DialogContent>
                <Typography color={error ? 'error' : undefined} sx={{ minHeight: 48 }}>
                    {error ?? (count == null ? <CircularProgress size={18} /> : message)}
                </Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={busy}>
                    {t`Cancel`}
                </Button>
                <Button color="error" onClick={confirm} disabled={busy || count == null}>
                    {t`Delete and resume`}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
