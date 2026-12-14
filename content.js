let translateButton = document.createElement("button");
let selectedText = "";

translateButton.textContent = "RU";
translateButton.style.position = "fixed";
translateButton.style.display = "none";
translateButton.style.background = "#9ad7f3";
translateButton.style.color = "white";
translateButton.style.border = "none";
translateButton.style.borderRadius = "12px";
translateButton.style.padding = "7px 14px";
translateButton.style.cursor = "pointer";
translateButton.style.zIndex = "999999";
translateButton.style.fontWeight = "bold";

document.body.appendChild(translateButton);

document.addEventListener("mouseup", function() {
    const selection = window.getSelection();
    selectedText = selection.toString().trim();

    if (selectedText.length === 0) {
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

translateButton.addEventListener("click", async function() {
    if (selectedText.length === 0) {
        return;
    }

    try {
        const result = await browser.runtime.sendMessage({
            type: "TRANSLATE_TEXT",
            text: selectedText
        });

        if (!result.success) {
            throw new Error(result.error);
        }

        alert("Mode: EN | RU\n" + "Translation of the word " + selectedText + ": " + result.translation);

    } catch (error) {
        alert("Error: " + error.message);
    }
});