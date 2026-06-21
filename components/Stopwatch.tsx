"use client";

import { useEffect } from "react";
import { useStopwatch } from "../hooks/stopwatch/useStopwatch";
import Controls from "./Controls";

function format(ms: number) {
    const min = Math.floor(ms / 60000);
    const sec = Math.floor((ms % 60000) / 1000);
    const msPart = Math.floor((ms % 1000) / 10);

    return `${String(min).padStart(2, "0")}:${String(sec).padStart(
        2,
        "0"
    )}:${String(msPart).padStart(2, "0")}`;
}

export default function Stopwatch() {
    const { time, isRunning, laps, start, stop, reset, lap, clearLaps } =
        useStopwatch();

    useEffect(() => {
        const handle = (e: KeyboardEvent) => {
            if (e.code === "Space") {
                e.preventDefault();
                isRunning ? stop() : start();
            }

            if (e.key.toLowerCase() === "r") reset();
            if (e.key.toLowerCase() === "l") lap();
        };

        window.addEventListener("keydown", handle);
        return () => window.removeEventListener("keydown", handle);
    }, [isRunning, start, stop, reset, lap]);

    return (
        <div className="flex flex-col items-center">
            {/* TIMER */}
            <div className="text-6xl font-mono tracking-widest mb-6">
                {format(time)}
            </div>

            {/* CONTROLS */}
            <Controls
                isRunning={isRunning}
                onStart={start}
                onStop={stop}
                onReset={reset}
                onLap={lap}
            />

            {/* LAP LIST */}
            <div className="w-full mt-8 max-h-64 overflow-y-auto space-y-2">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Laps</h2>
                    {laps.length > 0 && (
                        <button
                            onClick={clearLaps}
                            className="text-sm text-red-500 hover:underline"
                        >
                            Clear
                        </button>
                    )}
                </div>

                {laps.map((lap, index) => (
                    <div
                        key={lap.id}
                        className="flex justify-between items-center bg-gray-100 dark:bg-gray-700 p-3 rounded-lg animate-in fade-in slide-in-from-top-2"
                    >
                        <span className="text-sm text-gray-500">
                            {laps.length - index}
                        </span>

                        <span className="font-medium">{lap.label}</span>

                        <span className="font-mono">{format(lap.time)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}