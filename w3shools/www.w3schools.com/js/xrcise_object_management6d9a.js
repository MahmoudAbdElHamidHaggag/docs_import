qobjects = [
  {
    question: "What does this code do?<br><code class='codeblock'>const person = {firstName:\"John\", lastName:\"Doe\"};<br><br>Object.defineProperty(person, \"year\", {value:\"2008\"});</code>",
    options: [
      "It creates a new object named <code>year</code>",
      "It deletes the <code>year</code> property",
      "It adds a new property <code>year</code> to <code>person</code>",
      "It changes the <code>firstName</code> property to <code>\"2008\"</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_object_management1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>names</code> after this code runs?<br><code class='codeblock'>const person = {firstName:\"John\", lastName:\"Doe\", language:\"EN\"};<br><br>Object.defineProperty(person, \"language\", {enumerable:false});<br><br>let names = Object.keys(person);</code>",
    options: [
      "<code>[\"firstName\", \"lastName\"]</code>",
      "<code>[\"firstName\", \"lastName\", \"language\"]</code>",
      "<code>[\"language\"]</code>",
      "<code>[]</code>"
    ],
    correct: 0
  }
]
