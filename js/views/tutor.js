import { header, section, grid, card, phrases, empty } from "./ui.js";

export function renderTutor() {
  return header("Parliamo!", "Practise everyday conversations with your Italian tutor.") +
    empty("The AI tutor isn't connected yet", "It arrives in a later stage. For now, try these phrases aloud.") +
    section("How it will work", `<p>You'll pick a scenario and write in Italian. The tutor will reply in Italian and explain your mistakes in English.</p>`) +
    section("Scenarios", grid([
      card("At a café", "Order a drink and pay.", phrases("Useful phrases", [["Un caffè, per favore.", "A coffee, please."], ["Quant'è?", "How much is it?"]])),
      card("Meeting someone new", "Introduce yourself.", phrases("Useful phrases", [["Di dove sei?", "Where are you from?"], ["Sono inglese / britannico.", "I'm English / British."]])),
      card("Ordering food", "Choose a meal.", phrases("Useful phrases", [["Vorrei una pizza.", "I'd like a pizza."], ["Il conto, per favore.", "The bill, please."]]))
    ]));
}
