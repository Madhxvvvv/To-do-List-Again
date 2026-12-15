import { state } from "./state.js";
import {
    list, count, filters, emptyMessage, clearButton, activeTask,
    timer, modeButtons, startButton, pauseButton, settingsForm
} from "./elements.js";

function taskButton(text, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = text;
    button.dataset.action = action;
    return button;
}

export function drawTasks() {
    list.innerHTML = "";

    const visibleTasks = state.tasks.filter(task => {
        if (state.filter === "active") return !task.done;
        if (state.filter === "completed") return task.done;
        return true;
    });

    visibleTasks.forEach(task => {
        const li = document.createElement("li");
        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";
        if (task.id === state.activeId) li.classList.add("focused");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.dataset.action = "toggle";
        checkbox.setAttribute("aria-label", "Complete " + task.text);

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";
        const focus = taskButton(task.id === state.activeId ? "Focused" : "Focus", "focus");
        focus.disabled = task.done || task.id === state.activeId;
        actions.append(focus, taskButton("Edit", "edit"), taskButton("Delete", "delete"));

        li.append(checkbox, text, actions);
        list.appendChild(li);
    });

    count.textContent = state.tasks.length;
    emptyMessage.hidden = visibleTasks.length > 0;
    emptyMessage.textContent = state.filter === "all" ? "No tasks yet." :
        state.filter === "active" ? "No active tasks." : "No completed tasks.";

    filters.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.filter === state.filter));
    });
    clearButton.disabled = !state.tasks.some(task => task.done);

    const selected = state.tasks.find(task => task.id === state.activeId);
    activeTask.textContent = selected ? "Focusing on: " + selected.text : "Pick your task to focus on";
}

export function drawTimer() {
    const minutes = Math.floor(state.remaining / 60);
    const seconds = state.remaining % 60;
    const value = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
    timer.textContent = value;
    timer.dateTime = "PT" + state.remaining + "S";
    document.title = state.running ? value + " | FocusGoat" : "FocusGoat";
    startButton.disabled = state.running;
    pauseButton.disabled = !state.running;

    modeButtons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.mode === state.mode));
    });
}

export function drawSettings() {
    for (const mode of Object.keys(state.settings)) {
        settingsForm.elements.namedItem(mode).value = state.settings[mode];
    }
}