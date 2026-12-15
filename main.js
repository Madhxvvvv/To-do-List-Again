import { state, loadState, saveState } from "./state.js";
import { addTask, focusTask, toggleTask, editTask, deleteTask, clearDone } from "./tasks.js";
import { drawTasks, drawTimer, drawSettings } from "./render.js";
import { startTimer, pauseTimer, resetTimer, setMode, updateSettings } from "./timer.js";
import {
    form, input, list, filters, clearButton, modeButtons,
    startButton, pauseButton, resetButton, settingsForm
} from "./elements.js";

function refreshTasks() {
    saveState();
    drawTasks();
}

form.addEventListener("submit", event => {
    event.preventDefault();
    if (addTask(input.value)) {
        input.value = "";
        refreshTasks();
    }
    input.focus();
});

list.addEventListener("click", event => {
    const control = event.target.closest("[data-action]");
    const li = control?.closest("li[data-id]");
    if (!li) return;
    const id = Number(li.dataset.id);
    switch (control.dataset.action) {
        case "focus": focusTask(id); break;
        case "toggle": toggleTask(id); break;
        case "edit": editTask(id); break;
        case "delete": deleteTask(id); break;
        default: return;
    }
    refreshTasks();
});

filters.forEach(button => {
    button.addEventListener("click", () => {
        state.filter = button.dataset.filter;
        refreshTasks();
    });
});

clearButton.addEventListener("click", () => {
    clearDone();
    refreshTasks();
});

modeButtons.forEach(button => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
});

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);

settingsForm.addEventListener("submit", event => {
    event.preventDefault();
    updateSettings(settingsForm);
});

document.addEventListener("keydown", event => {
if(event.target.closest("input, textarea, select")) return;
if(event.ctrlKey || event.metaKey) return;




loadState();
drawTasks();
drawTimer();
drawSettings();
