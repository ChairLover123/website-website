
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
const processCards = document.querySelectorAll(".process-card");

const videoContainer = document.getElementById("process-video");
const videoPlayer = document.getElementById("process-player");
const videoSource = document.getElementById("process-source");
const videoTitle = document.getElementById("video-title");
// Initialise default video
videoSource.src = "videos/identify.mp4";

videoPlayer.loop = true;
videoPlayer.muted = true;
videoPlayer.controls = true;

videoPlayer.load();

// Set default title
videoTitle.textContent = "Identification & Assessment";

// Highlight first process card
if (processCards.length > 0) {
    processCards[0].classList.add("active");
}

// Display video container
videoContainer.classList.add("visible");
processCards.forEach(card => {

    card.addEventListener("click", () => {

        // Remove previous active selection
        processCards.forEach(item => {
            item.classList.remove("active");
        });

        // Highlight selected card
        card.classList.add("active");

        // Stop previous video
        videoPlayer.pause();

        // Load selected video
        // Load and play selected video
        videoSource.src = card.dataset.video;

        videoPlayer.loop = true;
        videoPlayer.muted = true;
        videoPlayer.controls = true;

        videoPlayer.load();

        videoPlayer.play().catch(error => {
            console.log("Autoplay was prevented:", error);
        });

        // Update heading
        videoTitle.textContent = card.dataset.title;

        // Display video section
        videoContainer.classList.add("visible");

        // Scroll towards video
        videoContainer.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});