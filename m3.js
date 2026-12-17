LECTURES.push(
{n:9,m:3,t:'Анатомия веб-страницы: HTML5',min:35,
tldr:'HTML — это язык разметки. Он говорит браузеру, что есть что: вот заголовок, вот картинка, вот кнопка. Как это выглядит, решает CSS.',
body:`
<h2>Первая страница за минуту</h2>
<ol><li>Откройте редактор кода (подойдёт и Блокнот, удобнее VS Code).</li><li>Вставьте код ниже и сохраните как <code>index.html</code> в кодировке UTF-8.</li><li>Откройте файл в браузере. Поправили — нажмите <code>Ctrl+S</code>, потом <code>F5</code>.</li></ol>
${c(`<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Мой первый сайт</title>
</head>
<body>
  <h1>Привет всем!</h1>
  <p>А это мой первый сайт.</p>
</body>
</html>`)}
<p><code>head</code> — служебная информация, <code>body</code> — то, что видно. Тег обычно открывается <code>&lt;p&gt;</code> и закрывается <code>&lt;/p&gt;</code>. Внутри открывающего пишут атрибуты.</p>
<h2>Текст</h2>
<ul><li>Заголовки <code>h1</code>–<code>h6</code> по важности. <code>h1</code> на странице обычно один.</li><li><code>p</code> — абзац, <code>br</code> — перенос строки.</li><li><code>strong</code> — важное, <code>em</code> — акцент.</li><li>Списки: <code>ul</code> с точками, <code>ol</code> с номерами, пункты в <code>li</code>.</li><li>Спецсимволы: <code>&amp;lt;</code> это &lt;, <code>&amp;gt;</code> это &gt;, <code>&amp;nbsp;</code> — неразрывный пробел.</li></ul>
<h2>Семантические теги и SEO</h2>
<p>Они называют роль блока. Поисковикам и экранным дикторам так понятнее, что на странице главное.</p>
${c(`<header>Логотип и <nav>меню</nav></header>
<main>
  <article>
    <h1>Летняя коллекция</h1>
    <section><h2>Кроссовки</h2></section>
  </article>
</main>
<footer>Контакты</footer>`)}
<h2>Ссылки и картинки</h2>
${c(`<a href="catalog.html">В каталог</a>
<a href="#order">К форме на этой странице</a>
<a href="https://example.com" target="_blank" rel="noopener">Другой сайт</a>

<img src="img/shoes.webp" alt="Белые кроссовки" width="600" height="400">
<a href="index.html"><img src="logo.svg" alt="На главную"></a>`)}
<p><code>../</code> в пути означает «на папку выше».</p>
<h2>Таблицы</h2>
<p>Только для табличных данных: тарифы, расписание. Строка <code>tr</code>, ячейка <code>td</code>, заголовочная <code>th</code>. <code>colspan</code> объединяет ячейки по горизонтали, <code>rowspan</code> — по вертикали.</p>
<h2>Формы</h2>
<p>Через форму приходят заявки, то есть деньги рекламной кампании.</p>
${c(`<form action="/order" method="post">
  <label>Имя <input type="text" name="name" required></label>
  <label>Почта <input type="email" name="email" required></label>
  <label>Размер
    <select name="size"><option>40</option><option>41</option></select>
  </label>
  <label><input type="checkbox" name="agree" required> Согласен на обработку данных</label>
  <button>Заказать</button>
</form>`)}
<div class="note"><b>Как делали раньше.</b> Теги <code>&lt;font&gt;</code>, <code>&lt;center&gt;</code>, атрибуты <code>bgcolor</code>, фреймы <code>&lt;frameset&gt;</code> и раскладка страницы таблицами устарели. Встретите в старом коде — не копируйте. <code>&lt;iframe&gt;</code> жив: им встраивают карты и видео.</div>`,
task:'Создайте страницу «Виртуальная афиша»: header с меню, два section с картинками и списками, таблица расписания и форма записи. Проверьте, что у всех картинок есть alt.',
quiz:[['Где находится видимое содержимое страницы?','Внутри body','Внутри head','Внутри title','head хранит служебную информацию.'],['Какой тег лучше для меню?','nav','font','table','nav прямо говорит: здесь навигация.'],['Что делает атрибут alt?','Описывает картинку, если её не видно','Меняет размер картинки','Делает картинку ссылкой','Его читают дикторы и поисковики.']]},

{n:10,m:3,t:'Стилизация интерфейса: базовый CSS3',min:35,
tldr:'CSS отвечает за внешний вид. Формула одна: селектор { свойство: значение; }.',
body:`
<h2>Подключение</h2>
${c(`<link rel="stylesheet" href="style.css">`)}
<p>Отдельный файл лучше, чем атрибут <code>style</code>: один раз написал — работает на всех страницах.</p>
<h2>Селекторы</h2>
${c(`p         { }  /* все абзацы */
.card     { }  /* класс: можно много раз */
#header   { }  /* id: один на страницу */
nav a     { }  /* ссылки внутри nav */
a:hover   { }  /* псевдокласс: состояние */
.price::after { content: " ₽"; } /* псевдоэлемент */`)}
<h2>Каскад и специфичность</h2>
<p>Если правила спорят, побеждает более точный селектор: <b>id</b> сильнее <b>класса</b>, класс сильнее <b>тега</b>. При равенстве выигрывает то, что ниже в файле. <code>!important</code> — пожарный выход, а не дверь.</p>
<p>Ссылкам состояния пишут по порядку: <code>:link</code>, <code>:visited</code>, <code>:hover</code>, <code>:active</code>.</p>
<h2>Блочная модель (Box Model)</h2>
<p>Каждый элемент — коробка: содержимое, вокруг него <code>padding</code> (внутри рамки), сама <code>border</code>, снаружи <code>margin</code>.</p>
<div class="demo" data-demo="box"></div>
${c(`*    { box-sizing: border-box; } /* width включает padding и border */
.card { width: 300px; padding: 16px 24px; margin: 0 auto;
        border: 1px solid #ddd; border-radius: 16px; }`)}
<h2>Цвет, фон, шрифт</h2>
${c(`.hero {
  color: #fff;
  background: url("bg.webp") center / cover no-repeat, #141a33;
  font-family: "Golos Text", Arial, sans-serif;
  font-size: 1.25rem;
  text-shadow: 0 2px 12px rgba(0,0,0,.4);
}`)}
<h2>Блоки и позиционирование</h2>
<ul><li><b>Блочные</b> элементы занимают всю ширину, <b>строчные</b> стоят в строке.</li><li><code>display: none</code> убирает элемент совсем, <code>visibility: hidden</code> прячет, но место остаётся.</li><li><code>position</code>: <code>relative</code> сдвигает от своего места, <code>absolute</code> — от позиционированного родителя, <code>fixed</code> держит на экране, <code>sticky</code> прилипает при прокрутке.</li><li><code>z-index</code> решает, кто сверху.</li></ul>
<div class="note"><code>float</code> нужен, чтобы текст обтекал картинку. Колонки и меню им больше не строят.</div>`,
task:'Оформите страницу из лекции 9: переменные цветов, карточки с рамкой и скруглением, кнопка с hover, меню без маркеров списка.',
quiz:[['Что сильнее по специфичности?','Селектор id','Селектор тега','Селектор *','Порядок силы: id, класс, тег.'],['Чем padding отличается от margin?','padding внутри рамки, margin снаружи','Наоборот','Это одно и то же','Фон заливает padding, но не margin.'],['Что делает display: none?','Убирает элемент вместе с его местом','Делает полупрозрачным','Прячет, но место остаётся','Место сохраняет visibility: hidden.']]},

{n:11,m:3,t:'Современная вёрстка: Flexbox и CSS Grid',min:35,
tldr:'Flexbox раскладывает в одну линию, Grid строит строки и колонки сразу. Хаки с float больше не нужны.',
body:`
<h2>Flexbox и оси</h2>
<p>У flex-контейнера есть главная ось (по умолчанию горизонтальная) и поперечная. <code>justify-content</code> выравнивает по главной, <code>align-items</code> — по поперечной.</p>
<div class="demo" data-demo="flex"></div>
<h2>Навигационная панель</h2>
${c(`.nav { display: flex; justify-content: space-between;
       align-items: center; gap: 16px; }
.nav ul { display: flex; gap: 24px; list-style: none; }`)}
<h2>CSS Grid</h2>
${c(`.catalog {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}`)}
<p>Эта строчка сама считает, сколько карточек влезет в ряд. <code>1fr</code> — одна доля свободного места.</p>
<h2>Карточка товара</h2>
${c(`<article class="card">
  <img src="shoe.webp" alt="Кроссовки Run">
  <h3>Run 2</h3>
  <p>Лёгкие, для города</p>
  <button>В корзину</button>
</article>`)}
${c(`.card { display: flex; flex-direction: column; gap: 12px; }
.card img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.card button { margin-top: auto; } /* кнопки на одной линии */`)}
<div class="note"><b>Что выбрать?</b> Ряд кнопок, меню, шапка — Flexbox. Каталог, галерея, каркас страницы — Grid. Их спокойно вкладывают друг в друга.</div>`,
task:'Сверстайте навигацию и каталог из 6 карточек. Кнопки должны стоять на одной высоте даже при разной длине описаний.',
quiz:[['Что выравнивает justify-content?','Элементы вдоль главной оси','Элементы вдоль поперечной оси','Текст внутри картинки','Поперечной осью управляет align-items.'],['Что такое 1fr?','Доля свободного пространства сетки','Один пиксель','Один процент шрифта','fr от слова fraction.'],['Что удобнее для каталога из строк и колонок?','CSS Grid','float','Фреймы','Grid управляет двумя измерениями.']]},

{n:12,m:3,t:'Адаптивная вёрстка и медиа-запросы',min:30,
tldr:'Один сайт должен нормально выглядеть на iPhone, планшете и 4K-мониторе. Для этого он тянется, а в нужных точках перестраивается.',
body:`
<h2>Без этой строки ничего не заработает</h2>
${c(`<meta name="viewport" content="width=device-width, initial-scale=1">`)}
<h2>Резиновые единицы</h2>
<ul><li><code>%</code> — доля родителя.</li><li><code>rem</code> — от базового шрифта, уважает настройки пользователя.</li><li><code>vw</code>, <code>vh</code> — от размера окна.</li><li><code>clamp(мин, идеал, макс)</code> — плавный размер с ограничениями.</li></ul>
${c(`h1        { font-size: clamp(2rem, 6vw, 4.5rem); }
img       { max-width: 100%; height: auto; }
.wrapper  { width: min(100% - 32px, 1200px); margin-inline: auto; }`)}
<h2>Медиа-запросы и брейкпоинты</h2>
<p><b>Брейкпоинт</b> — ширина, на которой раскладка меняется. Подход Mobile First: базовые стили для телефона, дальше добавляем.</p>
${c(`.features { display: grid; gap: 16px; }          /* телефон: 1 колонка */
@media (min-width: 768px)  { .features { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1200px) { .features { grid-template-columns: repeat(4, 1fr); } }`)}
<h2>Потяни ширину экрана</h2>
<div class="demo" data-demo="resp"></div>
<div class="note">Ставьте брейкпоинт там, где ломается ваш макет, а не под конкретную модель телефона: моделей тысячи.</div>
<h2>Чек-лист</h2>
<ul><li>Нет горизонтальной прокрутки.</li><li>Кнопки удобно нажимать пальцем.</li><li>Ничего важного не спрятано только под hover: на телефоне его нет.</li><li>На большом мониторе строки не растянуты на метр.</li></ul>`,
task:'Сделайте рекламный лендинг адаптивным. Проверьте ширины 360, 768, 1440 и 2560 px через инструменты разработчика (F12).',
quiz:[['Что такое брейкпоинт?','Ширина, при которой меняется раскладка','Ошибка в коде','Перерыв на паре','Их задают в медиа-запросах.'],['Что делает clamp()?','Держит значение между минимумом и максимумом','Обрезает картинку','Удаляет отступы','Удобно для плавных размеров шрифта.'],['Как пишут стили при Mobile First?','База для телефона, расширения через min-width','Сначала 4K, телефон не проверяют','Отдельный сайт на каждую модель','Так код проще и легче.']]},

{n:13,m:3,t:'Интерактивность: JavaScript и анимации',min:45,
tldr:'HTML — скелет, CSS — внешность, JavaScript — поведение: реагирует на клики и меняет страницу.',
body:`
<h2>Переменные и типы</h2>
${c(`const brand = "Run";   // не переприсваивается
let count = 0;         // можно менять
count++;               // стало 1
const sizes = [40, 41, 42];              // массив
const user = { name: "Аня", age: 20 };   // объект`)}
<p>Объект копируется по ссылке: <code>const b = user</code> — это второй ключ от того же сейфа, а не копия. Копия: <code>{ ...user }</code>.</p>
<h2>Условия и циклы</h2>
${c(`if (count > 3) {
  console.log("Скидка!");
} else if (count > 0) {
  console.log("Добавьте ещё");
} else {
  console.log("Корзина пуста");
}

for (const size of sizes) console.log(size);

let i = 0;
while (i < 3) i++;`)}
<p>В условии ложными считаются <code>0</code>, <code>""</code>, <code>null</code>, <code>undefined</code>, <code>NaN</code> и <code>false</code>. <code>break</code> выходит из цикла, <code>continue</code> перескакивает шаг.</p>
<h2>События</h2>
${c(`<button id="buy">В корзину</button>
<span id="total">0</span>
<script>
  const total = document.querySelector("#total");
  let n = 0;
  document.querySelector("#buy").addEventListener("click", () => {
    total.textContent = ++n;
  });
</script>`)}
<div class="demo" data-demo="js"></div>
<p>Простые эффекты при наведении делайте в CSS через <code>:hover</code> и <code>transition</code>.</p>
<h2>Формы</h2>
${c(`form.addEventListener("submit", (e) => {
  e.preventDefault();                 // не перезагружать страницу
  const email = form.elements.email.value;
  if (!email.includes("@")) return alert("Проверьте почту");
  // здесь отправка на сервер
});`)}
<div class="note">Проверка в браузере — для удобства. Настоящую проверку делает сервер: браузерную легко обойти. В старых учебниках встречаются <code>var</code> и <code>prompt()</code>: сейчас берут <code>let</code>, <code>const</code> и поля на странице.</div>
<h2>Готовые библиотеки</h2>
<ul><li><b>Swiper.js</b> — слайдеры и карусели.</li><li><b>GSAP</b> — сложные анимации и эффекты при прокрутке, с 2025 года бесплатен.</li><li>Модальное окно делается встроенным тегом <code>&lt;dialog&gt;</code>, раскрывающийся блок — <code>&lt;details&gt;</code>.</li></ul>
<h2>Как выложить сайт в интернет</h2>
<p>Нужны <b>домен</b> (адрес) и <b>хостинг</b> (место для файлов). Файлы загружают через панель хостинга, FTP-клиент вроде FileZilla или из Git-репозитория. Главный файл называют <code>index.html</code>.</p>`,
task:'Добавьте на лендинг счётчик корзины, табы с тремя тарифами, модальное окно заявки и проверку формы. Опубликуйте на бесплатном хостинге.',
quiz:[['Чем let отличается от const?','let можно переприсвоить, const нельзя','const работает только с числами','Ничем','По умолчанию берите const.'],['Что делает addEventListener?','Запускает функцию при событии','Добавляет стиль','Создаёт хостинг','Например, при click или submit.'],['Где обязательно проверять данные формы?','На сервере','Только в CSS','Нигде','Проверку в браузере можно обойти.']]}
);
