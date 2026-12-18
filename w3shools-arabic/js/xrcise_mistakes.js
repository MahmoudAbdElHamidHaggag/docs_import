qobjects = [
  {
    question: "Does the code inside the <code class='w3-codespan'>if</code> statement run?<br><code class='codeblock'>let x = 0;<br>if (x = 10) {<br>&nbsp;&nbsp;text = \"Ten\";<br>}</code>",
    options: [
      "No, because <code>x</code> is 0",
      "Yes, because <code>x = 10</code> returns 10, and 10 is true",
      "No, because <code>=</code> is not allowed in an if statement"
    ],
    correct: 1
  },
  {
    question: "What does <code class='w3-codespan'>myFunction(5)</code> return?<br><code class='codeblock'>function myFunction(a) {<br>&nbsp;&nbsp;let power = 10;<br>&nbsp;&nbsp;return<br>&nbsp;&nbsp;a * power;<br>}</code>",
    options: [
      "<code>50</code>",
      "<code>10</code>",
      "<code>undefined</code>",
      "<code>5</code>"
    ],
    correct: 2
  },
  {
    question: "Does this <code class='w3-codespan'>switch</code> statement set <code class='w3-codespan'>text</code> to \"Hello\"?<br><code class='codeblock'>let x = 10;<br>let text = \"\";<br>switch (x) {<br>&nbsp;&nbsp;case \"10\": text = \"Hello\";<br>}</code>",
    options: [
      "No, because switch statements use strict comparison",
      "Yes, because <code>10 == \"10\"</code> is true",
      "Yes, because switch converts the value to a string"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_js_mistakes1.htm"
  }
]
