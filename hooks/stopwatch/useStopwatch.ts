"use client";

import { useEffect, useRef, useState } from "react";
import type { Lap, StopwatchAPI } from "./types";

export function useStopwatch(): StopwatchAPI {
    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [laps, setLaps] = useState<Lap[]>([]);

    const startTimeRef = useRef<number | null>(null);
    const elapsedRef = useRef(0);
    const frameRef = useRef<number | null>(null);
    const lapId = useRef(0);

    const tick = () => {
        if (startTimeRef.current !== null) {
            const now = performance.now();
            const value = now - startTimeRef.current + elapsedRef.current;

            setTime(value);
            frameRef.current = requestAnimationFrame(tick);
        }
    };

    const start = () => {
        if (isRunning) return;
        setIsRunning(true);
        startTimeRef.current = performance.now();
        frameRef.current = requestAnimationFrame(tick);
    };

    const stop = () => {
        if (!isRunning) return;

        setIsRunning(false);

        if (frameRef.current) cancelAnimationFrame(frameRef.current);

        if (startTimeRef.current !== null) {
            elapsedRef.current += performance.now() - startTimeRef.current;
        }

        startTimeRef.current = null;
    };

    const reset = () => {
        setIsRunning(false);
        setTime(0);
        setLaps([]);

        elapsedRef.current = 0;
        startTimeRef.current = null;

        if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };

    const lap = () => {
        if (!isRunning) return;

        const newLap: Lap = {
            id: ++lapId.current,
            label: `Lap ${lapId.current}`,
            time,
        };

        setLaps((prev) => [newLap, ...prev]);
    };

    const clearLaps = () => setLaps([]);

    useEffect(() => {
        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, []);

    return {
        time,
        isRunning,
        laps,
        start,
        stop,
        reset,
        lap,
        clearLaps,
    };
}