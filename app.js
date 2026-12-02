// Data for variables
const payRateUSD = 80; // ставка в час, в долларах
const projectHours = 40; // часов на выполнение заказа
const totalCost = projectHours * payRateUSD; // стоимость работы

const workingHoursPerDay = 5; // рабочих часов в день
const daysBeforeVocation = 11; // дней до отпуска
const weekendsDays = 2; // выходных дней
const availableHours = (daysBeforeVocation - weekendsDays) * workingHoursPerDay; // = 45 часов

let opportunityToTakeProject = false; // возможность брать проект

if (availableHours > projectHours) {
  opportunityToTakeProject = true;
  console.log(
    `Смогу ли я взять работу? - ${opportunityToTakeProject ? "Да!" : "Нет!"}`,
  );
  console.log("Стоимость моей работы: " + totalCost + " USD");
} else {
  console.log(
    `Смогу ли я взять работу:  ${opportunityToTakeProject ? "Да!" : "Нет!"}`,
  );
}
