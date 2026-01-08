const textarea = document.getElementById("floatingTextarea");

textarea.onchange = (e) => {
  const words = spliceWords(e.target.value);
  const countArray = countWords(words);

  if (!countArray) renderInfo();
  else {
    const count = words.length;
    renderInfo(countArray, count);
  }
};

function spliceWords(text) {
  const words = text.replace(/\s+/g, " ").trim().split(" ");

  return words;
}

function countWords(words = []) {
  if (words.includes("")) return;
  const map = new Map();
  words.forEach((word) => {
    map.set(word.toLowerCase(), (map.get(word) || 0) + 1);
  });

  let sortedArray = Array.from(map).sort(
    (current, next) => next[1] - current[1]
  );
  return sortedArray;
}

function renderInfo(array = [], count = 0) {
  const list = document.getElementById("list-words");
  const countWords = document.getElementById("count-words");
  list.innerHTML = "";
  array.forEach((word) => {
    list.innerHTML += `<li>${word[0]}: ${word[1]}</li>`;
  });
  countWords.innerHTML = count;
}
