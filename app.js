const courses = [
  ["Основы финансовых рынков","Что такое рынки, активы и участники."],
  ["Введение в Forex","Базовая терминология и устройство валютного рынка."],
  ["Японские свечи","Как читать ценовые графики и свечные модели."],
  ["Основы технического анализа","Тренды, диапазоны и работа с графиками."],
  ["Поддержка и сопротивление","Понятия уровней и рыночной структуры."],
  ["Введение в Smart Money","Термины и концепции для аналитического изучения."],
  ["Структура рынка","BOS, CHoCH, FVG: определения и примеры."],
  ["Управление рисками","Риск, неопределённость и защита капитала."],
  ["План и дисциплина","Как вести учебный журнал и оценивать решения."],
  ["Итоговый модуль","Повторение, тестирование и учебный проект."]
];
const translations = {
  ru:{
    nav_program:"Программа",nav_about:"О платформе",nav_membership:"Подписка",login:"Войти",
    eyebrow:"ОБРАЗОВАТЕЛЬНАЯ ПЛАТФОРМА",hero_title:"Знания формируют<br><em>уверенные решения.</em>",
    hero_text:"Структурированная программа финансового образования: от базовых понятий рынков до управления рисками и аналитического мышления.",
    explore:"Изучить программу",learn_more:"Узнать о платформе",disclaimer_short:"Обучение и теория. Не инвестиционные рекомендации.",
    metric_levels:"учебных уровней",metric_languages:"языка обучения",metric_account:"единый аккаунт",metric_progress:"свой темп обучения",
    curriculum_label:"УЧЕБНАЯ ПРОГРАММА",curriculum_title:"Путь из 10 уровней",
    curriculum_text:"Последовательное обучение. Каждый следующий модуль открывается после завершения предыдущего.",
    membership_label:"ЧЛЕНСТВО",membership_title:"Одна подписка.<br><em>Вся программа.</em>",
    membership_text:"В будущем личный кабинет будет показывать статус подписки, прогресс обучения и доступные материалы. Сейчас это демонстрационный макет без приёма платежей.",
    plan_name:"Полный доступ",plan_desc:"10 уровней • уроки • тесты • прогресс",coming_soon:"СКОРО",notify_me:"Узнать о запуске",
    plan_note:"Тарифы и оплата будут добавлены после настройки безопасной платёжной системы.",
    ref_title:"Приглашайте друзей",ref_text:"В личном кабинете появится персональная ссылка и список приглашённых. Условия программы будут опубликованы прозрачно.",
    later:"ПОЗЖЕ",footer_note:"Образовательный проект. Материалы предназначены для изучения теории и не являются финансовыми советами."
  },
  uz:{
    nav_program:"Dastur",nav_about:"Platforma haqida",nav_membership:"Obuna",login:"Kirish",
    eyebrow:"TA’LIM PLATFORMASI",hero_title:"Bilimlar<br><em>ishonchli qarorlar sari.</em>",
    hero_text:"Moliyaviy ta’limning bosqichma-bosqich dasturi: bozor asoslaridan risklarni tushunish va tahliliy fikrlashgacha.",
    explore:"Dasturni ko‘rish",learn_more:"Platforma haqida",disclaimer_short:"Ta’lim va nazariya. Investitsion tavsiya emas.",
    metric_levels:"ta’lim bosqichi",metric_languages:"ta’lim tili",metric_account:"yagona akkaunt",metric_progress:"o‘z sur’atingizda",
    curriculum_label:"TA’LIM DASTURI",curriculum_title:"10 bosqichli yo‘l",
    curriculum_text:"Bosqichma-bosqich ta’lim. Keyingi modul avvalgi modul tugagach ochiladi.",
    membership_label:"A’ZOLIK",membership_title:"Bitta obuna.<br><em>To‘liq dastur.</em>",
    membership_text:"Kelajakda shaxsiy kabinet obuna holati, o‘qish jarayoni va materiallarni ko‘rsatadi. Hozir bu to‘lov qabul qilmaydigan namoyish maketidir.",
    plan_name:"To‘liq kirish",plan_desc:"10 bosqich • darslar • testlar • natija",coming_soon:"TEZ KUNDA",notify_me:"Ishga tushishi haqida",
    plan_note:"Tariflar va to‘lov xavfsiz to‘lov tizimi sozlangandan keyin qo‘shiladi.",
    ref_title:"Do‘stlaringizni taklif qiling",ref_text:"Shaxsiy kabinetda taklif havolasi va taklif qilinganlar ro‘yxati bo‘ladi. Dastur shartlari ochiq e’lon qilinadi.",
    later:"KEYINROQ",footer_note:"Ta’lim loyihasi. Materiallar nazariyani o‘rganish uchun mo‘ljallangan va moliyaviy maslahat hisoblanmaydi."
  }
};
let lang = "ru";
const grid = document.getElementById("courseGrid");
function renderCourses(){
  grid.innerHTML = "";
  courses.forEach((course,i)=>{
    const card = document.createElement("article");
    card.className = "course-card";
    card.innerHTML = `<span class="course-num">${String(i+1).padStart(2,"0")}</span><span class="course-lock">◇</span><h3>${course[0]}</h3><p>${course[1]}</p>`;
    grid.appendChild(card);
  });
}
function setLanguage(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  document.getElementById("langSwitch").innerHTML = (lang==="ru"?"RU":"UZ")+" <span>⌄</span>";
  renderCourses();
}
document.getElementById("langSwitch").addEventListener("click",()=>{lang=lang==="ru"?"uz":"ru";setLanguage();});
const toast = document.getElementById("toast");
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600);}
document.getElementById("membershipInfo").addEventListener("click",()=>showToast(lang==="ru"?"Подписка появится после запуска платформы.":"Obuna platforma ishga tushgach qo‘shiladi."));
renderCourses();
