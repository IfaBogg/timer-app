export type Lap = {
    id: number;
    label: string;
    time: number;
};

export type StopwatchAPI = {
    time: number;
    isRunning: boolean;
    laps: Lap[];
    start: () => void;
    stop: () => void;
    reset: () => void;
    lap: () => void;
    clearLaps: () => void;
};