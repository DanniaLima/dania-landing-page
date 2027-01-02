"use strict";

/*
 * Ano do rodapé
 *
 * Troca o ano escrito no HTML pelo ano atual do visitante.
 * Se o relógio do aparelho estiver atrasado, mantém o ano do HTML.
 * Sem JavaScript, aparece o ano do HTML.
 */
document.querySelectorAll("[data-current-year]").forEach((el) => {
  const currentYear = new Date().getFullYear();

  if (currentYear > Number(el.textContent)) {
    el.textContent = String(currentYear);
  }
});
