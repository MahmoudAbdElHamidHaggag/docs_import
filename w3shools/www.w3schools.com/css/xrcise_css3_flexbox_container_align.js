qobjects = [
  {
    question: "Which property aligns flex items vertically on the cross-axis?",
    options: [
      "<code>justify-content</code>",
      "<code>align-items</code>",
      "<code>flex-direction</code>",
      "<code>flex-wrap</code>"
    ],
    correct: 1
  },
  {
    question: "Which align-items value stretches items to fill the container height?",
    options: [
      "<code>center</code>",
      "<code>flex-start</code>",
      "<code>stretch</code>",
      "<code>baseline</code>"
    ],
    correct: 2
  },
  {
    question: "When does align-content have an effect?",
    options: [
      "Always",
      "Only when there is one flex line",
      "Only when flex items wrap onto multiple lines",
      "Only with flex-direction: column"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>.flex-container {<br>&nbsp;&nbsp;display: flex;<br>&nbsp;&nbsp;justify-content: center;<br>&nbsp;&nbsp;___: center;<br>}</code>",
    draganddropquestion: "Drag and drop the property for true centering (both axes).",
    options: ["flex-wrap", "align-items", "align-content", "flex-direction"],
    correct: [1]
  }
]
