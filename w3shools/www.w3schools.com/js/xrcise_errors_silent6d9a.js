qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>result</code> after this code runs?<br><code class='codeblock'>let result = \"Not Active.\";<br>let isActive = false;<br><br>if (isActive = true) {<br>&nbsp;&nbsp;result = \"Active!\";<br>}</code>",
    options: [
      "The code throws an error",
      "<code>\"Not Active.\"</code>",
      "<code>\"Active!\"</code>"
    ],
    correct: 2
  },
  {
    question: "What is the value of <code class='w3-codespan'>result</code>?<br><code class='codeblock'>const user = {};<br>let result = user.name;</code>",
    options: [
      "<code>undefined</code>",
      "<code>null</code>",
      "<code>\"\"</code>",
      "The code throws an error"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_js_errors_silent1.htm"
  }
]
