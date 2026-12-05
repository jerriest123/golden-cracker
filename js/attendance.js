/* =========================
   Attendance System
   ========================= */

(() => {
    const button = document.getElementById("attbtn");
    const counter = document.getElementById("attn");
    const status = document.getElementById("atts");

    if (!button || !counter || !status) return;

    const baseCount = 0;
    const storageKey = "golden-crack-attendance";

    let attended = false;

    // Check previous attendance
    try {
        attended = localStorage.getItem(storageKey) === "true";
    } catch (error) {
        console.warn("Local storage is unavailable.");
    }

    // Update the interface
    function updateAttendance() {
        counter.textContent = baseCount + (attended ? 1 : 0);

        button.disabled = attended;
        button.classList.toggle("done", attended);

        status.textContent = attended
            ? "Cảm ơn bạn đã ghé thăm Golden Crack! 💛"
            : "Nhấn để điểm danh nhé!";
    }

    // Handle attendance
    button.addEventListener("click", () => {
        if (attended) return;

        attended = true;

        try {
            localStorage.setItem(storageKey, "true");
        } catch (error) {
            console.warn("Unable to save attendance.");
        }

        updateAttendance();

        button.classList.add("bump");

        button.addEventListener("animationend", () => {
            button.classList.remove("bump");
        }, { once: true });
    });

    // Initialize
    updateAttendance();
})();