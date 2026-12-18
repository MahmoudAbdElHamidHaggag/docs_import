qobjects = [
  {
    question: "A locator matches three list items. Which method picks the second one?",
    options: [
      "<code>nth(1)</code>",
      "<code>nth(2)</code>",
      "<code>second()</code>",
      "<code>last()</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_locators_filter1.htm"
  },
  {
    draganddroptext: "<code>const doneItems = items.filter({ ___: page.getByRole('checkbox', { checked: true }) });</code>",
    draganddropquestion: "Complete the code to keep the list items that contain a checked checkbox.",
    options: [
      "has",
      "hasText",
      "hasNot",
      "hasNotText"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What happens when <code>click()</code> finds two matching elements?",
    options: [
      "Playwright clicks the first one",
      "Playwright stops with a strict mode violation error",
      "Playwright clicks both",
      "Playwright picks one at random"
    ],
    correct: 1
  }
];
