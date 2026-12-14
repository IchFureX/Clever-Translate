let translateButton = document.createElement("button");

translateButton.textContent = "RU";
translateButton.style.position = "fixed";
translateButton.style.display = "none";
translateButton.style.background = "#9ad7f3";
translateButton.style.color = "white";
translateButton.style.border = "none";
translateButton.style.borderRadius = "8px";
translateButton.style.padding = "7px 14px";
translateButton.style.cursor = "pointer";
translateButton.style.zIndex = "999999";
translateButton.style.fontWeight = "bold";

document.body.appendChild(translateButton);

let selectedWord = "";

document.addEventListener("mouseup", function() {
    const selection = window.getSelection();
    selectedWord = selection.toString().trim();

    if (selectedWord.length === 0) {
        translateButton.style.display = "none";
        return;
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    translateButton.style.left = rect.left + "px";
    translateButton.style.top = Math.max(5, rect.top - 45) + "px";
    translateButton.style.display = "block";
});

translateButton.addEventListener("mousedown", function(event) {
    event.preventDefault();
});

translateButton.addEventListener("click", function() {
    alert("Highlighted Text: " + selectedWord);
});