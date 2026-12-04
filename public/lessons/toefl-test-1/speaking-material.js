(() => {
  const quiz = document.querySelector('#tense-practice');
  const result = document.querySelector('#tense-result');
  const items = [...quiz.querySelectorAll('.tense-item')].map(item => {
    const feedback = item.querySelector('.tense-feedback');
    const status = document.createElement('strong');
    feedback.prepend(status);
    return { select: item.querySelector('select'), correct: item.dataset.answer, feedback, status };
  });

  function hideFeedback() {
    result.hidden = true;
    for (const { feedback } of items) feedback.hidden = true;
  }

  quiz.addEventListener('submit', event => {
    event.preventDefault();
    let correctCount = 0;
    let unanswered = 0;
    for (const { select, correct, feedback, status } of items) {
      const matches = select.value === correct;
      if (matches) correctCount++;
      if (!select.value) unanswered++;
      status.textContent = matches ? 'Верно. ' : select.value ? 'Поправим. ' : 'Без ответа. ';
      feedback.hidden = false;
    }
    result.textContent = 'Верно: ' + correctCount + ' из ' + items.length + '. Без ответа: ' + unanswered + '.';
    result.hidden = false;
  });
  quiz.addEventListener('change', hideFeedback);
  quiz.addEventListener('reset', hideFeedback);
  quiz.querySelector('[type="submit"]').disabled = false;
})();
