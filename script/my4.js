if (confirm("Почати тестування?")) {
  const grades = [];
  for (let i = 0; i < 20; i++) {
    const randomGrade = Math.floor(Math.random() * 4) + 2;
    grades.push(randomGrade);
  }
  function analyzeGrades(grades) {
    let countTwos = 0;
    let countGood = 0;
    let total = 0;
    for (let i = 0; i < grades.length; i++) {
      if (grades[i] === 2) countTwos++;
      if (grades[i] === 4 || grades[i] === 5) countGood++;
      total += grades[i];
    }
    const average = total / grades.length;
    let belowAverageCount = 0;
    for (let i = 0; i < grades.length; i++) {
      if (grades[i] < average) belowAverageCount++;
    }
    document.write(`Оцінки учня: ${grades} <br>`);
    document.write(`Кількість двійок: ${countTwos} <br>`);
    document.write(`Кількість хороших оцінок: ${countGood} <br>`);
    document.write(`Середнє значення оцінок: ${average} <br>`);
    document.write(`Кількість оцінок нижче середнього: ${belowAverageCount}`);
  }
  analyzeGrades(grades);
}
