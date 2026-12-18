qobjects = [
  {
    question: "When does the code in the <code class='w3-codespan'>finally</code> block run?",
    options: [
      "Only if an error occurs in the try block",
      "Only if no error occurs in the try block",
      "After try and catch, whether an error occurred or not",
      "Before the try block"
    ],
    correct: 2
  },
  {
    question: "What is the value of <code class='w3-codespan'>text</code> after this code runs?<br><code class='codeblock'>let text = \"\";<br>try {<br>&nbsp;&nbsp;throw \"too high\";<br>} catch (err) {<br>&nbsp;&nbsp;text = \"Input is \" + err;<br>}</code>",
    options: [
      "<code>\"Input is too high\"</code>",
      "<code>\"too high\"</code>",
      "<code>\"Input is undefined\"</code>",
      "<code>\"\"</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_js_error_statements1.htm"
  }
]
