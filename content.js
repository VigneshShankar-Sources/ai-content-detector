chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    console.log("Message received:", request);

    if (request.action === "getText") {
        const text = document.body.innerText;
        console.log("Extracted length:", text.length);
        sendResponse({ text: text });
    }

    return true;
});