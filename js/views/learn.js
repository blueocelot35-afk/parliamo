import { header, section, grid, card, phrases } from "./ui.js";

const lessons = ["Greetings and introductions", "Articles and nouns", "Essere and avere", "Regular present tense"];

export function renderLearn() {
  return header("Impariamo!", "Your A1 pathway, one small lesson at a time.") +
    section("A1 pathway", `
      <ol class="pathway">
        ${lessons.map((title, i) => `
          <li class="card ${i === 0 ? "current" : "upcoming"}">
            <h3>${title}</h3>
            <p class="text-muted">${i === 0 ? "Current: start here" : "Upcoming"}</p>
            ${i === 0 ? phrases("Continue learning: preview these phrases", [
              ["Ciao, mi chiamo…", "Hi, my name is…"],
              ["Piacere!", "Nice to meet you!"],
              ["Come stai?", "How are you?"]
            ]) : ""}
          </li>`).join("")}
      </ol>
      <p class="text-muted">Completed lessons will be marked here once progress saving is built.</p>`) +
    section("Lesson categories", grid([
      card("Grammar", "How sentences fit together."),
      card("Vocabulary", "Words for everyday life."),
      card("Listening and reading", "Understanding real Italian.")
    ]));
}
