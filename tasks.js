import { state } from "./state.js";
const findTask = (id) => state.tasks.find((task) => task.id === id);
export function addTask(task) {
    text=text.trim();
    if(text) state.tasks.push({id: Date.now(), text, done: false});
}
export function focusTask(id) {
    if(!findTask(id).done)) 