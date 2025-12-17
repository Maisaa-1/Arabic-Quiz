document.getElementById('submit-btn').addEventListener('click', calculateScore);
const correctAnswers = {
    q1: 'B',
    q2: 'C',
    q3: 'A',
    q4: 'B',
    q5: 'B',
    q6: 'A',
    q7: 'A',
    q8: 'B',
    q9: 'B',
    q10: 'C'
};
function calculateScore() {
    const resultDiv = document.getElementById('results');
    let score = 0;
    resultDiv.innerHTML = '';
    document.querySelectorAll('label').forEach(label => {
        label.classList.remove('correct', 'incorrect');
    });
    for (let i = 1; i <= 10; i++) {
        const questionName = 'q' + i;
        const correctAnswer = correctAnswers[questionName];
        const selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);
        if (selectedOption) {
            const userAnswer = selectedOption.value;
            const isCorrect = userAnswer === correctAnswer;
            const userLabel = selectedOption.closest('label');
            const actualCorrectLabel = document.querySelector(`input[name="${questionName}"][value="${correctAnswer}"]`).closest('label');
            if (isCorrect) {
                score++;
                userLabel.classList.add('correct');
            } else {
                userLabel.classList.add('incorrect');
                actualCorrectLabel.classList.add('correct');
            }
        } else {
            const actualCorrectLabel = document.querySelector(`input[name="${questionName}"][value="${correctAnswer}"]`).closest('label');
            actualCorrectLabel.classList.add('correct');
        }
    }
    const totalQuestions = 10;
    let feedbackMessage = '';
    if (score === totalQuestions) {
        feedbackMessage = ":star2: نتيجة مثالية! معرفة ممتازة باللغة والثقافة العربية! :star2:";
        resultDiv.style.color = '#004d40';
    } else if (score >= 7) {
        feedbackMessage = `عمل رائع! لقد حصلت على ${score} من أصل ${totalQuestions} أسئلة.`;
        resultDiv.style.color = '#ff6f00';
    } else {
        feedbackMessage = `لقد حصلت على ${score} من أصل ${totalQuestions} أسئلة. حان الوقت لتعلم المزيد!`;
        resultDiv.style.color = '#cc0000';
    }
    resultDiv.innerHTML = `<h2>نتائج الاختبار</h2><p>${feedbackMessage}</p>`;
    document.getElementById('submit-btn').disabled = true;

}
