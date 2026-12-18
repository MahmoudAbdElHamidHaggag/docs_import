qobjects = [
  {
    question: "Which CSS property makes a navbar stay fixed at the top of the page?",
    options: [
      "<code>position: absolute</code>",
      "<code>position: fixed</code>",
      "<code>position: sticky</code>",
      "<code>position: relative</code>"
    ],
    correct: 1
  },
  {
    question: "What is the difference between <code>position: fixed</code> and <code>position: sticky</code>?",
    options: [
      "Fixed stays in place always, sticky only after scrolling to a position",
      "Sticky stays in place always, fixed only after scrolling",
      "There is no difference",
      "Fixed is for top only, sticky is for bottom only"
    ],
    correct: 0
  },
  {
    question: "How do you right-align a list item in a horizontal navbar?",
    options: [
      "<code>text-align: right</code>",
      "<code>float: right</code>",
      "<code>align: right</code>",
      "<code>position: right</code>"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>ul {<br>&nbsp;&nbsp;position: ___;<br>&nbsp;&nbsp;top: 0;<br>}</code>",
    draganddropquestion: "Drag and drop the value to make the navbar stick to the top when scrolling.",
    options: ["fixed", "sticky", "absolute", "relative"],
    correct: [1]
  }
]
