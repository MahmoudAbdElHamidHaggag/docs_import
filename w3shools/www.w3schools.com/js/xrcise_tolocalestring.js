qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>us</code>?<br><code class='codeblock'>let num = 1234567.89;<br>let us = num.toLocaleString(\"en-US\");</code>",
    options: [
      "<code>\"1.234.567,89\"</code>",
      "<code>\"1234567.89\"</code>",
      "<code>\"1,234,567.89\"</code>",
      "<code>\"1 234 567,89\"</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_tolocalestring1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>text</code>?<br><code class='codeblock'>let num = 3.14159;<br>let text = num.toLocaleString(\"en-US\", {<br>&nbsp;&nbsp;minimumFractionDigits: 2,<br>&nbsp;&nbsp;maximumFractionDigits: 2<br>});</code>",
    options: [
      "<code>\"3.14\"</code>",
      "<code>\"3.14159\"</code>",
      "<code>\"3.1\"</code>",
      "<code>\"3\"</code>"
    ],
    correct: 0
  }
]
