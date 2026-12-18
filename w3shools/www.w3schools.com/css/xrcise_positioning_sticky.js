qobjects = [
  {
    question: "What is required for <code class='w3-codespan'>position: sticky;</code> to work?",
    options: [
      "At least one of top, bottom, left, or right must be set",
      "The element must have a positioned ancestor",
      "The element must be inside a fixed container",
      "The element must have a specific height"
    ],
    correct: 0
  },
  {
    question: "How does <code class='w3-codespan'>position: sticky;</code> behave before its threshold is reached?",
    options: [
      "Like <code>position: fixed;</code>",
      "Like <code>position: absolute;</code>",
      "Like <code>position: relative;</code>",
      "Like <code>position: static;</code>"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>div.sticky {<br>&nbsp;___: ___;<br>&nbsp;___: ___;<br>}</code>",
    draganddropquestion: "Drag and drop the correct CSS properties to make an element sticky at the top of the page when scrolling.",
    options: ["position", "sticky", "relative", "top", "0", "left"],
    correct: [[0,3], [1,4], [3,0], [4,1]]
  },
  {
    question: "What is a key difference between sticky and fixed positioning?",
    options: [
      "Sticky elements are always fixed to the viewport",
      "Fixed elements respect parent boundaries, sticky does not",
      "Sticky elements take up space initially, fixed elements do not",
      "There is no difference"
    ],
    correct: 2
  }
]
