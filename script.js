document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".progres > div").forEach(bar => {
        bar.style.width = "0";
        setTimeout(() => {
            const progress = getComputedStyle(bar).getPropertyValue("--progress");
            bar.style.width = progress;
        }, 200);
    });
});
