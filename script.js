const imgSrc = "8.png"; // ваш файл

const container = document.getElementById("ice-rain-bg");

function createIce() {
    const img = document.createElement("img");
    img.src = imgSrc;
    img.className = "ice";

    const size = 25 + Math.random() * 15;
    img.style.width = size + "px";

    img.style.setProperty("--rot", Math.random() * 360 + "deg");
    img.style.left = Math.random() * 100 + "vw";
    img.style.animationDuration = 5 + Math.random() * 3 + "s";

    container.appendChild(img);

    setTimeout(() => img.remove(), 9000);
}

setInterval(createIce, 350);