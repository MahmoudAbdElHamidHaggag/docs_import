qobjects = [
  {
    draganddroptext: "<code>int values[3] = {10, 20, 30};<br>for (___ i : values) {<br>&nbsp;&nbsp;cout &lt;&lt; i &lt;&lt; \" \";<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword to declare the type of <code class='w3-codespan'>i</code> in this for-each loop.",
    options: ["string", "int", "char", "auto"],
    correct: [1]
  },
  {
    question: "What will be the output of the following code?<br><code class='codeblock'>int values[3] = {10, 20, 30};<br>for (int i : values) {<br>&nbsp;&nbsp;cout &lt;&lt; i &lt;&lt; \" \";<br>}</code>",
    options: [
      "10 20 30",
      "0 1 2",
      "10 30 20",
      "No output"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>You can use a for-each loop to loop through elements in a switch statement.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_foreach1.htm"
  }
]
