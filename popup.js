document.getElementById("checkBtn").addEventListener("click", async () => {

    const resultDiv = document.getElementById("result");
    resultDiv.innerText = "Analyzing...";

    try {

        const tabs = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (!tabs || tabs.length === 0) {
            resultDiv.innerText = "No active tab found.";
            return;
        }

        const tab = tabs[0];

        if (!tab.id) {
            resultDiv.innerText = "Invalid tab.";
            return;
        }

        chrome.tabs.sendMessage(tab.id, { action: "getText" }, (response) => {

            if (chrome.runtime.lastError) {
                resultDiv.innerText = "Content script not loaded.";
                return;
            }

            if (!response || !response.text) {
                resultDiv.innerText = "Could not extract text.";
                return;
            }

            resultDiv.innerText = "Text extracted successfully!";
        });

    } catch (error) {
        resultDiv.innerText = "Error: " + error.message;
    }
});