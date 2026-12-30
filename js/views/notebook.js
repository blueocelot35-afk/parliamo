import { header, grid, empty } from "./ui.js";

export function renderNotebook() {
  return header("Il mio quaderno", "Your personal reference library. Saving isn't built yet.") +
    grid([
      empty("Saved vocabulary", "Words you keep from lessons and chats will appear here."),
      empty("Useful phrases", "Expressions you want to reuse will appear here."),
      empty("Grammar notes", "Explanations you save will appear here."),
      empty("Common mistakes", "Corrections to revisit will appear here.")
    ]);
}
