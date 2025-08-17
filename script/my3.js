if (confirm("Почати тестування?")) {
  const carNumbers = ["АО4415ВА", "ВА5132СВ", "А88О"];
  function analyzeCarNumbers() {
    let startsWithA = 0;
    let sameFirstLast = 0;
    let longerThanFive = 0;
    for (let i = 0; i < carNumbers.length; i++) {
      let number = carNumbers[i];
      if (number[0] === "А" || number[0] === "а") startsWithA++;
      if (number[0] === number[number.length - 1]) sameFirstLast++;
      if (number.length > 5) longerThanFive++;
    }
    document.write(`Номери : ${carNumbers} <br>`);
    document.write(`Номерів, що починаються на "А": ${startsWithA} <br>`);
    document.write(
      `Номерів з однаковою першою і останньою літерою: ${sameFirstLast} <br>`
    );
    document.write(`Номерів довших за 5 символів: ${longerThanFive} <br>`);
  }
  analyzeCarNumbers();
}
