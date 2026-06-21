"use client";

type Props = {
    isRunning: boolean;
    onStart: () => void;
    onStop: () => void;
    onReset: () => void;
    onLap: () => void;
};

export default function Controls({
    isRunning,
    onStart,
    onStop,
    onReset,
    onLap,
}: Props) {
    return (
        <div className="flex flex-wrap gap-3 mt-6 justify-center">
            <button
                onClick={onStart}
                disabled={isRunning}
                className="px-5 py-2 bg-green-500 text-white rounded-lg disabled:opacity-50"
            >
                Start
            </button>

            <button
                onClick={onStop}
                disabled={!isRunning}
                className="px-5 py-2 bg-yellow-500 text-white rounded-lg disabled:opacity-50"
            >
                Stop
            </button>

            <button
                onClick={onLap}
                disabled={!isRunning}
                className="px-5 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-50"
            >
                Lap
            </button>

            <button
                onClick={onReset}
                className="px-5 py-2 bg-red-500 text-white rounded-lg"
            >
                Reset
            </button>
        </div>
    );
}