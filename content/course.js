// ============================================================
//  OBSAH KURZU
//  Každá kapitola má: id, title, theory (markdown), cards, quiz
//  - cards: { q: "otázka", a: "odpověď" }
//  - quiz:  { q: "otázka", options: [...], answer: index správné, explain: "proč" }
//  Ukázková kapitola níže se nahradí obsahem z podkladů.
// ============================================================
window.COURSE = {
  title: "Učení",
  chapters: [
    {
      id: "ukazka",
      title: "Ukázková kapitola",
      theory: `
## Jak to funguje

Tady bude **teorie** z podkladů, rozdělená do krátkých kapitol.

- Nejdřív si přečti teorii
- Pak projeď **kartičky** – co umíš, posouvá se dál, co neumíš, vrací se
- Nakonec si dej **test**

> Tip: Uč se po blocích 20 minut a pak si dej 5 minut pauzu.
`,
      cards: [
        { q: "Kolik minut trvá jeden blok učení?", a: "20 minut" },
        { q: "Kolik minut trvá pauza?", a: "5 minut" },
        { q: "Co se stane s kartičkou, kterou neumím?", a: "Vrátí se na začátek a ukáže se znovu brzy." }
      ],
      quiz: [
        {
          q: "Jak dlouhá je pauza v pomodoru?",
          options: ["2 minuty", "5 minut", "15 minut", "30 minut"],
          answer: 1,
          explain: "Tady nastavujeme 20 minut učení a 5 minut pauzu."
        },
        {
          q: "Co dělat s kartičkou, kterou neumím?",
          options: ["Přeskočit navždy", "Označit 'Neumím' – vrátí se brzy", "Smazat", "Nic"],
          answer: 1,
          explain: "Kartičky, které neumíš, se opakují častěji."
        }
      ]
    }
  ]
};
