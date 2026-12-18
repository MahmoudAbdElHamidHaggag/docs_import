qobjects = [
  {
    question: "Which line defines a generator function?",
    options: [
      "<code>generator myGenerator() {}</code>",
      "<code>function myGenerator() {}</code>",
      "<code>function* myGenerator() {}</code>",
      "<code>function&amp; myGenerator() {}</code>"
    ],
    correct: 2
  },
  {
    question: "What is the value of <code class='w3-codespan'>text</code> after this code runs?<br><code class='codeblock'>function* myStream() {<br>&nbsp;&nbsp;yield 1;<br>&nbsp;&nbsp;yield 2;<br>&nbsp;&nbsp;return 3;<br>}<br><br>let text = \"\";<br>for (let value of myStream()) {<br>&nbsp;&nbsp;text += value;<br>}</code>",
    options: [
      "<code>\"123\"</code>",
      "<code>\"12\"</code>",
      "<code>\"3\"</code>",
      "<code>\"1\"</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_generators1.htm"
  }
]
