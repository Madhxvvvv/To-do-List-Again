const KEY = "focusgoat-v1";
const defaults = { focus: 25, shortbreak: 5, longbreak: 15 };

export const state = {
    tasks: [],
    filter: "all",
    activeId: null,
    settings: { ...defaults },
    mode: "focus",
    remaining: defaults.focus * 60,
    running: false
};

export function loadState() {
    try {
        const saved = JSON.parse(localStorage.getItem(KEY));
        if (!saved) return;

        if (Array.isArray(saved.tasks)) {
            state.tasks = saved.tasks.filter(task =>
                task && typeof task.id === "number" &&
                typeof task.text === "string" && typeof task.done === "boolean"
            );
        }

        if (["all", "active", "completed"].includes(saved.filter)) {
            state.filter = saved.filter;
        }

        if (state.tasks.some(task => task.id === saved.activeId && !task.done)) {
            state.activeId = saved.activeId;
        }

        for (const mode of Object.keys(defaults)) {
            const minutes = saved.settings?.[mode];
            if (Number.isInteger(minutes) && minutes >= 1 && minutes <= 180) {
                state.settings[mode] = minutes;
            }
        }

        if (Object.hasOwn(defaults, saved.mode)) state.mode = saved.mode;
        state.remaining = state.settings[state.mode] * 60;
    } catch (error) {
        console.warn("Could not load saved data:", error);
    }
}

export function saveState() {
    try {
        localStorage.setItem(KEY, JSON.stringify({
            tasks: state.tasks,
            filter: state.filter,
            activeId: state.activeId,
            settings: state.settings,
            mode: state.mode
        }));
    } catch (error) {
        console.warn("Could not save data:", error);
    }
}