qobjects = [
  {
    question: "Which CSS property is used to create a horizontal button group?",
    options: [
      "<code>display: block</code>",
      "<code>display: inline</code>",
      "<code>display: flex</code>",
      "<code>display: grid</code>"
    ],
    correct: 2
  },
  {
    question: "Which property makes a flex container display items vertically?",
    options: [
      "<code>flex-wrap: wrap</code>",
      "<code>flex-direction: column</code>",
      "<code>align-items: center</code>",
      "<code>justify-content: center</code>"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>.btn-group {<br>&nbsp;&nbsp;display: flex;<br>&nbsp;&nbsp;___: wrap;<br>}</code>",
    draganddropquestion: "Drag and drop the correct property to allow buttons to wrap to a new line.",
    options: ["flex-direction", "flex-wrap", "align-items", "justify-content"],
    correct: [1]
  },
  {
    question: "How do you prevent double borders between buttons in a bordered button group?",
    options: [
      "Set <code>border: none</code> on all buttons",
      "Set <code>border-right: none</code> on all but the last button",
      "Use <code>border-collapse: collapse</code>",
      "Set <code>margin: -1px</code>"
    ],
    correct: 1
  }
]
