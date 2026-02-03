const noteEl = document.getElementById("note");
const statusEl = document.getElementById("status");

let currentContent = "";

noteEl.addEventListener("blur", () => {
    const newContent = noteEl.innerHTML;
    console.log(newContent);
});

window.addEventListener("DOMContentLoaded", () => {
    currentContent = noteEl.textContent;
});

