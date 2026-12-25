const fs = require('node:fs');
const path = require('node:path');
const d = require('./profile.json');
const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const write = (file, text) => fs.writeFileSync(path.join(__dirname, file), text);
const college = 'ГБПОУ «Южно-Уральский государственный технический колледж»';
const spec = '15.02.16 Технология машиностроения';
const collegeSite = 'https://sustec.ru/';
const plan = collegeSite + 'wp-content/uploads/2024/07/uchebnyj-plan-15.02.16-2024-fp.pdf';
const program = collegeSite + '15-02-16-tehnologija-mashinostroenija/';
const pages = [
  ['index.html','Главная','Знакомство и информация о студенте'],
  ['resume.html','Резюме','Образование, навыки и файл для скачивания'],
  ['education.html','Обучение','Программа подготовки и учебный план'],
  ['career.html','Карьера','Компетенции, практика и карьерная лестница'],
  ['achievements.html','Достижения','Конкурсы, олимпиады и подтверждающие документы'],
  ['gallery.html','Галерея работ','Индивидуальный проект по экологии'],
  ['reviews.html','Отзывы и рекомендации','Рекомендация классного руководителя'],
];
const btn = (url, text, main = false, attr = '') => `<a class="button${main?' primary':''}" href="${esc(url)}" ${attr}>${esc(text)}</a>`;
const eyebrow = t => `<p class="eyebrow">${esc(t)}</p>`;
const list = (arr, ordered = false) => { const tag = ordered?'ol':'ul'; return `<${tag}${ordered?' class="steps"':''}>${arr.map(x=>`<li>${esc(x)}</li>`).join('')}</${tag}>`; };
const panel = (title, content) => `<section class="panel"><h2>${esc(title)}</h2>${content}</section>`;
const p = t => `<p>${esc(t)}</p>`;
const links = (entries) => entries.filter(x=>x[1]).map(([label,url])=>btn(url,label)).join('');
const pretty = n => String(n).padStart(2,'0');
const intro = (i, desc) => `<header class="heading">${eyebrow(`Практика ${i+5}`)}<h1>${pages[i][1]}</h1><p class="lead">${esc(desc)}</p></header>`;
const activities = ['Разработка технологических процессов изготовления;', 'Разработка и внедрение управляющих программ изготовления деталей машин в машиностроительном производстве;', 'Разработка и реализация технологических процессов в механосборочном производстве;', 'Организация контроля, наладки и технологического обслуживания оборудования машиностроительного производства;', 'Организация работ по реализации технологических процессов в машиностроительном производстве;'];
const industries = ['Ракетно-космическая промышленность','Автомобилестроение','Авиастроение','Сквозные виды деятельности в промышленности'];
const educationIndustries = ['25 — Ракетно-космическая промышленность', '31 — Автомобилестроение', '32 — Авиастроение', '40 — Сквозные виды деятельности в промышленности'];
const cover = `<div class="profile-card" aria-hidden="true"><span class="profile-caption">Личное портфолио</span><span class="monogram">АС</span><span class="profile-signature">Учёба · Проекты · Достижения</span></div>`;
const gmailCompose = d.email && 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(d.email);
const contacts = [['ВКонтакте',d.vk],['Telegram',d.telegram],['Электронная почта',gmailCompose]]
  .filter(([,url])=>url).map(([label,url])=>btn(url,label,false,'target="_blank" rel="noopener noreferrer"')).join('');
const tiles = pages.slice(1).map(([url,title,desc],i)=>`<a class="tile" href="${url}"><span class="number">${pretty(i+1)} <span aria-hidden="true">↗</span></span><h3>${title}</h3>${p(desc)}</a>`).join('');
const home = `<section class="hero"><div><h1>Александр Савельев</h1><p class="full-name">Александр Михайлович Савельев</p><p class="lead">Я учусь в ЮУрГТК. На сайте представлены сведения о моём образовании, учебных проектах и профессиональных планах.</p><div class="actions">${btn('resume.html','Открыть резюме →',true)}${btn('gallery.html','Посмотреть проекты')}</div></div>${d.photo?`<div class="profile-card has-portrait"><img class="portrait" src="${esc(d.photo)}" alt="Александр Савельев"></div>`:cover}</section><dl class="meta"><div><dt>Специальность</dt><dd>${spec}</dd></div><div><dt>Место обучения</dt><dd>Челябинск · ЮУрГТК · ТМ-263/К</dd></div><div><dt>Период обучения</dt><dd>${esc(d.period)}</dd></div></dl><section class="stack"><h2>Разделы портфолио</h2><div class="grid">${tiles}</div></section><section class="panel" style="margin-top:22px"><h2>Личные контакты</h2>${contacts?`<div class="actions">${contacts}</div>`:p('Пока не добавлены.')}</section>`;
const resumeRole = 'Стажёр-технолог в машиностроении';
const resumeName = 'Александр Михайлович Савельев';
const resumeSummary = 'Учусь в ЮУрГТК по специальности «Технология машиностроения». Меня интересует, как чертёж детали превращается в готовое изделие: от выбора материала и последовательности операций до проверки размеров.';
const resumeGoal = 'На стажировке хочу познакомиться с работой технолога на производстве, научиться оформлять технологическую документацию и углубить знания о станках с ЧПУ.';
const resumeEducation = `${spec} · группа ТМ-263/К · ${d.period}`;
const resumeQualification = 'Планируемая квалификация — техник-технолог.';
const resumeTraining = ['Инженерная графика: чтение чертежей, обозначения размеров и допусков.', 'Материаловедение: свойства конструкционных материалов и их влияние на обработку деталей.', 'Метрология: основы измерения и контроля размеров деталей.', 'Технология машиностроения: последовательность операций обработки и основы программирования станков с ЧПУ.'];
const resumeQualities = ['Внимательно отношусь к требованиям задания и проверяю результат перед сдачей.', 'При освоении новой темы стараюсь разобраться, как применить её на практике.'];
const resume = `<header class="heading">${eyebrow('Резюме')}<h1>${resumeRole}</h1><p class="lead">${resumeName} · Челябинск</p><div class="actions">${btn('assets/resume.pdf','Скачать резюме в PDF',true,'download="resume-savelev.pdf"')}</div></header><div class="resume-layout">${panel('Контакты',`${d.phone ? p(d.phone) : ''}<div class="actions">${contacts}</div>`)}${panel('О себе',p(resumeSummary)+p(resumeGoal))}${panel('Образование',p(`${college}, машиностроительное отделение.`)+p(resumeEducation)+p(resumeQualification))}${panel('Профессиональная подготовка',list(resumeTraining))}${panel('Личные качества',list(resumeQualities))}</div>`;
const education = intro(2,'Образовательная программа подготовки специалистов среднего звена · «Профессионалитет».')+`<div class="stack">${panel(`${spec} · «Профессионалитет» 2024`,`${p(`${college}, машиностроительное отделение.`)}${p('Квалификация: Техник-технолог')}${p(`Срок обучения: ${d.duration} · ${d.period}.`)}`)}<div class="grid two">${panel('Области профессиональной деятельности',p('По ФГОС специальности 15.02.16 «Технология машиностроения»:')+list(educationIndustries))}${panel('Виды деятельности',p('Для квалификации «Техник-технолог»:')+list(activities))}</div>${panel('Документы программы',`<div class="actions">${btn(d.fgos,'ФГОС 15.02.16',true)}${btn(program,'ОПОП и материалы программы')}${btn(plan,'Учебный план набора 2024 · PDF')}</div>`)}</div>`;
const career = intro(3,'Как содержание программы связано с будущей работой на производстве.')+`<div class="stack">${panel('Карьерный потенциал',p(`Среднее профессиональное образование: ${college}, ${spec}. Квалификация: техник-технолог. Срок обучения: ${d.duration} (${d.period}).`)+p('Области деятельности: '+industries.join(', ').toLowerCase()+'.')+list(activities))}<section><h2>Профессиональные компетенции и практический опыт</h2><p class="subtle">Дисциплины и практики по программе, а не отчёт о лично пройденной практике.</p><div class="grid" style="margin-top:14px">${d.courses.map((items,i)=>`<section class="panel"><h3>${i+2} курс</h3>${list(items)}</section>`).join('')}</div><div class="actions">${btn(plan,'Свериться с учебным планом')}</div></section>${panel('Карьерная лестница',p('Возможный маршрут. Переход между этапами зависит от опыта и требований работодателя.')+list(['Студент · учебная и производственная практика','Оператор станков с программным управлением','Наладчик станков с ЧПУ или техник-технолог','Технолог участка','Ведущий технолог или руководитель участка'],true))}</div>`;
const categories = ['Конкурсы','Олимпиады','Конференции и выставки','Общественная деятельность','Творчество и спорт','Разное'];
const achievements = `<header class="heading"><h1>Достижения</h1><p class="lead">В процессе разработки</p></header>`;
const gallery = `<header class="heading"><h1>Галерея работ</h1><p class="lead">В процессе разработки</p></header>`;
const reviews = intro(6,'Рекомендация классного руководителя.')+panel('Рекомендация классного руководителя',d.recommendation?p(d.recommendation):`${p('Александр ответственно относится к учебным заданиям, старается развивать профессиональные навыки и принимать участие в учебных проектах.')}${p('Проявляет внимательность, работоспособность и интерес к новым знаниям. В работе стремится соблюдать сроки и доводить начатые задания до результата.')}`);
const contents = [home,resume,education,career,achievements,gallery,reviews];
pages.forEach(([file,title],i)=>write(file,`<!doctype html>\n<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title><link rel="stylesheet" href="style.css"></head><body${i===0?' class="home-classic"':''}><header class="top"><div class="wrap bar"><a class="brand" href="index.html">Александр Савельев</a><nav aria-label="Разделы портфолио">${pages.map(([url,label],j)=>`<a href="${url}"${i===j?' aria-current="page"':''}>${label}</a>`).join('')}</nav></div></header><main class="wrap">${contents[i]}</main><footer><div class="wrap foot"><div>© 2026 Александр Савельев<br><a href="${collegeSite}">${college}</a></div><div>Сайт создан с помощью HTML и CSS</div></div></footer></body></html>\n`));
const previews = [
  ['classic', 'Классический'],
  ['editorial', 'Минималистичный'],
  ['dashboard', 'Разделы на первом плане'],
  ['dossier', 'Досье'],
  ['timeline', 'Маршрут'],
  ['magazine', 'Журнал'],
];
const internetBackgrounds = [
  ['Роботизированная линия', 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1600&q=80'],
  ['Промышленный робот', 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=1600&q=80'],
  ['Автоматизированный цех', 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=80'],
  ['Станок с ЧПУ', 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1600&q=80'],
  ['Робототехнический комплекс', 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1600&q=80'],
  ['Цифровое производство', 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80'],
  ['Инженерная автоматизация', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80'],
  ['Промышленная электроника', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80'],
  ['Система управления', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80'],
  ['Умное оборудование', 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1600&q=80'],
  ['Автоматизация процессов', 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=80'],
  ['Роботизированное будущее', 'https://images.unsplash.com/photo-1487357298028-b07e960d15a9?auto=format&fit=crop&w=1600&q=80'],
  ['Машинное зрение', 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80'],
  ['Промышленный интернет вещей', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80'],
  ['Интеллектуальное производство', 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1600&q=80'],
];
const previewEntries = pages.slice(1);
const portrait = d.photo ? `<img class="variant-portrait" src="${esc(d.photo)}" alt="Александр Савельев">` : '';
const variantContacts = contacts ? panel('Личные контакты',`<div class="actions">${contacts}</div>`) : '';
const variantFacts = `<dl><div><dt>Колледж</dt><dd>${college}</dd></div><div><dt>Место и группа</dt><dd>Челябинск · ТМ-163/к</dd></div><div><dt>Специальность</dt><dd>${spec}</dd></div><div><dt>Период обучения</dt><dd>${esc(d.period)}</dd></div></dl>`;
const variants = {
  dossier: `<div class="dossier-layout"><aside class="dossier-profile">${portrait}${eyebrow('Студент ЮУрГТК')}<h1>Александр Савельев</h1>${p('Александр Михайлович Савельев')}${variantFacts}${btn('resume.html','Открыть резюме',true)}${contacts ? `<div class="actions">${contacts}</div>` : ''}</aside><section class="dossier-content"><header><h2>Профессиональное портфолио</h2><p class="lead">Образование, учебные проекты и планы профессионального развития.</p></header><ul class="dossier-index">${previewEntries.map(([url,title,desc],i)=>`<li><a href="${url}"><span class="number" aria-hidden="true">${pretty(i+1)}</span><div><h3>${title}</h3>${p(desc)}</div><span class="dossier-arrow" aria-hidden="true">→</span></a></li>`).join('')}</ul></section></div>`,
  timeline: `<header class="route-intro">${portrait}<div>${eyebrow('Образование и развитие')}<h1>Александр Савельев</h1>${p('Александр Михайлович Савельев · ЮУрГТК, Челябинск')}<p class="lead">Мой путь от учёбы в колледже к будущей профессии.</p></div></header><ol class="route-list">${[['Образование',`Программа обучения и учебный план: ${spec}. ${esc(d.period)}.`,[2]],['Практика и проекты','Профессиональные компетенции, карьерные цели и материалы учебного проекта.',[3,5]],['Результаты и обратная связь','Достижения и рекомендации руководителей.',[4,6]],['Профессиональный профиль','Сведения об образовании и навыках в одном документе.',[1]]].map(([title,desc,indices])=>`<li><section><h2>${title}</h2><p>${desc}</p><div class="actions">${indices.map(i=>btn(pages[i][0],pages[i][1])).join('')}</div></section></li>`).join('')}</ol>${variantContacts}`,
  magazine: `<header class="journal-intro"><div>${eyebrow('Студенческое портфолио')}<h1>Александр Савельев</h1>${p('Александр Михайлович Савельев · ЮУрГТК, Челябинск')}<p class="lead">Учебные работы, достижения и профессиональные планы.</p></div>${portrait}</header><div class="journal-grid"><article class="journal-feature">${eyebrow('Галерея работ')}<h2>${esc(d.projectTitle || 'Проект по экологии')}</h2>${p(d.projectTitle ? 'Индивидуальный учебный проект.' : 'Раздел для темы, текста и презентации индивидуального проекта.')}${btn('gallery.html','Перейти к проекту →',true)}</article><aside class="journal-facts"><h2>Об авторе</h2>${variantFacts}</aside></div><section class="journal-index"><h2>Другие разделы</h2><ul>${previewEntries.filter(([url])=>url!=='gallery.html').map(([url,title,desc])=>`<li><a href="${url}"><strong>${title}</strong><span>${desc}</span><span class="journal-arrow" aria-hidden="true">↗</span></a></li>`).join('')}</ul></section>${variantContacts}`,
};
const mainFile = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const backgroundGallery = `<header class="heading"><h1>15 вариантов фона</h1><p class="lead">Варианты с темой автоматизации: роботизированные линии, ЧПУ, промышленная электроника и цифровое производство.</p></header><div class="internet-background-grid">${internetBackgrounds.map(([name,url],i)=>`<article class="internet-background-card"><div class="internet-background-image" style="background-image:url('${url}')"><span>${pretty(i+1)}</span></div><h2>${esc(name)}</h2><a class="button" href="background-${i+1}.html">Применить вариант</a></article>`).join('')}</div>`;
write('backgrounds.html', `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>15 вариантов фона</title><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="internet-backgrounds.css"></head><body><header class="top"><div class="wrap bar"><a class="brand" href="index.html">Александр Савельев</a></div></header><main class="wrap">${backgroundGallery}</main></body></html>`);
internetBackgrounds.forEach(([name,url],i)=>write(`background-${i+1}.html`, `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(name)}</title><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="internet-backgrounds.css"></head><body class="internet-background-page" style="--internet-bg:url('${url}')"><main class="wrap"><div class="internet-background-preview"><div class="internet-background-overlay"><p class="eyebrow">Вариант ${pretty(i+1)}</p><h1>Александр Савельев</h1><p>Образование · Проекты · Профессиональное развитие</p><div class="actions"><a class="button primary" href="index.html">Вернуться на главную</a><a class="button" href="backgrounds.html">Все варианты</a></div></div></div></main></body></html>`));
previews.forEach(([key, label], i) => {
  const switcher = `<aside class="preview-bar" aria-label="Сравнение вариантов"><div class="wrap preview-controls"><strong>Варианты главной</strong><nav aria-label="Варианты главной страницы">${previews.map(([slug, name], j) => `<a href="preview-${slug}.html"${i===j?' aria-current="page"':''}>${j+1}. ${name}</a>`).join('')}</nav><a class="preview-back" href="index.html">Текущая главная ↗</a></div></aside>`;
  const layout = key === 'dashboard'
    ? mainFile.replace(/(<dl class="meta">.*?<\/dl>)(<section class="stack">.*?<\/section>)/, '$2$1')
    : Object.hasOwn(variants,key) ? mainFile.replace(/(<main class="wrap">).*?(<\/main>)/, (_,open,close)=>open+variants[key]+close) : mainFile;
  write(`preview-${key}.html`, layout
    .replace('<title>Главная</title>', `<title>${esc(label)} — вариант главной</title>`)
    .replace('</head><body class="home-classic">', `<link rel="stylesheet" href="previews.css"></head><body class="preview-${key}">${switcher}`)
    .replace('<a href="index.html" aria-current="page">Главная</a>', `<a href="preview-${key}.html" aria-current="page">Главная</a>`));
});

const lines = [
  ['РЕЗЮМЕ',20,true],[resumeRole,34,true],[resumeName,22,false],['Челябинск',20,false],
  ['Контакты',24,true],[[d.phone,d.telegram,d.vk].filter(Boolean).join(' · '),20,false],
  ['О себе',24,true],[resumeSummary,20,false],[resumeGoal,20,false],
  ['Образование',24,true],[college,20,false],[resumeEducation,20,false],[resumeQualification,20,false],
  ['Профессиональная подготовка',24,true],...resumeTraining.map(item=>['• '+item,20,false]),
  ['Личные качества',24,true],[resumeQualities.join(' · '),20,false]
];
const assetDir = path.join(__dirname,'assets');
fs.mkdirSync(assetDir,{recursive:true});
write('assets/resume-source.html', `<!doctype html><html lang="ru"><meta charset="utf-8"><title>Резюме — Александр Савельев</title><style>@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;background:#fff;color:#192839;font-family:Arial,sans-serif}.sheet{width:100%;min-height:1123px;padding:40px 48px;border-top:8px solid #244c72}p{line-height:1.3;margin:5px 0}strong{color:#1c3449}strong:not(.topline){display:block;margin-top:16px}@media print{.sheet{min-height:0;padding:28px 44px}p{line-height:1.2;margin:3px 0}strong:not(.topline){margin-top:10px}}img{width:120px;height:145px;float:right;object-fit:cover;border-radius:6px;margin:0 0 12px 20px}</style><article class="sheet">${d.photo?`<img src="../${esc(d.photo)}" alt="Александр Савельев">`:''}${lines.map(([text,size,bold],i)=>`<p style="font-size:${size}px">${bold?`<strong${i<4?' class="topline"':''}>${esc(text)}</strong>`:esc(text)}</p>`).join('')}</article></html>`);
