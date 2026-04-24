/**
 * main.js — Página de homenaje a Grone
 * Maneja: estrellas, varita mágica, scroll reveal, tarjetas flip, juego de trivia
 */

// =============================================
// 1. CANVAS DE ESTRELLAS
// =============================================
(function initStars() {
  const canvas = document.getElementById('starsCanvas');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.015 + 0.005,
        dir: Math.random() > 0.5 ? 1 : -1,
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.alpha += s.speed * s.dir;
      if (s.alpha >= 1 || s.alpha <= 0) s.dir *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 240, 200, ${s.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }

  resize();
  createStars(220);
  drawStars();
  window.addEventListener('resize', () => { resize(); createStars(220); });
})();


// =============================================
// 2. VARITA MÁGICA (efecto de cursor)
// =============================================
(function initMagicWand() {
  const wand = document.getElementById('magicWand');
  const container = document.getElementById('sparkleContainer');
  const symbols = ['✦', '✧', '⭐', '★', '✨', '·', '°', '•'];
  let lastSparkle = 0;

  document.addEventListener('mousemove', e => {
    wand.style.left = e.clientX + 'px';
    wand.style.top = e.clientY + 'px';

    const now = Date.now();
    if (now - lastSparkle > 60) {
      lastSparkle = now;
      spawnSparkle(e.clientX, e.clientY);
    }
  });

  function spawnSparkle(x, y) {
    const el = document.createElement('span');
    el.className = 'sparkle';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = (x + (Math.random() * 20 - 10)) + 'px';
    el.style.top  = (y + (Math.random() * 20 - 10)) + 'px';
    el.style.color = `hsl(${40 + Math.random()*30}, 90%, 70%)`;
    el.style.fontSize = (10 + Math.random() * 10) + 'px';
    container.appendChild(el);
    setTimeout(() => el.remove(), 850);
  }

  // Destello al hacer clic
  document.addEventListener('click', e => {
    for (let i = 0; i < 10; i++) {
      setTimeout(() => spawnSparkle(e.clientX, e.clientY), i * 40);
    }
  });
})();


// =============================================
// 3. SCROLL REVEAL
// =============================================
(function initScrollReveal() {
  const elements = document.querySelectorAll('.scroll-reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
})();


// =============================================
// 4. TARJETAS DE ENSEÑANZAS (flip al click)
// =============================================
(function initTeachingCards() {
  const cards = document.querySelectorAll('.teaching-card');
  cards.forEach(card => {
    function toggle() { card.classList.toggle('flipped'); }
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
})();


// =============================================
// 5. JUEGO: ADIVINA LA ENSEÑANZA
// =============================================
(function initGame() {
  const questions = [
    {
      question: '¿Qué haces cuando alguien querido toma una mala decisión repetidamente?',
      correct: 'Estar presente sin cargar su peso. Acompañar sin absorber.',
      options: [
        'Estar presente sin cargar su peso. Acompañar sin absorber.',
        'Alejarte de inmediato para protegerte.',
        'Darle todos los consejos posibles hasta que cambie.',
        'Ignorarlo hasta que él pida ayuda.',
      ],
      feedback: '✦ Correcto. Puedes amar sin perder tu centro.',
    },
    {
      question: 'Sientes mucha irritación con una persona en tu equipo. ¿Qué te dice Grone que esto podría significar?',
      correct: 'Que lo que te irrita en otros suele ser un espejo de algo tuyo.',
      options: [
        'Que esa persona definitivamente tiene un problema.',
        'Que lo que te irrita en otros suele ser un espejo de algo tuyo.',
        'Que debes cambiar de equipo cuanto antes.',
        'Que la irritación es señal de estrés laboral.',
      ],
      feedback: '✨ ¡Exacto! Los demás son espejos de nosotros mismos.',
    },
    {
      question: 'Te sientes perdido y no sabes qué camino tomar. Según las enseñanzas de Grone, ¿qué deberías hacer primero?',
      correct: 'Hacer silencio y escucharte a ti mismo.',
      options: [
        'Pedir opinión a muchas personas.',
        'Tomar acción inmediata para sentirte en movimiento.',
        'Hacer silencio y escucharte a ti mismo.',
        'Buscar un libro de autoayuda.',
      ],
      feedback: '🔮 Bien. Las respuestas a menudo ya están dentro de ti.',
    },
    {
      question: '¿Cuál es el acto más valiente según la filosofía de Grone?',
      correct: 'Ser genuinamente tú mismo sin importar lo que pida el entorno.',
      options: [
        'Confrontar a quien te lastimó.',
        'Hacer todo lo que sientes sin filtro.',
        'Ser genuinamente tú mismo sin importar lo que pida el entorno.',
        'Liderar grupos grandes con confianza.',
      ],
      feedback: '⭐ La autenticidad es la magia más poderosa.',
    },
    {
      question: 'Dejas ir una relación que ya no te aportaba. ¿Cómo describe Grone ese proceso?',
      correct: 'No es perder, es hacer espacio para lo que sí te pertenece.',
      options: [
        'Una señal de que fallaste en mantener el vínculo.',
        'Algo doloroso que nunca deja de doler.',
        'No es perder, es hacer espacio para lo que sí te pertenece.',
        'Un proceso que solo funciona si el otro también lo entiende.',
      ],
      feedback: '💛 Soltar con conciencia es un acto de amor propio.',
    },
  ];

  let current = 0;
  let score = 0;
  let answered = false;

  const questionArea  = document.getElementById('questionArea');
  const optionsArea   = document.getElementById('optionsArea');
  const feedback      = document.getElementById('gameFeedback');
  const scoreDisplay  = document.getElementById('scoreDisplay');
  const nextBtn       = document.getElementById('nextQuestion');
  const restartBtn    = document.getElementById('restartGame');
  const resultArea    = document.getElementById('gameResult');

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function loadQuestion() {
    answered = false;
    feedback.textContent = '';
    nextBtn.style.display = 'none';
    resultArea.style.display = 'none';
    restartBtn.style.display = 'none';

    const q = questions[current];
    questionArea.textContent = `${current + 1}. ${q.question}`;
    optionsArea.innerHTML = '';

    shuffle(q.options).forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'game-option';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleAnswer(btn, opt, q));
      optionsArea.appendChild(btn);
    });
  }

  function handleAnswer(btn, selected, q) {
    if (answered) return;
    answered = true;

    const allBtns = optionsArea.querySelectorAll('.game-option');
    allBtns.forEach(b => {
      b.disabled = true;
      if (b.textContent === q.correct) b.classList.add('correct');
    });

    if (selected === q.correct) {
      score++;
      scoreDisplay.textContent = score;
      btn.classList.add('correct');
      feedback.textContent = q.feedback;
    } else {
      btn.classList.add('wrong');
      feedback.textContent = '✦ Casi... recuerda las palabras de Grone.';
    }

    if (current < questions.length - 1) {
      nextBtn.style.display = 'inline-block';
    } else {
      showResult();
    }
  }

  function showResult() {
    resultArea.style.display = 'block';
    restartBtn.style.display = 'inline-block';
    const msgs = [
      { min: 5, text: '🌟 ¡Perfecto! Has interiorizado profundamente las enseñanzas de Grone.' },
      { min: 3, text: '✨ ¡Muy bien! Llevas mucha de su sabiduría contigo.' },
      { min: 1, text: '💛 Buen inicio. Las enseñanzas de Grone siguen resonando en ti.' },
      { min: 0, text: '🔮 El camino apenas comienza. Sigue reflexionando.' },
    ];
    const msg = msgs.find(m => score >= m.min);
    resultArea.innerHTML = `<p>${msg.text}</p><p style="margin-top:0.8rem;font-size:1rem;color:var(--text-muted)">Obtuviste <strong style="color:var(--gold)">${score} de ${questions.length}</strong> puntos de sabiduría.</p>`;
  }

  nextBtn.addEventListener('click', () => { current++; loadQuestion(); });
  restartBtn.addEventListener('click', () => { current = 0; score = 0; scoreDisplay.textContent = 0; loadQuestion(); });

  loadQuestion();
})();
