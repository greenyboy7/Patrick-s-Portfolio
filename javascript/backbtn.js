// Back button
document.getElementById("backBtn").addEventListener("click", () => {
    window.location.href = "my portfolio.html";
});

// Scroll animation
const items = document.querySelectorAll(".graphics-item");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    { threshold: 0.2 }
);

items.forEach(item => observer.observe(item));