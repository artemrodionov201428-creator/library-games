// Картинка/постер
// Название игры
// Краткое описание
// Цена
// Жанр
// Год производства
// Создатель автор
// Платформа запуска игры
// Озвучка игры
// Требования технических харакетристик для запуска игры
// Рейтинг отзывы ?????
let main = document.querySelector(".main");
//состояние фильтров. положение фильтров
let state = {
  search: "",
  platform: "",
  price: "",
  rating: "",
  sort: "",
};
let games = [
  {
    id: "1091500",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    name: "Cyberpunk 2077",
    description:
      "Ролевая игра в открытом мире Найт-Сити. Станьте наёмником V и решите судьбу мегаполиса будущего.",
    price: "1990",
    janr: "RPG",
    god: "2020",
    avtor: "CD Projekt RED",
    platform: "Компьютер",
    voice: "Русская",
    parameters: "16 ГБ RAM · RTX 2060",
    rating: "4.3",
  },
  {
    id: "1245620",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    name: "Elden Ring",
    description:
      "Фэнтезийный souls-like от FromSoftware и Джорджа Мартина. Исследуйте Междуземье и станьте Владыкой Элдена.",
    price: "2490",
    janr: "Экшен",
    god: "2022",
    avtor: "FromSoftware",
    platform: "Компьютер",
    voice: "Английская",
    parameters: "12 ГБ RAM · GTX 1060",
    rating: "4.9",
  },
  {
    id: "367520",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    name: "Hollow Knight",
    description:
      "Атмосферный метроидвания про отважного жука в заброшенном королевстве Халлоунест.",
    price: "399",
    janr: "Метроидвания",
    god: "2017",
    avtor: "Team Cherry",
    platform: "Компьютер",
    voice: "Отсутствует",
    parameters: "4 ГБ RAM · GT 210",
    rating: "4.8",
  },
  {
    id: "1145360",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg",
    name: "Hades",
    description:
      "Roguelike про побег из подземного царства Аида. Динамичные бои и глубокая история.",
    price: "899",
    janr: "Roguelike",
    god: "2020",
    avtor: "Supergiant Games",
    platform: "Компьютер",
    voice: "Английская",
    parameters: "8 ГБ RAM · GTX 1050",
    rating: "4.7",
  },
  {
    id: "minecraft",
    // Кадр из официального трейлера (YouTube CDN)
    image:
      "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/Hero-Image_Vanilla_Standard_1200x675.jpg",
    name: "Minecraft",
    description:
      "Легендарная песочница: добывайте ресурсы, стройте из блоков и выживайте в мире, который генерируется бесконечно.",
    price: "1990",
    janr: "Песочница",
    god: "2011",
    avtor: "Mojang Studios",
    platform: "Компьютер",
    voice: "Отсутствует",
    parameters: "4 ГБ RAM · Intel HD 4000",
    rating: "4.7",
  },
  {
    id: "1174180",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    name: "Red Dead Redemption 2",
    description:
      "Эпическая история бандита Артура Моргана на закате эпохи Дикого Запада.",
    price: "2990",
    janr: "Экшен",
    god: "2019",
    avtor: "Rockstar Games",
    platform: "Компьютер",
    voice: "Русская",
    parameters: "12 ГБ RAM · GTX 1060",
    rating: "4.8",
  },
  {
    id: "292030",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    name: "The Witcher 3",
    description:
      "Приключения ведьмака Геральта из Ривии в фэнтезийном мире, полном чудовищ и интриг.",
    price: "799",
    janr: "RPG",
    god: "2015",
    avtor: "CD Projekt RED",
    platform: "Компьютер",
    voice: "Русская",
    parameters: "6 ГБ RAM · GTX 660",
    rating: "4.9",
  },
  {
    id: "945360",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/945360/header.jpg",
    name: "Among Us",
    description:
      "Весёлая вечеринка на космическом корабле: найдите предателя или убейте всех сами.",
    price: "199",
    janr: "Party",
    god: "2018",
    avtor: "InnerSloth",
    platform: "Телефон",
    voice: "Отсутствует",
    parameters: "Android · iOS · 2 ГБ",
    rating: "4.1",
  },
  {
    id: "gta6",
    // Кадр из официального трейлера GTA VI (YouTube CDN)
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJcWGAfKkBvcp1NNzMSbm7AKU7ntKndgoxktpUevGsaqavW-j0mux98k0&s=10",
    name: "Grand Theft Auto VI",
    description:
      "Джейсон и Люсия, пара преступников, оказываются в центре криминального заговора в штате Леонида. Действие разворачивается в Вайс-Сити и его окрестностях.",
    price: "6000",
    janr: "Экшен",
    god: "2026",
    avtor: "Rockstar Games",
    platform: "Консоль",
    voice: "Английская",
    parameters: "PS5 · Xbox Series X|S",
    rating: "4.8",
  },
  {
    id: "105600",
    image:
      "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg",
    name: "Terraria",
    description:
      "2D-песочница с исследованием, крафтом и сражениями. Копайте, стройте и выживайте.",
    price: "399",
    janr: "Песочница",
    god: "2011",
    avtor: "Re-Logic",
    platform: "Компьютер",
    voice: "Отсутствует",
    parameters: "2 ГБ RAM · 1.6 ГГц",
    rating: "4.8",
  },
];

//связка платформа и описание игр
const platforms = {
  pc: ["windows", "win", "pc", "компьютер", "steam"],
  console: ["playstation", "ps4", "ps5", "xbox", "nintendo", "консоль"],
  mobile: ["android", "ios", "mobile", "мобилка", "телефон"],
};
const raitingMap = {
  flyb: null,
  fpyat: 5,
  fchetir: 4,
  ftri: 3,
};
const platformMap = {
  fkomp: "pc",
  fkons: "console",
  fmob: "mobile",
};
// const sortMap = {
//   fbez:
//   fpriceverh:
//   fpricevniz:
//   fratingvniz:
//   fgodvniz:
//   fnazv:
// }
//связь с сайтом каждого фильтра
const ui = {
  search: document.querySelector(".search"),
  platform: document.querySelector(".fplatform"),
  price: document.querySelector(".fprice"),
  rating: document.querySelector(".frating"),
  sort: document.querySelector(".fsort"),
  reset: document.querySelector(".fsbros"),
};
function createCard(g) {
  return `
    <div class="card">
  <img src="${g.image}" class="card__image" />
  <div class="card__description">
    <h3 class="title">${g.name}</h3>
    <p class="text">${g.description}</p>
    <div>
      <p class="price">${g.price}</p>
      <p class="genre">${g.janr}</p>
    </div>
    <div>
      <p class="avtor">${g.avtor}</p>
      <p class="platform">${g.platform}</p>
      <p class="lang">${g.voice}</p>
    </div>
    <div>
      <p class="teh">${g.parameters}</p>
      <p class="reting">${g.rating}</p>
    </div>
  </div>
</div>
  `;
}
// ------------- ФИЛТРАЦИЯ -------------------
//достаем цену из строки
// "5000 руб"

const USDTORUB = 82;

function parsePrice(str) {
  let newstr = str.replace(/\D/g, ""); // "5000"

  if (str.includes("$")) {
    return newstr * USDTORUB;
  }

  return Number(newstr); // 5000
}
//получить pc console или mobile из кучи слов
function normalizePlatform(str) {
  const s = String(str).toLowerCase();
  if (platforms.pc.some((k) => s.includes(k))) return "pc";
  if (platforms.console.some((k) => s.includes(k))) return "console";
  if (platforms.mobile.some((k) => s.includes(k))) return "mobile";
  return "unknown";
}
// ------------- ФИЛТРАЦИЯ -------------------
function renderCard() {
  main.innerHTML = games.map(createCard).join("");
}
renderCard();

const sortFn = {
  fpriceverh: (a, b) => parsePrice(a.price) - parsePrice(b.price),
  fpricevniz: (a, b) => parsePrice(b.price) - parsePrice(a.price),
  fratingvniz: (a, b) => Number(b.rating) - Number(a.rating),
  fgodvniz: (a, b) => Number(b.god) - Number(a.god),
  fnazv: (a, b) => a.name.localeCompare(b.name, "ru"),
};

//фильтрация игр
function getFilteredGames() {
  let result = [...games];
  //поиск по названию
  const q = state.search.trim().toLowerCase();
  if (q) {
    result = result.filter((g) => g.name.toLowerCase().includes(q));
  }
  //фильтр по платформе
  if (state.platform) {
    const want = platformMap[state.platform];
    result = result.filter((g) => normalizePlatform(g.platform) === want);
  }
  //фильтр по цене
  if (state.price) {
    const [min, max] = state.price.split("-").map(Number);
    result = result.filter((g) => {
      const p = parsePrice(g.price);
      return p >= min && p <= max;
    });
  }
  //фильтр по рейтингу
  if (state.rating) {
    const minRating = raitingMap[state.rating];
    if (minRating != null) {
      result = result.filter((g) => Number(g.rating) >= minRating);
    }
  }

  if (state.sort) {
    result.sort(sortFn[state.sort]);
  }

  return result;
}

function render() {
  const list = getFilteredGames();
  //если после фильтрации таких игр нет
  if (list.length === 0) {
    main.innerHTML = "<p> Ничего не найдено </p>";
    return;
  }
  //для каждой игры собираю карточку на сайте
  main.innerHTML = list.map(createCard).join("");
}
//при нажатии на кнопку поиск запускаю render

ui.search.addEventListener("input", (e) => {
  state.search = e.target.value;
  render();
});
ui.platform.addEventListener("change", (e) => {
  state.platform = e.target.value;
  render();
});
ui.price.addEventListener("change", (e) => {
  state.price = e.target.value;
  render();
});
ui.rating.addEventListener("change", (e) => {
  state.rating = e.target.value;
  render();
});
ui.sort.addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

ui.reset.addEventListener("click", () => {
  state = {
    ...state,
    search: "",
    platform: "",
    price: "",
    rating: "",
    sort: "",
  };
  ui.search.value = "";
  ui.platform.value = "";
  ui.price.value = "";
  ui.rating.value = "";
  ui.sort.value = "";
  render();
});

// РЕГУЛЯРНЫЕ ВЫРАЖЕНИЯ
//   /шаблон/флаги
//   ФЛАГИ:
//  /g - искать все совпадения а не одно
//  /i - игнорирует регистр, а и А будет считаться одинаково
//  /u - юникод. считывает смайлики и юникод символы
//
//  /m - включает многострочность
// \d цифра 0-9
// \D НЕ цифра
// \. любой символ
// [ирос] - любая из букв
// [^ирос] - все буквы кроме ирос
// [а-яё] - диапазон. все буквы от а до я
// НЕЛЬЗЯ
// . * + ? ^ $ { } [ ] ( ) \ / |
// let s = "ёёёёёёёёёё";
// //заменить все цифры на букву ю
// let result = s.replace(/[а-яё]/g, "*");
// console.log(result);
