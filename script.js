const forms = document.querySelectorAll("form");
forms.forEach(form => {
    form.addEventListener('submit' , (e) => {
        e.preventDefault();
});
});
const form = document.querySelector("form");
const input = document.querySelector("input[name='task']")
const list = document.querySelector("ul");

const section = document.querySelectorAll("section");


let tasks = [];
form.addEventListener('submit', (e)=> {
    e.preventDefault();
const text = input.value.trim();
if(text !== "") return;
console.log(text);
input.value = "";
});