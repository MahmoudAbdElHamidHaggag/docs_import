qobjects = [
  {
    fillintheblanks: "exercise_pseudo_elements_content1.htm"
  },
  {
    question: "What is the purpose of the <code class='w3-codespan'>::before</code> pseudo-element?",
    options: [
      "To style the first line of text in an element",
      "To insert content before the content of an element",
      "To style the first letter of text in an element",
      "To add content after the content of an element"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>h1::___ {<br>&nbsp;&nbsp;content: 'Hello';<br>}</code>",
    draganddropquestion: "Drag and drop the correct pseudo-element to insert content before the text of an <code class='w3-codespan'>&lt;h1&gt;</code> element.",
    options: ["before", "after", "marker", "selection"],
    correct: [0]
  },
  {
    draganddroptext: "<code>h1::___ {<br>&nbsp;&nbsp;content: 'Goodbye';<br>}</code>",
    draganddropquestion: "Drag and drop the correct pseudo-element to insert content after the text of an <code class='w3-codespan'>&lt;h1&gt;</code> element.",
    options: ["before", "after", "marker", "selection"],
    correct: [1]
  },
  {
    question: "Which pseudo-element is used to style list item markers?",
    options: [
      "<code>::before</code>",
      "<code>::after</code>",
      "<code>::marker</code>",
      "<code>::list-item</code>"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>::___ {<br>&nbsp;&nbsp;color: red;<br>&nbsp;&nbsp;background: yellow;<br>}</code>",
    draganddropquestion: "Drag and drop the correct pseudo-element to style the text selected by a user.",
    options: ["first-letter", "first-line", "selection", "marker"],
    correct: [2]
  },
  {
    question: "Which pseudo-element styles the viewbox behind a dialog box?",
    options: [
      "<code>::overlay</code>",
      "<code>::backdrop</code>",
      "<code>::background</code>",
      "<code>::dialog-bg</code>"
    ],
    correct: 1
  }
]
