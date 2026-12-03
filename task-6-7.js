// **Описание**: Объявите исходные данные профиля и создайте переменные со значениями по умолчанию — отдельно с помощью оператора нулевого слияния (??) и отдельно с помощью логического ИЛИ (||). Затем выведите все полученные значения в консоль.

// **Входные данные**: В начале программы объявите три константы с указанными значениями:
// - city = undefined
// - nickname = "" (пустая строка)
// - count = 0

// **Выходные данные**: Объявите шесть новых переменных с именами cityDefault, nicknameDefault, countDefault (вариант с ??) и cityFallback, nicknameFallback, countFallback (вариант с ||). Для каждой пары значение по умолчанию: для city — "Москва", для nickname — "Гость", для count — 5. Выведите каждую из шести переменных в консоль отдельной строкой в формате "имя: значение" (например: cityDefault: Москва).

// **Ограничения**:
// - Использовать только операторы ?? и ||, без функций, массивов, объектов и циклов
// - Ровно шесть вызовов console.log — по одному на переменную
// - Исходные константы city, nickname, count не изменять
// - Имена переменных должны точно совпадать с указанными

// Входные данные: city = undefined, nickname = "", count = 0
// Output:
// cityDefault: Москва
// nicknameDefault:
// countDefault: 0
// cityFallback: Москва
// nicknameFallback: Гость
// countFallback: 5

const city = undefined;
const nickname = "";
const count = 0;

let cityDefault = city ?? "Москва";
let nicknameDefault = nickname ?? "Гость";
let countDefault = count ?? 5;

let cityFallback = city || "Москва";
let nicknameFallback = nickname || "Гость";
let countFallback = count || 5;

console.log("cityDefault: " + cityDefault);
console.log("nicknameDefault: " + nicknameDefault);
console.log("countDefault: " + countDefault);
console.log("cityFallback: " + cityFallback);
console.log("nicknameFallback: " + nicknameFallback);
console.log("countFallback: " + countFallback);
