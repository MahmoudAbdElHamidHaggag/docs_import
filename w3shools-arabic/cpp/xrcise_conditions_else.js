qobjects = [
  {
    draganddroptext: "<code>int time = 20;<br>if (time &lt; 18) {<br>&nbsp;&nbsp;cout &lt;&lt; \"Good day.\";<br>} ___ {<br>&nbsp;&nbsp;cout &lt;&lt; \"Good evening.\";<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword to specify a block of code to run if the <code class='w3-codespan'>if</code> condition is false.",
    options: ["elseif", "default", "switch", "else"],
    correct: [3]
  },
  {
    draganddroptext: "<code>int score = 40;<br>if (score &gt;= 50) {<br>&nbsp;&nbsp;cout &lt;&lt; \"Pass\";<br>} ___ {<br>&nbsp;&nbsp;cout &lt;&lt; \"Fail\";<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword so that \"Fail\" is printed when the condition in the <code class='w3-codespan'>if</code> is false.",
    options: ["elseif", "else", "break", "continue"],
    correct: [1]
  },
  {
    question: "What does the <code class='w3-codespan'>else</code> statement do?",
    options: [
      "Specifies a block of code to execute if the <code class='w3-codespan'>if</code> condition is false",
      "Specifies a new condition to check",
      "Ends the program",
      "Loops back to the start of the program"
    ],
    correct: 0
  },
  {
    question: "What will be the output of the following code if <code class='w3-codespan'>time = 15</code>?<br><code class='codeblock'>if (time &lt; 18) {<br>&nbsp;&nbsp;cout &lt;&lt; \"Good day.\";<br>} else {<br> &nbsp;&nbsp;cout &lt;&lt; \"Good evening.\";<br>}</code>",
    options: [
      "Good evening.",
      "Good day.",
      "Error",
      "No output"
    ],
    correct: 1
  },
  {
    question: "True or False:<br>The <code class='w3-codespan'>else</code> block is only executed if the <code class='w3-codespan'>if</code> condition is true.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_conditions3.htm"
  }
]
