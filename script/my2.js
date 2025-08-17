if (confirm("Почати тестування?")) {
  const namesArray = [
    "Олена",
    "Катерина",
    "Іванка",
    "Іван",
    "Петро",
    "Іван",
    "Марія",
    "Іван",
    "Оля",
  ];
  function countIvan(names) {
    let count = 0;
    for (let i = 0; i < names.length; i++) {
      if (names[i] === "Іван") {
        count++;
      }
    }
    return count;
  }
  const result = countIvan(namesArray);
  document.write(`імена: ${namesArray} <br>`)
  document.write(`Ім’я "Іван" зустрічається ${result} разів.`);
}
