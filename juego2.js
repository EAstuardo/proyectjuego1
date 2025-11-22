let points = 0;
const questions = [
    { q: "¿Cuál es el planeta más grande del Sistema Solar?", options: ["Marte","Júpiter","Venus","Mercurio"], answer: 1 },
    { q: "¿Quién pintó la Mona Lisa?", options: ["Picasso","Miguel Ángel","Da Vinci","Van Gogh"], answer: 2 },
    { q: "¿Cuántos lados tiene un hexágono?", options: ["5","6","7","8"], answer: 1 }
];
function loadQuestion() {
    const random = Math.floor(Math.random() * questions.length);
    const q = questions[random];
    document.getElementById("question").innerHTML = `<h3>${q.q}</h3>`;
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    q.options.forEach((opt, index) => {
        const btn = document.createElement("div");
        btn.classList.add("option");
        btn.innerText = opt;
        btn.onclick = () => {
            if (index === q.answer) {
                btn.classList.add("correct");
                points++;
            } else btn.classList.add("incorrect");
            document.getElementById("points").innerText = points;
            setTimeout(loadQuestion, 800);
        };
        optionsDiv.appendChild(btn);
    });
}
loadQuestion();
