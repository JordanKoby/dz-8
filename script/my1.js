if (confirm("Почати тестування?")) {
  const visitors = [];
  for (let i = 0; i < 7; i++) {
    const randomCount = Math.floor(Math.random() * 100);
    visitors.push(randomCount);
  }

  function analyzeVisitors(visitors) {
    const lessThan20 = [];
    const minDays = [];
    const maxDays = [];
    let min = visitors[0];
    let max = visitors[0];
    let workdayTotal = 0;
    let weekendTotal = 0;
    for (let i = 1; i < visitors.length; i++) {
      if (visitors[i] < min) min = visitors[i];
      if (visitors[i] > max) max = visitors[i];
    }
    for (let i = 0; i < visitors.length; i++) {
      const dayNumber = i + 1;
      if (visitors[i] < 20) {
        lessThan20.push(dayNumber);
      }
      if (visitors[i] === min) {
        minDays.push(dayNumber);
      }
      if (visitors[i] === max) {
        maxDays.push(dayNumber);
      }

      if (i < 5) {
        workdayTotal += visitors[i];
      } else {
        weekendTotal += visitors[i];
      }
    }
    document.write(`Кількість відвідувачів за тиждень: ${visitors} <br>`);
    if (lessThan20.length > 0) {
      document.write(
        `Номер дня з кількістю відвідувачів менше 20: ${lessThan20} <br>`
      );
    } else {
      document.write(
        `Номер дня з кількістю відвідувачів менше 20: таких днів не було <br>`
      );
    }
    document.write(
      `Номер дня з мінімальною кількістю відвідувачів: ${minDays} <br>`
    );
    document.write(
      `Номер дня з максимальною кількістю відвідувачів: ${maxDays} <br>`
    );
    document.write(
      `Загальна кількість клієнтів у робочі дні: ${workdayTotal} <br>`
    );
    document.write(`Загальна кількість клієнтів на вихідних: ${weekendTotal}`);
  }
  analyzeVisitors(visitors);
}
