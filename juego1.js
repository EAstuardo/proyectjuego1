let score = 0;
function createCircle() {
    const game = document.getElementById("game-area");
    const circle = document.createElement("div");
    circle.classList.add("circle");
    const x = Math.random() * (game.offsetWidth - 60);
    const y = Math.random() * (game.offsetHeight - 60);
    circle.style.left = x + "px";
    circle.style.top = y + "px";
    circle.onclick = () => {
        score++;
        document.getElementById("score").innerText = score;
        circle.remove();
        createCircle();
    };
    game.appendChild(circle);
}
createCircle();
