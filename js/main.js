const TESTS = {
  1: {
    mavzu: "1-mavzu: Biologiya – hayot haqidagi fan",
    questions: [
      {
        q: "Biologiya fanining asosiy ma'nosiga eng to'g'ri mos keladigan variantni toping:",
        options: ["Tirik organizmlar tuzilishi", "Hayot va tiriklik haqidagi fan", "Faqat o'simliklar haqidagi fan", "Tabiatni o'rganish fani"],
        answer: 1
      },
      {
        q: "Quyidagilardan qaysi biri o'rganish obyektiga ko'ra tasniflashga kirmaydi?",
        options: ["Botanika", "Ekologiya", "Zoologiya", "Mikologiya"],
        answer: 2
      },
      {
        q: "Quyidagi fanlardan qaysi biri jarayonlarni o'rganadi?",
        options: ["Anatomiya", "Sitologiya", "Fiziologiya", "Sistematika"],
        answer: 2
      },
      {
        q: "Quyidagi juftliklardan qaysi biri to'g'ri mos kelmagan?",
        options: ["Mikologiya – zamburug'lar", "Zoologiya – hayvonlar", "Sitologiya – organizm tizimi", "Botanika – o'simliklar"],
        answer: 2
      },
      {
        q: "Genetika nimani o'rganadi?",
        options: ["Organizm ichki tuzilishini", "Irsiyat va o'zgaruvchanlikni", "Ekologik muhitni", "Hayvonlar tizimini"],
        answer: 1
      },
      {
        q: "Quyidagi fanlardan qaysi biri o'xshash belgilar asosida guruhlash bilan shug'ullanadi?",
        options: ["Fiziologiya", "Sistematika", "Anatomiya", "Ekologiya"],
        answer: 1
      },
      {
        q: "Ekologiya fanining asosiy vazifasi qaysi?",
        options: ["Hujayrani o'rganish", "Organizm ichki tuzilishini o'rganish", "Organizm va muhit o'rtasidagi munosabat", "Irsiyatni o'rganish"],
        answer: 2
      },
      {
        q: "Quyidagi variantlardan qaysi biri mikrobiologiyaga xos emas?",
        options: ["Kichik organizmlar", "Ko'zga ko'rinmas mavjudotlar", "Yirik hayvonlar", "Bakteriyalar"],
        answer: 2
      },
      {
        q: "Anatomiya va fiziologiya o'rtasidagi asosiy farqni aniqlang:",
        options: ["Ikkalasi ham bir xil", "Anatomiya tuzilish, fiziologiya jarayon", "Anatomiya jarayon, fiziologiya tuzilish", "Ikkalasi ham muhitni o'rganadi"],
        answer: 1
      },
      {
        q: "Quyidagi fanlardan qaysi biri eng kichik darajani o'rganadi?",
        options: ["Zoologiya", "Sitologiya", "Ekologiya", "Sistematika"],
        answer: 1
      },
      {
        q: "Biologiya fanining ahamiyati noto'g'ri berilgan variantni toping:",
        options: ["Qishloq xo'jaligida foydali", "Tibbiyotda foydali", "Tabiatni boshqarishga yordam beradi", "Faqat nazariy fan"],
        answer: 3
      },
      {
        q: "Quyidagilardan qaysi biri bevosita chorvachilik bilan bog'liq?",
        options: ["Botanika", "Zoologiya", "Sitologiya", "Ekologiya"],
        answer: 1
      },
      {
        q: "Ibn Sino fikriga ko'ra kasalliklarning sababi nimada?",
        options: ["Iqlim o'zgarishi", "Ovqatlanish tartibi buzilishi", "Genetika", "Infeksiya"],
        answer: 1
      },
      {
        q: "Quyidagi moddalar ichidan organizm uchun zarurlari qaysi?",
        options: ["Faqat suv", "Faqat vitamin", "Mineral + vitamin", "Faqat oqsil"],
        answer: 2
      },
      {
        q: "Quyidagi faoliyatlardan qaysi biri biologiya faniga bevosita bog'liq emas?",
        options: ["Ekin ekish", "Dorivor o'simliklardan foydalanish", "Uy qurish", "Hayvonlarni boqish"],
        answer: 2
      },
      {
        q: "Quyidagi olimlardan qaysi biri qalqonsimon bezni o'rgangan?",
        options: ["Jo'ra Azimboyev", "Yolqin To'raqulov", "Mashhura Egamova", "Valiyev"],
        answer: 1
      },
      {
        q: "Quyidagi olimlardan qaysi biri genetika bilan shug'ullangan?",
        options: ["Jo'ra Azimboyev", "Jo'ra Azimboyevich Musayev", "Rahimova", "Pratov"],
        answer: 1
      },
      {
        q: "Quyidagi sohalardan qaysi biri tibbiyotda zaharlar bilan bog'liq?",
        options: ["Botanika", "Zoologiya", "Mikrobiologiya", "Hammasi"],
        answer: 3
      },
      {
        q: "Organizm va tashqi muhit o'rtasidagi ta'sir natijasi nimaga olib keladi?",
        options: ["Faqat zarar", "Faqat foyda", "O'zgarish va moslashuv", "Hech narsaga"],
        answer: 2
      },
      {
        q: "Quyidagilardan qaysi biri biologiya rivojiga hissa qo'shgan olim emas?",
        options: ["Ibn Sino", "Yolqin To'raqulov", "Jo'ra Azimboyev", "Nyuton"],
        answer: 3
      },
      {
        q: "Quyidagi fanlardan qaysi biri bir vaqtning o'zida ham tuzilish, ham jarayonni qisman qamrab oladi?",
        options: ["Fiziologiya", "Sitologiya", "Ekologiya", "Genetika"],
        answer: 1
      },
      {
        q: "Quyidagi fanlardan qaysi biri to'g'ridan-to'g'ri sog'lom turmush tarziga ta'sir qiladi?",
        options: ["Ekologiya", "Fiziologiya", "Zoologiya", "Mikologiya"],
        answer: 1
      },
      {
        q: "Biologiya fanini bilish tabiatga qanday ta'sir qiladi?",
        options: ["Salbiy", "Nazoratsiz foydalanish", "Ongli foydalanish", "Foydasiz"],
        answer: 2
      },
      {
        q: "Quyidagi tushunchalardan qaysi biri biologiya bilan eng kam bog'liq?",
        options: ["Hayot", "Tiriklik", "Organizm", "Metall"],
        answer: 3
      },
      {
        q: "Quyidagilardan qaysi biri eng keng qamrovli fan hisoblanadi?",
        options: ["Botanika", "Zoologiya", "Biologiya", "Sitologiya"],
        answer: 2
      }
    ]
  }
};

const LETTERS = ['A', 'B', 'C', 'D'];

const sections = {
  mundarija: document.querySelector('.content'),
  first: document.querySelector('.first'),
  testlar: document.querySelector('.testlar-section')
};

function hideAll() {
  Object.values(sections).forEach(s => {
    if (!s) return;
    s.classList.remove('--visible', '--animated');
  });
}

function showSection(key) {
  hideAll();
  const el = sections[key];
  if (!el) return;
  el.classList.add('--visible');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.classList.add('--animated');
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function revealItems() {
  const items = document.querySelectorAll('.first__inner-list-item, .first__inner-list-third-item');
  items.forEach((item, i) => {
    setTimeout(() => item.classList.add('--revealed'), 80 * i);
  });
}

const mundarijaBtns = document.querySelectorAll('.content__inner-list-item-btn');
mundarijaBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    const total = mundarijaBtns.length;
    const isTestlar = idx === total - 1;
    if (isTestlar) {
      showSection('testlar');
      renderTestlarNav();
      return;
    }
    if (idx === 0) {
      showSection('first');
      setTimeout(revealItems, 200);
      return;
    }
    showSection('mundarija');
    showNotice(`${idx + 1}-mavzu tez orada qo'shiladi!`);
  });
});

function showNotice(msg) {
  let n = document.getElementById('notice');
  if (!n) {
    n = document.createElement('div');
    n.id = 'notice';
    n.style.cssText = `
      position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%) translateY(20px);
      background: #1a7a4a; color: #fff; font-family: Nunito, sans-serif; font-weight: 700;
      font-size: 0.95rem; padding: 12px 30px; border-radius: 30px;
      box-shadow: 0 6px 28px rgba(0,0,0,0.15); z-index: 9999;
      opacity: 0; transition: opacity 0.35s, transform 0.35s;
    `;
    document.body.appendChild(n);
  }
  n.textContent = msg;
  requestAnimationFrame(() => {
    n.style.opacity = '1';
    n.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    n.style.opacity = '0';
    n.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2400);
}

const backBtns = document.querySelectorAll('.back-btn');
backBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    showSection('mundarija');
  });
});

function renderTestlarNav() {
  const nav = document.querySelector('.testlar__nav');
  if (!nav) return;
  nav.innerHTML = '';
  Object.keys(TESTS).forEach(key => {
    const btn = document.createElement('button');
    btn.className = 'testlar__nav-btn';
    btn.textContent = `${key}-mavzu`;
    btn.dataset.mavzu = key;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.testlar__nav-btn').forEach(b => b.classList.remove('--active'));
      btn.classList.add('--active');
      renderTests(parseInt(key));
    });
    nav.appendChild(btn);
  });
  const firstBtn = nav.querySelector('.testlar__nav-btn');
  if (firstBtn) {
    firstBtn.classList.add('--active');
    renderTests(1);
  }
}

function renderTests(mavzuId) {
  const container = document.getElementById('tests-container');
  const scorePanel = document.querySelector('.testlar__score');
  const mavzuTitle = document.querySelector('.testlar__mavzu-title');
  if (!container) return;

  const data = TESTS[mavzuId];
  if (!data) { container.innerHTML = '<p>Testlar yo\'q.</p>'; return; }

  if (mavzuTitle) mavzuTitle.textContent = data.mavzu;
  if (scorePanel) scorePanel.style.display = 'none';
  container.innerHTML = '';

  data.questions.forEach((q, qi) => {
    const card = document.createElement('div');
    card.className = 'test-card';
    card.dataset.qi = qi;

    const qText = document.createElement('div');
    qText.className = 'test-card__question';
    qText.innerHTML = `<span class="test-card__question-num">${qi + 1}.</span> ${q.q}`;
    card.appendChild(qText);

    const opts = document.createElement('div');
    opts.className = 'test-card__options';

    q.options.forEach((opt, oi) => {
      const label = document.createElement('label');
      label.className = 'test-card__option';
      label.dataset.oi = oi;

      const letter = document.createElement('span');
      letter.className = 'test-card__option-letter';
      letter.textContent = LETTERS[oi];

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `q${mavzuId}_${qi}`;
      input.value = oi;
      input.style.display = 'none';

      label.appendChild(letter);
      label.appendChild(input);
      label.appendChild(document.createTextNode(opt));

      input.addEventListener('change', () => {
        opts.querySelectorAll('.test-card__option').forEach(l => l.classList.remove('--selected'));
        label.classList.add('--selected');
        card.querySelector('.test-card__submit').disabled = false;
      });

      opts.appendChild(label);
    });

    card.appendChild(opts);

    const submitBtn = document.createElement('button');
    submitBtn.className = 'test-card__submit';
    submitBtn.textContent = 'Tekshirish';
    submitBtn.disabled = true;
    card.appendChild(submitBtn);

    const result = document.createElement('div');
    result.className = 'test-card__result';
    card.appendChild(result);

    submitBtn.addEventListener('click', () => {
      const selected = opts.querySelector('input:checked');
      if (!selected) return;
      const chosen = parseInt(selected.value);
      const correct = q.answer;

      opts.querySelectorAll('.test-card__option').forEach((lbl, oi) => {
        lbl.style.pointerEvents = 'none';
        if (oi === correct) lbl.classList.add('--correct');
        else if (oi === chosen && chosen !== correct) lbl.classList.add('--wrong');
      });

      submitBtn.disabled = true;

      if (chosen === correct) {
        result.className = 'test-card__result --correct';
        result.textContent = '✅ To\'g\'ri! Ajoyib!';
      } else {
        result.className = 'test-card__result --wrong';
        result.textContent = `❌ Noto'g'ri. To'g'ri javob: ${LETTERS[correct]}) ${q.options[correct]}`;
      }

      updateScore(mavzuId);
    });

    card.style.animationDelay = `${qi * 0.04}s`;
    card.style.animation = 'fadeIn 0.4s ease both';
    container.appendChild(card);
  });
}

function updateScore(mavzuId) {
  const data = TESTS[mavzuId];
  const container = document.getElementById('tests-container');
  const scorePanel = document.querySelector('.testlar__score');
  const cards = container.querySelectorAll('.test-card');
  let answered = 0, correct = 0;

  cards.forEach((card, qi) => {
    const selected = card.querySelector('input:checked');
    if (selected) {
      answered++;
      if (parseInt(selected.value) === data.questions[qi].answer) correct++;
    }
  });

  if (!scorePanel) return;
  const total = data.questions.length;
  scorePanel.style.display = 'block';
  scorePanel.querySelector('.testlar__score-num').textContent = `${correct} / ${answered}`;
  scorePanel.querySelector('.testlar__score-label').textContent =
    `${total} ta savoldan ${answered} tasi javoblandi. ${answered === total ? '🎉 Hammasi tugatildi!' : ''}`;
}

const resetBtn = document.querySelector('.testlar__reset');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    const activeNav = document.querySelector('.testlar__nav-btn.--active');
    if (activeNav) renderTests(parseInt(activeNav.dataset.mavzu));
  });
}