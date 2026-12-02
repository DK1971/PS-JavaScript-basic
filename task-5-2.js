// Entrance data
const deposit = 12000;
const rate = 0.07; // 7% годовых в десятичной форме
const ratePerMonth = rate / 12;
const periodInMonths = 24; // срок в месяцах
const houseCost = 13500; // стоимость дома

let incomeForPeriod = deposit * (1 + ratePerMonth) ** periodInMonths;

if (incomeForPeriod > houseCost) {
  console.log(
    `Вы сможете купить дом! Сумма дохода по депозиту: ${incomeForPeriod.toFixed(2)}$, это больше чем цена домa!`,
  );
} else {
  console.log(
    `Вы не сможете купить дом! Сумма дохода по депозиту:Сумма ${incomeForPeriod.toFixed(2)}$, это меньше чем цена домa!`,
  );
}
