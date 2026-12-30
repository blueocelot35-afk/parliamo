import { section, grid, card, linkCard, button } from "./ui.js";

// [word, meaning, example, translation]
const words = [
  ["la colazione", "breakfast", "Faccio colazione alle otto.", "I have breakfast at eight."],
  ["il treno", "train", "Il treno è in ritardo.", "The train is late."],
  ["volentieri", "gladly", "Un caffè? Sì, volentieri!", "A coffee? Yes, I'd love one!"],
  ["la spesa", "food shopping", "Faccio la spesa il sabato.", "I do the food shopping on Saturdays."],
  ["stanco", "tired (stanca for a woman)", "Oggi sono molto stanco.", "Today I am very tired."]
];

export function renderDashboard() {
  const now = new Date();
  const greeting = now.getHours() >= 5 && now.getHours() < 17 ? "Buongiorno!" : "Buonasera!";
  const day = Math.floor((now - now.getTimezoneOffset() * 60000) / 86400000);
  const [word, meaning, example, translation] = words[day % words.length];

  return `
    <header class="page-header">
      <h1 lang="it">${greeting}</h1>
      <p>Pronto a imparare qualcosa di nuovo?</p>
      <p class="text-muted">Your day's Italian in one place: what to do, a new word and how you're getting on.</p>
      <div class="actions">
        ${button("learn", "Start learning")}
        ${button("tutor", "Practise with the tutor", "button-secondary")}
        ${button("words", "Review vocabulary", "button-outline")}
      </div>
    </header>
    ${section("Today's plan", grid([
      linkCard("words", "Review vocabulary", "Refresh words before adding new ones."),
      linkCard("learn", "Continue a lesson", "Start with greetings and introductions."),
      linkCard("tutor", "Practise a conversation", "See the scenarios and useful phrases.")
    ]))}
    ${section("Word of the day", `
      <article class="card word-card">
        <p class="word" lang="it">${word}</p>
        <p>${meaning}</p>
        <p lang="it"><em>${example}</em></p>
        <p>${translation}</p>
      </article>`)}
    ${section("Your progress", grid([
      card("Vocabulary learned", "No words tracked yet."),
      card("Lessons completed", "No lessons tracked yet."),
      card("Current level", "A1, working towards A2.")
    ]))}
  `;
}
