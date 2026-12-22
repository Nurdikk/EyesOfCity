"use strict";
// Russian interface, speech and commands. English stays available through the header button.
const LANG = (() => { try { return localStorage.getItem("city-eyes-lang") || "ru"; } catch { return "ru"; } })();
const SPEECH_LANG = LANG === "ru" ? "ru-RU" : "en-US";

const RU = Object.fromEntries(`
Skip to main content|Перейти к содержимому
ALMATY · ACCESSIBLE CITY|АЛМАТЫ · ДОСТУПНЫЙ ГОРОД
Explore|Карта
Route planner|Маршрут
Accessibility guide|О доступности
How it works|Как это работает
⚙ Accessibility settings|⚙ Настройки доступности
A more accessible Almaty starts here|Доступный Алматы начинается здесь
Your city.|Твой город.
Your way.|Твой путь.
Explore pharmacies, clinics, public service centers and bus stops across Almaty. Search by text, browse a map, or use your voice.|Находите аптеки, клиники, ЦОНы и остановки Алматы: текстом, на карте или голосом.
Explore the map ↗|Открыть карту ↗
▶ Hear introduction|▶ Прослушать вступление
⌨ Press|⌨ Нажмите
Space|Пробел
to start voice recognition outside interactive controls. Say “Find the nearest pharmacy and build a route”, or type a command below.|вне кнопок и полей, чтобы включить микрофон. Скажите «Построй маршрут до ближайшей аптеки» или введите команду ниже.
Listen.|Слушай.
Explore.|Изучай.
Connect.|Общайся.
✦ Designed for accessibility|✦ Создано с учётом доступности
⌁ Voice-first discovery|⌁ Голосовой поиск
Live city places|Реальные места города
With saved offline results|С сохранением для офлайна
Readable text|Удобный текст
Adjust the size|Меняйте размер
High contrast|Высокий контраст
Read more clearly|Читать легче
EXPLORE ALMATY|ИЗУЧАЙТЕ АЛМАТЫ
Find a place in the city|Найдите место в городе
Browse mapped locations, review accessibility information, and plan a walking route.|Выбирайте места, проверяйте доступность и стройте пеший маршрут.
Search places by name or address|Поиск по названию или адресу
Search, e.g. pharmacy or street name…|Например: аптека или улица…
Search →|Найти →
All places|Все места
✚ Pharmacies|✚ Аптеки
♡ Clinics|♡ Клиники
▤ Public services|▤ Госуслуги
▣ Bus stops|▣ Остановки
Pharmacies|Аптеки
Clinics|Клиники
Public service centers|Центры обслуживания населения
Bus stops|Остановки
Show only places tagged as wheelchair accessible|Только с отметкой о доступе на коляске
This filter uses community-submitted tags; it does not verify route safety.|Фильтр использует отметки пользователей и не гарантирует безопасность пути.
VOICE AND TEXT COMMANDS|ГОЛОСОВЫЕ И ТЕКСТОВЫЕ КОМАНДЫ
Ask City Eyes|Спросите City Eyes
Say a command in English, or type it if your browser has no speech recognition.|Произнесите команду по-русски или введите её текстом.
Your command|Ваша команда
E.g. build a route to the nearest pharmacy|Например: маршрут до ближайшей аптеки
Run command →|Выполнить →
Example commands|Примеры команд
Find the nearest pharmacy|Найти ближайшую аптеку
Build a route to a clinic|Маршрут до клиники
Show bus stops|Показать остановки
Read route directions|Прочитать маршрут
Enable high contrast|Включить контраст
Ready for a command.|Жду команду.
City map|Карта города
↻ Reload local places|↻ Обновить места
◎ Use my location|◎ Моё местоположение
Reset map|Сбросить карту
SMART ROUTE PLANNER|ПЛАНИРОВЩИК МАРШРУТА
Plan a walking route|Пеший маршрут
Select a destination using the|Выберите место кнопкой
Plan route|Маршрут
button on any place card.|на карточке.
Starting point|Откуда
Satbayev University (demo start)|Университет Сатпаева (демо)
My current location (permission required)|Моё местоположение (нужно разрешение)
Destination|Куда
No destination selected|Место не выбрано
Choose a place to see a walking route.|Выберите место, чтобы увидеть маршрут.
Step-by-step directions|Пошаговые указания
▶ Read directions aloud|▶ Прочитать вслух
Read next step|Следующий шаг
Stop reading|Остановить чтение
Clear route|Убрать маршрут
Open walking route in Google Maps ↗|Открыть маршрут в Google Maps ↗
Important:|Важно:
This is a general pedestrian planning aid,|Это лишь помощь в планировании пути,
not live navigation|а не навигация в реальном времени
. The route has not been checked for crossing safety, tactile paving, construction work, steps, curb ramps, audible signals, or suitability for blind travelers. Do not rely on it as your sole mobility aid. Your starting coordinates and destination are sent to the third-party routing service only when you request a route.|. Переходы, тактильная плитка, стройки, ступени, съезды и звуковые сигналы не проверены. Не полагайтесь только на этот маршрут. Координаты передаются стороннему сервису лишь при построении маршрута.
Routing service and privacy|Сервис маршрутов и конфиденциальность
Accessible location list|Список мест
Show more places|Показать ещё
Place details →|Подробнее →
View on map ↗|На карте ↗
Plan route ↗|Маршрут ↗
Loading locations…|Загрузка мест…
No matching places|Ничего не найдено
Try another search, clear the accessibility filter, or select All places.|Измените запрос, снимите фильтр или выберите «Все места».
Address not provided|Адрес не указан
University demo:|Данные:
ACCESSIBILITY INFORMATION|ИНФОРМАЦИЯ О ДОСТУПНОСТИ
Understand before you go|Узнайте перед выходом
Reported accessible|Отмечено как доступное
Reported not accessible|Отмечено как недоступное
Not specified|Не указано
Voice assistant|Голосовой помощник
Ready|Готов
Accessibility settings|Настройки доступности
Stronger colors and clearer borders.|Более яркие цвета и чёткие границы.
Text size|Размер текста
Done|Готово
PLACE DETAILS|О МЕСТЕ
Accessibility details|Доступность
Wheelchair access|Доступ на коляске
Tactile paving|Тактильная плитка
Audible signals|Звуковые сигналы
Accessible toilet|Доступный туалет
Reported accessible / available|Есть (по отметкам)
Reported not accessible / unavailable|Нет (по отметкам)
Reported limited access|Ограниченный доступ
↗ Plan route|↗ Маршрут
🔊 Read aloud|🔊 Прочитать
Close|Закрыть
↻ Refresh city places|↻ Обновить места
Live city data:|Данные города:
Places are loaded from OpenStreetMap within 4 km of Satbayev University and saved locally for the next visit. If the service is unavailable and no saved results exist, a small university-area fallback list is shown. OpenStreetMap data is community-maintained: coordinates may not mark entrances, and opening hours and accessibility are not independently verified. Map tiles and walking route calculation require internet. Routes are|Места загружаются из OpenStreetMap в радиусе 4 км от университета Сатпаева и сохраняются на устройстве. Если сервис недоступен и сохранённых данных нет, показывается резервный список. Входы, часы работы и доступность не проверены. Для карты и маршрутов нужен интернет. Маршруты
not checked for accessibility or safety|не проверены на доступность и безопасность
and must not be used as the sole mobility aid.|и не должны быть единственным средством ориентирования.
A community map entry explicitly indicates a feature is available. It has not been independently checked by City Eyes.|Участники карты отметили, что это есть. City Eyes это не проверял.
A community map entry explicitly indicates that a feature is unavailable.|Участники карты отметили, что этого нет.
No relevant accessibility tag is available. Do not interpret missing data as safe or accessible.|Отметки нет. Это не значит, что место доступно или безопасно.
For navigation, use official transport and facility information where available. City Eyes cannot guarantee safe routes, accessible entrances, or functioning audible signals.|Используйте также официальную информацию. City Eyes не гарантирует безопасность маршрутов, доступность входов и работу звуковых сигналов.
SIMPLE BY DESIGN|ВСЁ ПРОСТО
The city, made easier to explore|Город стало проще изучать
Choose a category, search by name, select a result, or speak a command. Every map result also has a text alternative. You can request a pedestrian route to a selected place.|Выберите категорию, найдите по названию или скажите команду. Всё на карте есть и в текстовом списке. До любого места можно построить пеший маршрут.
Try voice search ↗|Голосовой поиск ↗
Search or filter|Найдите
Choose a service or type a place name.|Выберите категорию или введите название.
Explore and plan|Изучите и постройте путь
Review location cards, inspect accessibility details, or plan a pedestrian route.|Смотрите карточки, доступность и маршрут.
Make it comfortable|Настройте под себя
Adjust text size and high contrast at any time.|Меняйте размер текста и контраст.
Almaty · A city for everyone.|Алматы · Город для всех.
Student project · OpenStreetMap contributors|Студенческий проект · участники OpenStreetMap
Back to top ↑|Наверх ↑
Activate this button, or press Space outside interactive controls, to start or stop voice recognition. Speech processing may be handled by your browser provider.|Нажмите кнопку или пробел вне полей, чтобы включить или выключить микрофон. Речь может обрабатываться сервисом браузера.
High contrast enabled.|Высокий контраст включён.
High contrast disabled.|Высокий контраст выключен.
Text size reset.|Размер текста сброшен.
Please say or type a command.|Скажите или введите команду.
`.trim().split("\n").map((line) => line.split("|")));

const RULES = [
  [/^([\d.]+) (km|m) in a straight line$/, (m, d, u) => `${d} ${u === "km" ? "км" : "м"} по прямой`],
  [/^No mapped .+ found in the current area\.$/, "В загруженных данных таких мест нет."],
  [/^Text size:? (\d+)(%| percent)\.$/, "Размер текста: $1%."],
  [/^(Pharmacies|Clinics|Public service centers|Bus stops)\. (Showing .*?)\.*$/, (m, c, rest) => `${RU[c]}. ${tr(rest)}`],
  [/^Showing (\d+) of (\d+) matching places(?: for (.+?))?\.?$/, (m, a, b, q) => `Показано ${a} из ${b}${q ? ` по запросу «${q}»` : ""}`],
  [/^Demo: Showing (\d+) of (\d+).*/, "Демо: показано $1 из $2"],
  [/^Wheelchair access: (.+)$/i, (m, v) => `Доступ на коляске: ${({ "not specified": "не указано", "reported accessible / available": "есть", "reported not accessible / unavailable": "нет", "reported limited access": "ограничен" })[v] || v}`],
  [/^Loaded (\d+) live places.*/, "Загружено мест из OpenStreetMap: $1 (радиус 4 км). Доступность не проверена."],
  [/^Showing (\d+) saved places while.*/, "Показаны сохранённые места ($1), данные обновляются…"],
  [/^Loading live OpenStreetMap.*/, "Загружаем места из OpenStreetMap…"],
  [/^Could not refresh live places\. Showing (\d+).*/, "Обновить не удалось. Показаны сохранённые места: $1."],
  [/^Live OpenStreetMap data is unavailable \((.*)\)\. Showing (\d+).*/, "OpenStreetMap недоступен ($1). Показаны резервные места: $2."],
  [/^Loaded (\d+) places from.*/, "Загружено мест: $1."],
  [/^Walking route created.*/, "Маршрут построен. Проверьте его: доступность и переходы не проверены."],
  [/^A walking route to (.+) is ready.*/, "Маршрут до $1 готов. Проверьте его перед выходом."],
  [/^Finding a pedestrian route to (.+?)\. Using.*/, "Строю маршрут до $1."],
  [/^Nearest result .*?loaded data: (.+)$/, "Ближайшее найденное место: $1"],
  [/^I couldn't find that specific place.*/, "Такое место не найдено. Назовите точное название или попросите ближайшее."],
  [/^Please name a destination.*/, "Назовите место. Например: маршрут до ближайшей аптеки."],
  [/^No route is ready yet.*/, "Маршрут ещё не построен."],
  [/^Could not calculate the walking route.*/, "Не удалось построить маршрут. Повторите или откройте Google Maps."],
  [/^Welcome to City Eyes.*/, "Добро пожаловать в City Eyes. Ищите места на карте, текстом или голосом. Нажмите пробел, чтобы говорить."],
  [/^([\d.]+) (km|m) · About (\d+) min.*→ (.+)$/, (m, d, u, t, p) => `${d} ${u === "km" ? "км" : "м"} · около ${t} мин пешком → ${p}`],
  [/^(Start walking|You have reached the destination|Turn|Continue|Enter the roundabout|Keep|At the end of the road, turn|Merge|Proceed)\b(.*)\.$/, (m, action, rest) => {
    const words = { "Start walking": "Идите", "You have reached the destination": "Вы прибыли", Turn: "Поверните", Continue: "Продолжайте идти", "Enter the roundabout": "Войдите на круг", Keep: "Держитесь", "At the end of the road, turn": "В конце дороги поверните", Merge: "Перестройтесь", Proceed: "Двигайтесь" };
    return words[action] + rest.replace(/slightly left/, "чуть левее").replace(/slightly right/, "чуть правее").replace(/sharply left/, "резко налево").replace(/sharply right/, "резко направо")
      .replace(/\bleft\b/, "налево").replace(/\bright\b/, "направо").replace(/straight|ahead/, "прямо").replace(/around/, "назад").replace(/and take exit (\d+)/, "и выберите съезд $1")
      .replace(/ onto /, " на ").replace(/ for ([\d.]+) km/, ", $1 км").replace(/ for (\d+) m/, ", $1 м") + ".";
  }],
  [/^(Pharmacies|Clinics|Public service centers|Bus stops)\. (.*)$/, (m, c, rest) => `${RU[c]}. ${tr(rest.replace(/Opening hours:.*/, "").trim())} ${/Opening hours: (.*)/.test(rest) ? "Часы работы: " + rest.match(/Opening hours: (.*?)\.?$/)[1].replace("Not listed", "не указаны") : ""}`],
];

function tr(text) {
  if (LANG !== "ru") return text;
  const key = String(text).replace(/\s+/g, " ").trim();
  if (!key) return text;
  if (RU[key]) return RU[key];
  for (const [pattern, out] of RULES) if (pattern.test(key)) return key.replace(pattern, out);
  return text;
}

// Turns a Russian command into the English form that script.js already understands.
function toCommand(raw) {
  const text = raw.toLocaleLowerCase("ru").replace(/ё/g, "е").replace(/[.,!?]+/g, " ").trim();
  if (!/[а-я]/.test(text)) return raw;
  const has = (re) => re.test(text);
  if (has(/контраст/)) return has(/выключ|отключ|убер|обычн/) ? "disable contrast" : "enable contrast";
  if (has(/(текст|шрифт)/)) return has(/меньш|уменьш/) ? "smaller text" : has(/обычн|сброс/) ? "reset font" : "bigger text";
  if (has(/(прочит|прочт|озвуч).*маршрут/)) return "read route";
  if (has(/следующ/)) return "next step";
  if (has(/(стоп|останови|хватит)( чтение)?$/)) return "stop reading";
  if (has(/(убери|очист|сброс|отмен).*маршрут/)) return "clear route";
  if (has(/где я|мое местоположение/)) return "where am i";
  const kind = has(/аптек/) ? "pharmacy" : has(/клиник|поликлиник|больниц/) ? "clinic" : has(/цон|госуслуг|обслуживани/) ? "public service" : has(/остановк/) ? "bus stop" : "";
  const route = has(/маршрут|как (пройти|дойти|добраться)|проведи|веди/);
  const near = has(/ближайш|рядом/);
  const rest = text.split(/\s+/).filter((w) => !/^(найди|найти|покажи|показать|построй|построить|проложи|маршрут|как|пройти|дойти|добраться|проведи|веди|меня|мне|до|к|в|и|на|пожалуйста|ближайш.*|рядом|аптек.*|клиник.*|поликлиник.*|больниц.*|цон.*|госуслуг.*|остановк.*)$/.test(w)).join(" ");
  if (!kind && !rest) return route ? "build route" : raw;
  return `${route ? "route to" : "find"}${near ? " nearest" : ""} ${kind} ${rest}`.replace(/\s+/g, " ").trim();
}

(() => {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "header-access";
  toggle.textContent = LANG === "ru" ? "English" : "Русский";
  toggle.addEventListener("click", () => { try { localStorage.setItem("city-eyes-lang", LANG === "ru" ? "en" : "ru"); } catch {} location.reload(); });
  document.querySelector(".header-inner").append(toggle);
  if (LANG !== "ru") return;
  document.documentElement.lang = "ru";
  const apply = (node) => {
    if (node.nodeType === 3) { const out = tr(node.nodeValue); if (out !== node.nodeValue) node.nodeValue = out; return; }
    if (node.nodeType !== 1 || node.closest("script,.leaflet-tile-pane")) return;
    for (const name of ["placeholder", "aria-label"]) {
      const value = node.getAttribute(name);
      if (value && tr(value) !== value) node.setAttribute(name, tr(value));
    }
    node.childNodes.forEach(apply);
  };
  apply(document.body);
  new MutationObserver((list) => list.forEach((m) => m.type === "characterData" ? apply(m.target) : m.addedNodes.forEach(apply)))
    .observe(document.body, { subtree: true, childList: true, characterData: true });
})();
