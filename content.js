let translateButton = document.createElement("button");
let selectedText = "";

translateButton.textContent = "RU";
translateButton.style.position = "fixed";
translateButton.style.display = "none";
translateButton.style.background = "#2563eb";
translateButton.style.color = "white";
translateButton.style.border = "none";
translateButton.style.borderRadius = "12px";
translateButton.style.padding = "7px 14px";
translateButton.style.cursor = "pointer";
translateButton.style.zIndex = "999999";
translateButton.style.fontWeight = "bold";

document.body.appendChild(translateButton);

const menuStyle = document.createElement("link");
menuStyle.rel = "stylesheet";
menuStyle.href = browser.runtime.getURL("menu.css");

document.head.appendChild(menuStyle);

const menu = document.createElement("div");
menu.id = "clever-translate-menu";
menu.style.display = "none";

menu.innerHTML = `
    <button class="close">×</button>
    <h2>Clever Translate</h2>

    <div class="mode">
        Mode: EN | RU
    </div>

    <div class="translation">
        <div class="original" id="original-text">
            Selected text
        </div>

        <div class="translated" id="translated-text">
            Translation will appear here
        </div>
    </div>
`;

document.body.appendChild(menu);

menu.querySelector(".close").addEventListener("click", function() {
    menu.style.display = "none";
});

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

    const textToTranslate = selectedText;

    menu.style.display = "block";

    menu.querySelector("#original-text").textContent = textToTranslate;
    menu.querySelector("#translated-text").textContent = "Translating...";

    try {

        const result = await browser.runtime.sendMessage({
            type: "TRANSLATE_TEXT",
            text: textToTranslate
        });

        if (!result || !result.success) {
            throw new Error(result?.error || "No response from background script");
        }

        menu.querySelector("#translated-text").textContent =
            result.translation;

    } catch (error) {

        menu.querySelector("#translated-text").textContent =
            "Error: " + error.message;

    }

});
