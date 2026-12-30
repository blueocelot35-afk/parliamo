import { header, section, grid, card, empty } from "./ui.js";

export function renderWords() {
  return header("Le parole", "Collect words, then bring them back before you forget them.") +
    `<label class="search">Search your words
       <input type="search" disabled placeholder="Available once you can save words">
     </label>` +
    section("Due for review", empty("Nothing to review yet", "Words will appear here when it's time to revisit them.")) +
    section("Categories", grid([
      card("Food", "No words yet."), card("Travel", "No words yet."),
      card("Everyday life", "No words yet."), card("People", "No words yet.")
    ])) +
    section("Flashcards", empty("Flashcards are coming", "You'll see a word, recall it, then check your answer."));
}
