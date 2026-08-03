function clearSelection(qName) {
    const radios = document.getElementsByName(qName);
    for (let i = 0; i < radios.length; i++) {
        radios[i].checked = false;
    }
}

function checkAndSave(questions, nextPage) {
    let score = 0;

    for (let q of questions) {
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        if (!selected) {
            alert("Please answer all questions before proceeding.");
            return; // Do NOT proceed
        }
        if (selected.value === "correct") {
            score++;
        }
    }

    // Save score for this page
    const existing = parseInt(localStorage.getItem("quizScore")) || 0;
    localStorage.setItem("quizScore", existing + score);

    // Go to next page only after saving
    window.location.href = nextPage;
}