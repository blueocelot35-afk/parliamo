// Shared building blocks. All text passed in is our own static content.
// If these ever show user or AI text, escape it first.
export const header = (title, lead) =>
  `<header class="page-header"><h1 lang="it">${title}</h1><p>${lead}</p></header>`;

export const section = (title, body) =>
  `<section class="section"><h2>${title}</h2>${body}</section>`;

export const grid = (items) => `<div class="grid">${items.join("")}</div>`;

export const card = (title, text, extra = "") =>
  `<article class="card"><h3>${title}</h3><p class="text-muted">${text}</p>${extra}</article>`;

export const linkCard = (route, title, text) =>
  `<a class="card card-link" href="#/${route}"><h3>${title}</h3><p class="text-muted">${text}</p></a>`;

export const button = (route, text, style = "") =>
  `<a class="button ${style}" href="#/${route}">${text}</a>`;

export const empty = (title, text) =>
  `<div class="empty"><h3>${title}</h3><p>${text}</p></div>`;

export const phrases = (summary, list) =>
  `<details><summary>${summary}</summary><ul>${list
    .map(([it, en]) => `<li><span lang="it">${it}</span><br><span class="text-muted">${en}</span></li>`)
    .join("")}</ul></details>`;
