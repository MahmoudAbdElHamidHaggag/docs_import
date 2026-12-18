qobjects = [
  {
    question: "Which assertion checks that an array has the same items as another array?",
    options: [
      "<code>toEqual()</code>",
      "<code>toBe()</code>",
      "<code>toHaveCount()</code>",
      "<code>toContainText()</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_assertions_generic1.htm"
  },
  {
    draganddroptext: "<code>expect(names[0]).___('Laptop Stand');</code>",
    draganddropquestion: "Complete the code to check that the first name is exactly \"Laptop Stand\".",
    options: [
      "toBe",
      "toHaveText",
      "toBeVisible",
      "toHaveValue"
    ],
    correct: [
      0
    ]
  },
  {
    question: "A test reads <code>isVisible()</code> right after a click and checks it with <code>toBe(true)</code>. Why can it fail?",
    options: [
      "The value is read once, maybe before the element appears",
      "isVisible() only works in Chromium",
      "toBe() cannot compare true and false",
      "Generic assertions always need await"
    ],
    correct: 0
  }
];
