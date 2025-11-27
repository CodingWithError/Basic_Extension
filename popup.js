const jokes = [
  "Why don’t skeletons fight each other? They don’t have the guts.",
  "I told my computer I needed a break, and it said: 'No problem, I’ll go to sleep.'",
  "Why did the scarecrow get promoted? He was outstanding in his field.",
  "Why did the developer go broke? Because they used up all their cache.",
  "Parallel lines have so much in common. It’s a shame they’ll never meet."
];

const jokeText = document.getElementById("joke");
const jokeButton = document.getElementById("jokeButton");

function tellJoke() {
  const randomIndex = Math.floor(Math.random() * jokes.length);
  jokeText.textContent = jokes[randomIndex];
}

jokeButton.addEventListener("click", tellJoke);


tellJoke();

