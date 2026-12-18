qobjects = [
  {
    question: "Which action chooses an option in a <code>&lt;select&gt;</code> element?",
    options: [
      "<code>selectOption()</code>",
      "<code>check()</code>",
      "<code>fill()</code>",
      "<code>hover()</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_actions1.htm"
  },
  {
    draganddroptext: "<code>await page.getByLabel('Search products').___('mouse', { delay: 100 });</code>",
    draganddropquestion: "Complete the code to type the letters one at a time.",
    options: [
      "pressSequentially",
      "fill",
      "press",
      "hover"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Why are <code>check()</code> and <code>uncheck()</code> safer than <code>click()</code> for a checkbox?",
    options: [
      "They do nothing if the box already has the right state",
      "They do not wait for the element",
      "They also work on buttons",
      "They run faster than click()"
    ],
    correct: 0
  }
];
