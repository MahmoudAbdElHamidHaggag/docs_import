qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>result</code>?<br><code class='codeblock'>let text = \"Hello World!\";<br>let result = text.match(/[HW]/g);</code>",
    options: [
      "<code>[\"HW\"]</code>",
      "<code>[\"Hello\", \"World\"]</code>",
      "<code>[\"H\", \"W\"]</code>",
      "<code>null</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_regexp_characters1.htm"
  },
  {
    question: "What does <code class='w3-codespan'>/[^0-9]/</code> match?",
    options: [
      "A digit from 0 to 9 at the start of the string",
      "Any character that is NOT a digit from 0 to 9",
      "Any digit from 0 to 9",
      "The text \"0-9\""
    ],
    correct: 1
  }
]
