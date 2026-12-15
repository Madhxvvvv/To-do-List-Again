import { state } from "./state.js";

const findTask = id => state.tasks.find(task => task.id === id);

export function addTask(text) {
    text = text.trim();
    if (!text) return false;
    state.tasks.push({ id: Date.now(), text, done: false });
    return true;
}

export function focusTask(id) {
    const task = findTask(id);
    if (task && !task.done) state.activeId = id;
}

export function toggleTask(id) {
    const task = findTask(id);
    if (!task) return;
    task.done = !task.done;
    if (task.done && state.activeId === id) state.activeId = null;
}

export function editTask(id) {
    const task = findTask(id);
    if (!task) return;
    const text = prompt("Edit task", task.text)?.trim();
    if (text) task.text = text.slice(0, 160);
}

export function deleteTask(id) {
    state.tasks = state.tasks.filter(task => task.id !== id);
    if (state.activeId === id) state.activeId = null;
}

export function clearDone() {
    state.tasks = state.tasks.filter(task => !task.done);
}
