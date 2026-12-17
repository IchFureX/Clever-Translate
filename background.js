browser.runtime.onMessage.addListener(async function(message) {

    if (message.type !== "TRANSLATE_TEXT") {
        return;
    }

    try {
        const params = new URLSearchParams({
            q: message.text,
            langpair: "en|ru"
        });

        const url = "https://api.mymemory.translated.net/get?" + params;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation Error");
        }

        return {
            success: true,
            translation: data.responseData.translatedText
        };

    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }

});