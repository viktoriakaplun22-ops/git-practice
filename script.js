// Пошук книг у списку за назвою або автором
const search = document.getElementById("search");
const books = document.querySelectorAll("#books li");
const empty = document.getElementById("empty");

search.addEventListener("input", function () {
  const text = search.value.toLowerCase();
  let found = 0;

  books.forEach(function (book) {
    const match = book.textContent.toLowerCase().includes(text);
    book.hidden = !match;
    if (match) found++;
  });

  empty.hidden = found > 0;
});
