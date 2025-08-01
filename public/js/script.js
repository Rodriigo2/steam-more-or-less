let juegos = [];
let score = 0;
let highScore = 0;

function parseOwners(ownersStr) {
    let [min, max] = ownersStr.split(" .. ").map(n => parseInt(n));
    return (min + max) / 2;
}

function loadScores() {
    const savedScore = localStorage.getItem('score');
    const savedHighScore = localStorage.getItem('highScore');
    score = savedScore ? parseInt(savedScore) : 0;
    highScore = savedHighScore ? parseInt(savedHighScore) : 0;
}

function saveScores() {
    localStorage.setItem('score', score);
    localStorage.setItem('highScore', highScore);
}

async function getNewGames() {
    const res = await fetch('/get-games');
    const data = await res.json();
    juegos = data.games;
    renderGames();
}


function renderGames() {
    const cont = document.getElementById('game-container');
    cont.innerHTML = '';

    juegos.forEach((game, index) => {
        const card = document.createElement('div');
        card.className = 'card bg-secondary text-light shadow-sm p-3';
        card.style.width = '280px';
        card.style.textAlign = 'center';

        card.innerHTML = `
            <h5 class="card-title">${game.name}</h5>
            <img src="https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appid}/header.jpg" class="img-fluid rounded mb-3" alt="${game.name}">
            <button class="btn btn-outline-light" onclick="checkAnswer(${index})">Elegir este</button>
        `;
        cont.appendChild(card);
    });

    document.getElementById('result').textContent = '';
}

function checkAnswer(selectedIndex) {
    const resultEl = document.getElementById('result');
    const [a, b] = juegos;
    const ownersA = parseOwners(a.owners);
    const ownersB = parseOwners(b.owners);

    const isCorrect =
        (selectedIndex === 0 && ownersA >= ownersB) ||
        (selectedIndex === 1 && ownersB >= ownersA);

    if (isCorrect) {
        score++;
        if (score > highScore) {
            highScore = score;
        }
        saveScores();
        resultEl.textContent = `✅ Correcto! Puntuación actual: ${score} | Máxima: ${highScore}`;
        resultEl.classList.remove('text-danger');
        resultEl.classList.add('text-success', 'fw-bold');
        animateResult(resultEl, 'success');
    } else {
        score = 0;
        saveScores();
        resultEl.textContent = `❌ Incorrecto! Puntuación reiniciada a 0 | Máxima: ${highScore}`;
        resultEl.classList.remove('text-success');
        resultEl.classList.add('text-danger', 'fw-bold');
        animateResult(resultEl, 'error');
    }

    updateScore();

    setTimeout(getNewGames, 2000);
}

function updateScore() {
    const scoreEl = document.getElementById('score');
    if (scoreEl) {
        scoreEl.innerHTML = `
            Puntuación actual: <strong>${score}</strong> &nbsp;&nbsp;|&nbsp;&nbsp;
            Máxima puntuación: <strong>${highScore}</strong>
        `;
    }
}

function animateResult(element, type) {
    element.style.transition = 'all 0.5s ease';
    element.style.transform = 'scale(1.1)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 500);
}

document.addEventListener('DOMContentLoaded', () => {
    const cont = document.getElementById('game-container');
    if (cont && !document.getElementById('score')) {
        const scoreDiv = document.createElement('div');
        scoreDiv.id = 'score';
        scoreDiv.style.margin = '10px 0';
        scoreDiv.style.fontSize = '18px';
        scoreDiv.style.fontWeight = 'bold';
        cont.parentNode.insertBefore(scoreDiv, cont);
    }
    loadScores();
    updateScore();
});

getNewGames();
