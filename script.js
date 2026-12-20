
console.log("AERIS script loaded");

const button = document.getElementById("fullscreen-btn");
const container = document.getElementById("model-container");

if (button && container) {
    console.log("Elements successfully detected");

    button.onclick = async function () {
        console.log("Fullscreen button clicked");

        try {
            if (!document.fullscreenElement) {
                await container.requestFullscreen();
            } else {
                await document.exitFullscreen();
            }
        } catch (error) {
            console.error("Fullscreen failed:", error);
        }
    };
} else {
    console.error("Could not find button or model container");
}

document.addEventListener("fullscreenchange", () => {
    button.textContent = document.fullscreenElement
        ? "✕ Exit Fullscreen"
        : "⛶ Enlarge Model";
});
