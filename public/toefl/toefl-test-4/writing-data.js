(() => {
  const build = (prompt, chunks, order, explanation) => ({ type: 'build', prompt, chunks, order, explanation });
  window.lessonFourWriting = [
    [
      build('Why is the north entrance blocked?', ['The side doors', 'are being replaced', 'by the maintenance crew.'], [2, 0, 1], 'Действие идёт сейчас, поэтому после The side doors нужна форма are being replaced. By вводит исполнителя.'),
      build('We expected a double room at the hostel. What happened?', ['There was', 'only one bed', 'in the room', 'we were given.'], [2, 0, 3, 1], 'Only ограничивает число кроватей. We were given уточняет, о какой комнате речь.'),
      build('I thought the photograph was taken in winter.', ['What made', 'you think', 'it was taken', 'in winter?'], [1, 3, 2, 0], 'What — подлежащее вопроса. После made + you ставим think без to.'),
      build('Was the second interview recorded?', ['Neither interview', 'was recorded', 'because the battery', 'had run out.'], [3, 1, 0, 2], 'Neither interview — единственное число, поэтому was. Past Perfect показывает, что батарея села раньше.'),
      build('What did the owner of the guesthouse tell you?', ['She reminded us', 'to leave the key', 'in the envelope', 'marked with our room number.'], [1, 3, 0, 2], 'После remind + лицо идёт to + глагол. Marked with … описывает конверт.'),
      build('How did the demonstration go?', ['By the time the lights', 'came back on,', 'most of the audience', 'had already left.'], [3, 2, 0, 1], 'В точке отсчёта came back on, более ранний уход выражен had already left.'),
      build('Why are you interested in the workshop?', ['What interests me', 'most is', 'how the designers', 'test their prototypes.'], [2, 1, 3, 0], 'What interests me most — подлежащее целиком. После is идёт how + подлежащее + глагол.'),
      build('Why are we booking the larger rehearsal room?', ['It has twice', 'as much space', 'as the room', 'we booked last month.'], [1, 3, 2, 0], 'Модель twice as much + неисчисляемое существительное + as задаёт сравнение.'),
      build('Did you manage to reserve a place on the course?', ['I would have enrolled', 'if the course fee', 'had included', 'the required materials.'], [1, 3, 0, 2], 'Нереальное условие в прошлом: would have + форма глагола, if + had + форма глагола.'),
      build('Was the missing receipt the main problem?', ['Not until we checked', 'the original invoice', 'did we discover', 'the duplicate charge.'], [3, 0, 2, 1], 'После вынесенного вперёд Not until в главной части нужна инверсия did we discover.'),
    ],
    [{
      type: 'email',
      title: 'Conflicting Records in the Music Office',
      paragraphs: [
        'You paid for a concert ticket through the university music office. Your card statement shows a charge, but the reservation page says the order was canceled. The concert is on Thursday and you would still like to attend.',
      ],
      goals: ['Describe the mismatch between the two records.', 'Ask the music office to confirm whether you have a seat and say how you can share proof of payment.', 'Explain what you would like the office to do if no seat is available.'],
      model: [
        'Dear Music Office,',
        'I’m writing about an online reservation for Thursday’s concert. My card statement shows a charge, but the reservation page lists my order as canceled.',
        'Could you confirm whether a seat is reserved under my name? I can forward the payment receipt with the order number if that would help you locate the transaction. If the concert is already sold out, could you refund the charge to my original payment method?',
        'Thank you for checking.',
        'Best regards,\nMarin Cole',
      ],
      feedback: 'Факт и запрос разделены. Адресат видит, что проверить, где найти подтверждение и какое действие поможет, если места уже нет.',
    }],
    [{
      type: 'discussion',
      title: 'Historic Signs or New Murals?',
      paragraphs: [
        'Professor Malik: Our town has funding for one public art project this year. It could restore faded advertisements painted on the sides of old buildings, or it could pay local artists to create new murals. How should the town spend the money?',
        'Sofia: Restore the old signs. They tell us what shops and services used to operate in the town, and we can’t get that history back once the signs are gone.',
        'Kenji: Commission new murals. A public project should give artists working here today a chance to show what matters to them.',
      ],
      goals: ['State and support your own position.', 'Build on or respond to the discussion in your own words.', 'Aim for at least 100 words.'],
      model: [
        'I would commission a new mural on a building that people pass every day. Sofia makes a good point about losing the history behind old signs, but the town can photograph those signs and preserve the photographs in its archive. A mural offers a different benefit: residents can take part in deciding what gets painted. For example, an artist could collect stories from older residents and ask teenagers which locations make them feel at home. The resulting mural could bring those perspectives together in a place both groups use. This would make the commission a chance for residents to shape public space, as well as a paid opportunity for a local artist.',
      ],
      feedback: 'Автор отвечает на сомнение Sofia и добавляет критерий участия жителей. Пример со сбором историй и выбором мест показывает, как участие повлияет на результат.',
    }],
  ];
})();
