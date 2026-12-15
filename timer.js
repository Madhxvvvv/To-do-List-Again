import { state, saveState } from "./state.js";
import { drawTimer, drawSettings } from "./render.js";
import { timerStatus } from "./elements.js";

let intervalId = null;
let endTime = 0;

function stopTimer() {
    clearInterval(intervalId);
    intervalId = null;
    state.running = false;
}

function tick() {
    state.remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    if (state.remaining === 0) {
        stopTimer();
        timerStatus.textContent = state.mode === "focus"
            ? "Focus session complete! Time for a break."
            : "Break complete! Ready to focus?";
    }
    drawTimer();
}

export function startTimer() {
    if (state.running) return;
    if (state.remaining === 0) state.remaining = state.settings[state.mode] * 60;

    timerStatus.textContent = "";
    endTime = Date.now() + state.remaining * 1000;
    state.running = true;
    intervalId = setInterval(tick, 200);
    drawTimer();
}

export function pauseTimer() {
    if (!state.running) return;
    tick();
    if (!state.running) return;
    stopTimer();
    timerStatus.textContent = "Paused";
    drawTimer();
}

export function resetTimer() {
    stopTimer();
    state.remaining = state.settings[state.mode] * 60;
    timerStatus.textContent = "";
    drawTimer();
}

export function setMode(mode) {
    if (!Object.hasOwn(state.settings, mode) || state.mode === mode) return;
    state.mode = mode;
    resetTimer();
    saveState();
}

export function updateSettings(form) {
    const data = new FormData(form);
    const settings = {};
    for (const mode of Object.keys(state.settings)) {
        const value = Number(data.get(mode));
        if (!Number.isInteger(value) || value < 1 || value > 180) return;
        settings[mode] = value;
    }

    state.settings = settings;
    resetTimer();
    drawSettings();
    saveState();
    timerStatus.textContent = "Settings saved.";
}