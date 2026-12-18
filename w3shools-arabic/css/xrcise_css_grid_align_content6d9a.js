qobjects = [
  {
    question: "Which property aligns grid content vertically (on the cross-axis)?",
    options: [
      "<code>justify-content</code>",
      "<code>align-content</code>",
      "<code>place-items</code>",
      "<code>grid-align</code>"
    ],
    correct: 1
  },
  {
    question: "What is place-content a shorthand for?",
    options: [
      "<code>align-items</code> and <code>justify-items</code>",
      "<code>align-content</code> and <code>justify-content</code>",
      "<code>grid-row</code> and <code>grid-column</code>",
      "<code>gap</code> and <code>padding</code>"
    ],
    correct: 1
  },
  {
    question: "What does place-content: center; do?",
    options: [
      "Centers content only horizontally",
      "Centers content only vertically",
      "Centers content both horizontally and vertically",
      "Has no effect"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>.container {<br>&nbsp;&nbsp;display: grid;<br>&nbsp;&nbsp;height: 300px;<br>&nbsp;&nbsp;___: center;<br>}</code>",
    draganddropquestion: "Drag and drop the property to center grid content vertically.",
    options: ["justify-content", "align-content", "grid-align", "place-items"],
    correct: [1]
  }
]
