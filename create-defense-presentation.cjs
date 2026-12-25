const path = require('node:path');
const fs = require('node:fs');
const PptxGenJS = require('pptxgenjs');

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Савельев Александр Михайлович';
pptx.title = 'Индивидуальное портфолио студента';
pptx.subject = 'Защита индивидуального проекта';

const C = {
  ink: '192839',
  muted: '4D5D70',
  accent: '244C72',
  accentBg: 'EEF3F8',
  panel: 'FFFFFF',
  paper: 'F5F7FA',
  line: 'C4D2DF',
  lineSoft: 'D9E3EC',
  white: 'FFFFFF',
  light: 'D6E4EF',
};
const W = 13.333;
const H = 7.5;
const FONT = 'Segoe UI';
const assets = path.join(__dirname, 'assets');
const shot = (name) => path.join(assets, 'presentation', name);
const factory = path.join(assets, 'automation-factory.jpg');

const rect = (s, x, y, w, h, fill, line, radius) =>
  s.addShape(radius ? pptx.ShapeType.roundRect : pptx.ShapeType.rect, {
    x, y, w, h,
    rectRadius: radius,
    fill: fill == null ? { color: 'FFFFFF', transparency: 100 } : (typeof fill === 'string' ? { color: fill } : fill),
    line: line ? { color: line, width: 1 } : { color: 'FFFFFF', transparency: 100 },
  });
const text = (s, value, x, y, w, h, o = {}) =>
  s.addText(value, { x, y, w, h, margin: 0, fontFace: FONT, fontSize: 18, color: C.ink, valign: 'mid', ...o });
const notes = (s, value) => s.addNotes(value);

function base(n) {
  const s = pptx.addSlide();
  s.background = { color: C.paper };
  if (fs.existsSync(factory)) {
    s.addImage({ path: factory, x: 0, y: 0, w: W, h: H, altText: 'Фон: автоматизированное производство' });
    rect(s, 0, 0, W, H, { color: 'F5F7FA', transparency: 13 });
  }
  rect(s, 0, 0, W, 0.16, C.panel);
  rect(s, 0, 0.16, W, 0.008, C.line);
  text(s, 'Александр Савельев', 0.72, 0.38, 4, 0.32, { fontSize: 12, bold: true });
  text(s, 'ЗАЩИТА ПРОЕКТА', 5.2, 0.38, 3.1, 0.32, { fontSize: 10, bold: true, align: 'center', color: C.muted, charSpacing: 1.6 });
  text(s, 'ЮУрГТК · ТМ-263/К', 9.2, 0.38, 3.41, 0.32, { fontSize: 10, bold: true, align: 'right', color: C.muted });
  rect(s, 0, H - 0.42, W, 0.42, C.panel);
  rect(s, 0, H - 0.42, W, 0.008, C.line);
  text(s, '© 2026 Александр Савельев  ·  Индивидуальное портфолио студента', 0.72, H - 0.36, 8.5, 0.28, { fontSize: 9.5, color: C.muted });
  text(s, `${String(n).padStart(2, '0')} / 08`, 11.2, H - 0.36, 1.41, 0.28, { fontSize: 9.5, bold: true, align: 'right', color: C.accent, charSpacing: 0.8 });
  return s;
}

function kicker(s, value, y = 0.82) {
  text(s, value, 0.72, y, 10, 0.28, { fontSize: 10.5, bold: true, color: C.accent, charSpacing: 1.8 });
}

// 1. Титульный лист
{
  const s = base(1);
  rect(s, 0.72, 1.34, 7.9, 5.34, C.panel, C.line, 0.06);
  rect(s, 0.72, 1.34, 7.9, 0.035, C.accent);
  kicker(s, 'ИНДИВИДУАЛЬНЫЙ ПРОЕКТ', 1.68);
  text(s, 'ГБПОУ «Южно-Уральский государственный\nтехнический колледж»', 0.98, 2.08, 7.4, 0.68, { fontSize: 13, color: C.muted });
  text(s, 'Индивидуальное\nпортфолио студента', 0.98, 2.84, 7.4, 1.5, { fontSize: 36, bold: true, lineSpacingMultiple: 1.02, charSpacing: -0.5 });
  rect(s, 0.98, 4.5, 7.36, 0.01, C.lineSoft);
  const rows = [
    ['Выполнил', 'Савельев Александр Михайлович'],
    ['Специальность', '15.02.16 Технология машиностроения · группа ТМ-263/К'],
    ['Руководитель проекта', 'И. К. Трегуб'],
  ];
  rows.forEach(([label, value], i) => {
    const y = 4.64 + i * 0.6;
    text(s, label, 0.98, y, 2.08, 0.46, { fontSize: 11, color: C.muted });
    text(s, value, 3.12, y, 5.22, 0.46, { fontSize: 13, bold: true });
    if (i < rows.length - 1) rect(s, 0.98, y + 0.56, 7.36, 0.008, C.lineSoft);
  });
  const portrait = shot('portrait-round.png');
  if (fs.existsSync(portrait)) {
    s.addImage({ path: portrait, x: 9.04, y: 2.34, w: 3.56, h: 3.56, altText: 'Фотография Александра Савельева' });
  } else {
    rect(s, 9.04, 2.34, 3.56, 3.56, C.accentBg, C.line);
    text(s, 'Фотография', 9.3, 3.8, 3.04, 0.6, { align: 'center', color: C.muted });
  }
  text(s, 'Личное портфолио', 9.04, 6.06, 3.56, 0.32, { align: 'center', fontSize: 12, bold: true, color: C.accent, charSpacing: 1.2 });
  notes(s, 'Добрый день, уважаемые члены комиссии! Представляю вашему вниманию индивидуальный проект — электронное портфолио студента. Выполнил: Савельев Александр Михайлович, группа ТМ-263/К, специальность «Технология машиностроения». Руководитель проекта — И. К. Трегуб.');
}

// 2. Цель и задачи
{
  const s = base(2);
  kicker(s, 'ЦЕЛЬ И ЗАДАЧИ');
  text(s, 'Постановка задач и целей проекта', 0.72, 1.12, 11.89, 0.66, { fontSize: 31, bold: true, charSpacing: -0.4 });
  rect(s, 0.72, 2.1, 4.62, 3.72, C.accentBg, C.line, 0.06);
  text(s, 'ЦЕЛЬ', 0.99, 2.36, 4.1, 0.26, { fontSize: 10.5, bold: true, color: C.accent, charSpacing: 1.8 });
  text(s, 'Создание\nпортфолио', 0.99, 2.82, 4.1, 1.62, { fontSize: 36, bold: true, color: C.accent, lineSpacingMultiple: 0.95, charSpacing: -0.5 });
  text(s, 'Электронное портфолио карьерного продвижения в формате сайта.', 0.99, 4.72, 4.08, 0.76, { fontSize: 13, color: C.muted });
  rect(s, 5.55, 2.1, 7.06, 3.72, C.accentBg, C.line, 0.06);
  text(s, 'ЗАДАЧИ', 5.82, 2.36, 6.5, 0.26, { fontSize: 10.5, bold: true, color: C.accent, charSpacing: 1.8 });
  const tasks = ['Знакомство с конструктором сайтов', 'Сбор и анализ информации о себе, о своей специальности', 'Наполнение страниц сайта'];
  tasks.forEach((t, i) => {
    const y = 2.82 + i * 0.86;
    s.addShape(pptx.ShapeType.ellipse, { x: 5.82, y: y + 0.02, w: 0.42, h: 0.42, fill: { color: C.accent }, line: { color: C.accent, width: 0 } });
    text(s, String(i + 1), 5.82, y + 0.02, 0.42, 0.42, { fontSize: 13, bold: true, color: C.white, align: 'center' });
    text(s, t, 6.36, y, 5.98, 0.46, { fontSize: 14.5 });
    if (i < tasks.length - 1) rect(s, 5.82, y + 0.6, 6.5, 0.008, C.line);
  });
  rect(s, 0.72, 6.08, 11.89, 0.6, C.panel, C.line, 0.04);
  rect(s, 0.72, 6.08, 0.06, 0.6, C.accent);
  text(s, 'После выполнения ряда задач у меня получилось создать и наполнить содержимым своё портфолио.', 0.98, 6.2, 11.4, 0.36, { fontSize: 14.5 });
  notes(s, 'Цель проекта — создание портфолио. Для этого я поставил три задачи: познакомиться с конструктором сайтов, собрать и проанализировать информацию о себе и своей специальности, а затем наполнить страницы сайта. После выполнения ряда задач у меня получилось создать и наполнить содержимым своё портфолио.');
}

// 3–7. Страницы сайта
const shots = [
  {
    n: 3, file: 'index.jpg', label: 'ГЛАВНАЯ', alt: 'Главная страница сайта-портфолио',
    heading: 'Главная',
    body: 'Вот так выглядит титульная страница моего проекта. На ней — имя, специальность, колледж и период обучения. А теперь давайте поговорим об остальных страницах.',
    note: 'Вот так выглядит титульная страница моего проекта: имя, специальность «Технология машиностроения», колледж и период обучения. Отсюда можно перейти к остальным разделам. А теперь давайте поговорим об остальных страницах.',
  },
  {
    n: 4, file: 'resume.jpg', label: 'РЕЗЮМЕ', alt: 'Страница «Резюме»',
    heading: 'Резюме',
    body: 'На странице «Резюме» указано всё самое важное для работодателя: контакты, сведения об образовании и профессиональная подготовка, а также личные качества.',
    note: 'На странице «Резюме» я указал всё самое важное для работодателя: контакты, образование, профессиональную подготовку и то, какими качествами и профессиональными навыками я обладаю. Резюме можно скачать в формате PDF.',
  },
  {
    n: 5, file: 'education.jpg', label: 'ОБУЧЕНИЕ', alt: 'Страница «Обучение»',
    heading: 'Обучение',
    body: 'Я обучаюсь по программе «Профессионалитет» 3 года 6 месяцев по специальности 15.02.16 «Технология машиностроения». После окончания колледжа получу квалификацию техника-технолога.',
    facts: [['Специальность', '15.02.16 Технология машиностроения'], ['Срок обучения', '3 года 6 месяцев'], ['Квалификация', 'Техник-технолог']],
    note: 'Поговорим о моём обучении. Я обучаюсь по программе «Профессионалитет» 3 года 6 месяцев по специальности 15.02.16 «Технология машиностроения». Мне предстоит многому научиться, чтобы по окончании колледжа получить квалификацию техника-технолога.',
  },
  {
    n: 6, file: 'career.jpg', label: 'КАРЬЕРА', alt: 'Страница «Карьера»',
    heading: 'Карьера',
    body: 'Для построения своей карьеры я указал свои основные характеристики, ФГОС по специальности, предстоящие на 2 курсе МДК, проекты и практики.',
    note: 'Для построения своей карьеры я указал свои основные характеристики, ФГОС по специальности, предстоящие на втором курсе МДК, проекты и практики.',
  },
  {
    n: 7, file: 'achievements.jpg', label: 'ДОСТИЖЕНИЯ', alt: 'Страница «Достижения»',
    heading: 'Достижения',
    body: 'Также я являюсь волонтёром.',
    note: 'Также я являюсь волонтёром. На этом слайде показан раздел «Достижения» на сайте.',
  },
];

for (const item of shots) {
  const s = base(item.n);
  rect(s, 0.72, 1.5, 7.34, 5.16, C.panel, C.line, 0.05);
  rect(s, 0.72, 1.5, 7.34, 0.035, C.accent);
  const file = shot(item.file);
  if (fs.existsSync(file)) {
    const iw = 6.94;
    const ih = iw * 800 / 1280;
    s.addImage({ path: file, x: 0.916, y: 1.83, w: iw, h: ih, altText: item.alt });
    rect(s, 0.916, 1.83, iw, ih, null, C.line);
  }
  rect(s, 8.44, 1.5, 4.17, 5.16, C.accentBg, C.line, 0.05);
  text(s, item.label, 8.74, 1.82, 3.6, 0.28, { fontSize: 10.5, bold: true, color: C.accent, charSpacing: 1.8 });
  text(s, item.heading, 8.74, 2.18, 3.6, 0.62, { fontSize: 30, bold: true, charSpacing: -0.4 });
  rect(s, 8.74, 2.94, 1.1, 0.05, C.accent);
  text(s, item.body, 8.74, 3.14, 3.6, item.facts ? 1.84 : 2.4, { fontSize: 14, color: C.muted, valign: 'top', lineSpacingMultiple: 1.12 });
  if (item.facts) {
    item.facts.forEach(([k, v], i) => {
      const y = 5.08 + i * 0.47;
      rect(s, 8.74, y, 3.58, 0.008, C.line);
      text(s, k, 8.74, y + 0.08, 1.32, 0.34, { fontSize: 10.5, color: C.muted });
      text(s, v, 10.06, y + 0.07, 2.26, 0.36, { fontSize: 10.8, bold: true });
    });
  }
  notes(s, item.note);
}

// 8. Завершение
{
  const s = pptx.addSlide();
  s.background = { color: C.accent };
  if (fs.existsSync(factory)) {
    s.addImage({ path: factory, x: 0, y: 0, w: W, h: H, altText: 'Фон: автоматизированное производство' });
    rect(s, 0, 0, W, H, { color: C.accent, transparency: 6 });
  }
  text(s, 'Александр Савельев', 0.72, 0.4, 4, 0.32, { fontSize: 12, bold: true, color: C.white });
  text(s, 'ЗАВЕРШЕНИЕ', 5.2, 0.4, 3.1, 0.32, { fontSize: 10, bold: true, align: 'center', color: C.light, charSpacing: 1.6 });
  text(s, '08 / 08', 11.2, 0.4, 1.41, 0.32, { fontSize: 9.5, bold: true, align: 'right', color: C.light, charSpacing: 0.8 });
  rect(s, 0.72, 0.74, 11.89, 0.008, '6E8FAF');
  rect(s, 6.517, 2.28, 0.3, 0.05, C.light);
  text(s, 'На этом у меня всё.', 0.72, 2.58, 11.89, 0.5, { fontSize: 22, align: 'center', color: C.light });
  text(s, 'Спасибо за внимание!', 0.72, 3.12, 11.89, 1.12, { fontSize: 52, bold: true, align: 'center', color: C.white, charSpacing: -0.6 });
  text(s, 'Я готов ответить на ваши вопросы.', 0.72, 4.4, 11.89, 0.5, { fontSize: 18, align: 'center', color: C.light });
  rect(s, 0.72, H - 0.74, 11.89, 0.008, '6E8FAF');
  text(s, '© 2026 Александр Савельев  ·  Индивидуальное портфолио студента', 0.72, H - 0.64, 8.5, 0.3, { fontSize: 9.5, color: C.light });
  notes(s, 'На этом у меня всё. Спасибо за внимание! Я готов ответить на ваши вопросы.');
}

pptx.writeFile({ fileName: path.join(__dirname, 'defense-presentation.pptx') }).catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
