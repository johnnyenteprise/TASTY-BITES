// Basic client-side interactions, module selector and quiz logic

document.addEventListener('DOMContentLoaded', () => {
  // fill year
  document.getElementById('year').textContent = new Date().getFullYear();

  // module selector scroll
  const moduleSelect = document.getElementById('moduleSelect');
  moduleSelect.addEventListener('change', (e) => {
    const id = e.target.value;
    const el = document.getElementById(id);
    if (el) {
      el.querySelector('.accordion-button').scrollIntoView({behavior:'smooth', block:'center'});
      // open the accordion item
      const bsCollapse = new bootstrap.Collapse(el.querySelector('.accordion-collapse'), {toggle: true});
    }
  });

  // Print syllabus button
  document.getElementById('printSyllabus').addEventListener('click', () => window.print());

  // Quick Quiz logic (3-question flow built as example)
  const quiz = {
    questions: [
      { q: "What does SEO stand for?", options: ["Search Engine Optimization","Social Engagement Optimization","Site Experience Order"], answer: 0 },
      { q: "Which platform is best for B2B marketing?", options: ["Instagram","LinkedIn","TikTok"], answer: 1 },
      { q: "Which KPI measures the % of visitors who leave immediately?", options: ["Conversion Rate","Bounce Rate","CTR"], answer: 1 }
    ],
    index: 0,
    score: 0
  };

  const qText = document.getElementById('qText');
  const feedback = document.getElementById('feedback');
  const submitAnswer = document.getElementById('submitAnswer');
  const nextQ = document.getElementById('nextQ');
  const scoreArea = document.getElementById('scoreArea');
  const scoreText = document.getElementById('scoreText');
  const retryQuiz = document.getElementById('retryQuiz');

  function renderQuestion() {
    const q = quiz.questions[quiz.index];
    qText.innerHTML = <strong>${quiz.index+1}.</strong> ${q.q};
    const optsHtml = q.options.map((opt, i) => {
      const id = opt${i};
      return `
        <div class="form-check">
          <input class="form-check-input" type="radio" name="q1" id="${id}" value="${i}">
          <label class="form-check-label" for="${id}">${opt}</label>
        </div>`;
    }).join('');
    // replace the options area
    const qArea = document.getElementById('questionArea');
    // keep only qText and buttons area structure
    qArea.querySelectorAll('.form-check').forEach(n => n.remove());
    qArea.querySelector('#feedback').style.display = 'none';
    qArea.querySelector('#nextQ').classList.add('d-none');
    // insert options before buttons
    submitAnswer.before( document.createRange().createContextualFragment(optsHtml) );
  }

  // initial render
  renderQuestion();

  submitAnswer.addEventListener('click', () => {
    const checked = document.querySelector('input[name="q1"]:checked');
    if (!checked) {
      feedback.style.display='block';
      feedback.className='';
      feedback.textContent = "Please select an answer.";
      return;
    }
    const selected = parseInt(checked.value, 10);
    const correct = quiz.questions[quiz.index].answer;
    feedback.style.display='block';
    if (selected === correct) {
      feedback.textContent = "Correct ✔";
      feedback.className = 'correct';
      quiz.score++;
    } else {
      feedback.textContent = Wrong ✖ — Correct answer: ${quiz.questions[quiz.index].options[correct]};
      feedback.className = 'wrong';
    }
    submitAnswer.classList.add('d-none');
    nextQ.classList.remove('d-none');
  });

  nextQ.addEventListener('click', () => {
    // clear selection
    document.querySelectorAll('input[name="q1"]').forEach(i => i.checked = false);
    submitAnswer.classList.remove('d-none');
    nextQ.classList.add('d-none');
    quiz.index++;
    if (quiz.index >= quiz.questions.length) {
      // show score
      document.getElementById('questionArea').style.display = 'none';
      scoreArea.style.display = 'block';
      scoreText.textContent = You scored ${quiz.score} out of ${quiz.questions.length}.;
    } else {
      renderQuestion();
    }
  });

  retryQuiz.addEventListener('click', () => {
    quiz.index = 0;
    quiz.score = 0;
    document.getElementById('questionArea').style.display = 'block';
    scoreArea.style.display = 'none';
    // remove old options (if any)
    document.querySelectorAll('#questionArea .form-check').forEach(n => n.remove());
    renderQuestion();
  });

});