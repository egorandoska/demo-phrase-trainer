const phrases = [
  {
    language: "en",
    phrase: "Could you help me with this?",
    translation: "Вы не могли бы помочь мне с этим?",
    tone: "formal / polite",
    hint: "Вежливая просьба. В официальной речи также подойдет «Could you please help me with this?»"
  },
  {
    language: "en",
    phrase: "I would like to order a coffee.",
    translation: "Я хотел бы заказать кофе.",
    tone: "formal / polite",
    hint: "Конструкция «would like» звучит мягче и вежливее, чем «I want»."
  },
  {
    language: "en",
    phrase: "What's up?",
    translation: "Как дела?",
    tone: "informal",
    hint: "Употребляется в неформальном общении с друзьями и знакомыми."
  },
  {
    language: "en",
    phrase: "See you later!",
    translation: "Увидимся позже!",
    tone: "informal",
    hint: "Нейтральное дружеское прощание в повседневной разговорной речи."
  },
  {
    language: "de",
    phrase: "Könnten Sie mir bitte helfen?",
    translation: "Вы не могли бы мне помочь?",
    tone: "formal / Sie",
    hint: "Для обращения к незнакомому человеку или в официальной ситуации используйте Sie."
  },
  {
    language: "de",
    phrase: "Ich möchte einen Kaffee bestellen.",
    translation: "Я хотел бы заказать кофе.",
    tone: "formal / polite",
    hint: "Фраза подходит для кафе и ресторана: «möchte» делает просьбу вежливой."
  },
  {
    language: "de",
    phrase: "Wie geht's?",
    translation: "Как дела?",
    tone: "informal / du",
    hint: "Сокращенная форма «Wie geht es dir?» для друзей и близких людей."
  },
  {
    language: "de",
    phrase: "Bis später!",
    translation: "До скорого!",
    tone: "informal",
    hint: "Обычная дружеская форма прощания в разговорной немецкой речи."
  }
];

const languageNames = {
  en: "Английский",
  de: "Немецкий"
};

const languageButtons = document.querySelectorAll(".language-button");
const oldPhraseSelect = document.getElementById("phrase-select");
const showBreakdownButton = document.getElementById("show-breakdown");
const languageLabel = document.getElementById("language-label");
const toneLabel = document.getElementById("tone-label");
const originalText = document.getElementById("original-text");
const translationText = document.getElementById("translation-text");
const hintText = document.getElementById("hint-text");

const phraseInput = document.createElement("input");
phraseInput.id = "phrase-select";
phraseInput.name = "phrase";
phraseInput.type = "text";
phraseInput.placeholder = "Выберите или введите фразу";
phraseInput.autocomplete = "off";
phraseInput.setAttribute("aria-label", "Фраза");

const datalist = document.createElement("datalist");
datalist.id = "phrase-options";
phraseInput.setAttribute("list", datalist.id);
oldPhraseSelect.replaceWith(phraseInput);
phraseInput.after(datalist);

let activeLanguage = "all";

function normalize(value) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

function updatePhraseOptions() {
  datalist.replaceChildren();

  const filtered = phrases.filter(
    (item) => activeLanguage === "all" || item.language === activeLanguage
  );

  filtered.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.phrase;
    datalist.appendChild(option);
  });

  const current = normalize(phraseInput.value);
  if (!current) {
    phraseInput.value = filtered.length ? filtered[0].phrase : "";
  }

  if (current) {
    const visibleMatch = filtered.find(
      (item) => normalize(item.phrase) === current
    );
    if (!visibleMatch) {
      phraseInput.value = "";
    }
  }
}

function detectLanguage(text) {
  if (activeLanguage !== "all") {
    return activeLanguage;
  }

  if (/[äöüßÄÖÜ]/u.test(text)) {
    return "de";
  }

  const germanWords = /\b(ich|du|sie|wir|ihr|können|möchte|bitte|guten|hallo|wie|geht)\b/iu;
  if (germanWords.test(text)) {
    return "de";
  }

  return "en";
}

function showPhrase(item) {
  languageLabel.textContent = languageNames[item.language];
  toneLabel.textContent = item.tone;
  originalText.textContent = item.phrase;
  translationText.textContent = item.translation;
  hintText.textContent = item.hint;
}

function showCustomTemplate(text) {
  const language = detectLanguage(text);
  const textTemplates = {
    en: {
      tone: "context needed",
      translation: "Точный перевод нужно уточнить: фраза не найдена в готовом наборе.",
      hint: "Уточните контекст, собеседника и цель фразы. Затем используйте подходящую English форму и проверьте местоимения и время."
    },
    de: {
      tone: "du/Sie уточнить",
      translation: "Точный перевод нужно уточнить: фраза не найдена в готовом наборе.",
      hint: "Уточните контекст и выберите обращение: du для неформального общения и Sie для формального."
    }
  };

  const template = textTemplates[language];
  languageLabel.textContent = languageNames[language];
  toneLabel.textContent = template.tone;
  originalText.textContent = text;
  translationText.textContent = template.translation;
  hintText.textContent = template.hint;
}

function showBreakdown() {
  const enteredPhrase = phraseInput.value.trim();

  if (!enteredPhrase) {
    languageLabel.textContent = "Примечание";
    toneLabel.textContent = "";
    originalText.textContent = "Введите или выберите фразу";
    translationText.textContent = "";
    hintText.textContent = "Начните вводить текст или выберите вариант из списка.";
    return;
  }

  const normalizedPhrase = normalize(enteredPhrase);
  const exactMatch = phrases.find((item) => {
    if (activeLanguage !== "all" && item.language !== activeLanguage) {
      return false;
    }
    return normalize(item.phrase) === normalizedPhrase;
  });

  if (exactMatch) {
    showPhrase(exactMatch);
  } else {
    showCustomTemplate(enteredPhrase);
  }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeLanguage = button.dataset.language;

    languageButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    updatePhraseOptions();
  });
});

phraseInput.addEventListener("input", () => {
  const enteredPhrase = normalize(phraseInput.value);
  if (!enteredPhrase) {
    return;
  }

  const exactMatch = phrases.find(
    (item) =>
      (activeLanguage === "all" || item.language === activeLanguage) &&
      normalize(item.phrase) === enteredPhrase
  );

  if (exactMatch) {
    showPhrase(exactMatch);
  }
});

phraseInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    showBreakdown();
  }
});

showBreakdownButton.addEventListener("click", showBreakdown);

updatePhraseOptions();
showBreakdown();