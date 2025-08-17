if (confirm("Почати тестування?")) {
  function generateNumbers(length, min, max) {
    let arr = [];
    for (let i = 0; i < length; i++) {
      let num = min + Math.floor(Math.random() * (max - min + 1));
      arr.push(num);
    }
    return arr;
  }

  const incomesList = generateNumbers(12, 1000, 10000);

  document.write(`<h3>Платіжки протягом року:</h3>`);
  for (let i = 0; i < incomesList.length; i++) {
    document.write(`Місяць ${i + 1}: ${incomesList[i]} грн<br>`);
  }

  function getIncomeSum(incomesList, startMonthNumber, endMonthNumber) {
    let sum = 0;
    for (let i = startMonthNumber - 1; i < endMonthNumber; i++) {
      sum += incomesList[i];
    }
    return sum;
  }
  function getIncomeByMonths(incomesList, monthsArray) {
    let sum = 0;
    for (let i = 0; i < monthsArray.length; i++) {
      sum += incomesList[monthsArray[i] - 1];
    }
    return sum;
  }

  const sumYear = getIncomeSum(incomesList, 1, 12);
  const sum_1_6 = getIncomeSum(incomesList, 1, 6);
  const sum_7_12 = getIncomeSum(incomesList, 7, 12);
  const sum_6_8 = getIncomeSum(incomesList, 6, 8);
  const sum_2ndQuarter = getIncomeSum(incomesList, 4, 6);
  const sum_pairMonthI = getIncomeByMonths(incomesList, [2, 4, 6, 8, 10, 12]);
  const sum_initialSeasonMonth = getIncomeByMonths(incomesList, [3, 6, 9, 12]);

  document.write(`<h3>Сумарна кількість грошей:</h3>`);
  document.write(`за рік: ${sumYear} грн<br>`);
  document.write(`за першу половину року: ${sum_1_6} грн<br>`);
  document.write(`за другу половину року: ${sum_7_12} грн<br>`);
  document.write(`за літо: ${sum_6_8} грн<br>`);
  document.write(
    `за другий квартал (квітень-червень): ${sum_2ndQuarter} грн<br>`
  );
  document.write(`за парні місяці: ${sum_pairMonthI} грн<br>`);
  document.write(
    `за місяці які є початковими у сезоні: ${sum_initialSeasonMonth} грн<br>`
  );
}
