//Star Background
const canvas = document.getElementById('star');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawStars(300);
}

function drawStars(count) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < count; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const radius = Math.random() * 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
    }
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

//Planet Info
const infoCard = document.getElementById("infoCard");
const planetName = document.getElementById("planetName");
const planetInfo = document.getElementById("planetInfo");

const data = {
    Mercury: "Closest planet to the Sun.",
    Venus: "Hottest planet in the Solar System.",
    Earth: "Our home planet.",
    Mars: "Known as the Red Planet.",
    Jupiter: "Largest planet in the Solar System.",
    Saturn: "Famous for its rings.",
    Uranus: "Has a unique sideways rotation.",
    Neptune: "Farthest planet from the Sun."
};

document.querySelectorAll(".planet").forEach(planet => {
    planet.addEventListener("click", () => {
        const name = planet.dataset.name;
        planetName.textContent = name;
        planetInfo.textContent = data[name];
        infoCard.classList.add("active");
    });
});

document.getElementById("closeCard").onclick = () => {
    infoCard.classList.remove("active");
};