qobjects = [
  {
    question: "What does the quantifier <code class='w3-codespan'>x?</code> match?",
    options: [
      "Zero or one occurrence of x",
      "At least one x",
      "Zero or more occurrences of x",
      "Exactly one x"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_js_regexp_quantifiers1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>result</code>?<br><code class='codeblock'>let text = \"100, 1000 or 10000?\";<br>let result = text.match(/\\d{3,}/g);</code>",
    options: [
      "<code>[\"100\", \"100\", \"100\"]</code>",
      "<code>[\"100\", \"1000\", \"10000\"]</code>",
      "<code>[\"1000\", \"10000\"]</code>",
      "<code>[\"100\"]</code>"
    ],
    correct: 1
  }
]
