qobjects = [
  {
    question: "What does the word <b>async</b> mean?",
    options: [
      "One line at a time",
      "Very fast",
      "Not at the same time",
      "On many processors"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code class='codeblock'>function myFirst() {<br>&nbsp;&nbsp;myDisplayer(\"Hello\");<br>}<br>function mySecond() {<br>&nbsp;&nbsp;myDisplayer(\"Goodbye\");<br>}<br><br>___();<br>___();</code>",
    draganddropquestion: "JavaScript functions are executed in the sequence they are called. Call the functions so that \"Goodbye\" is displayed first, then \"Hello\".",
    options: [
      "<code>myFirst</code>",
      "<code>setTimeout</code>",
      "<code>mySecond</code>",
      "<code>function</code>",
      "<code>myDisplayer</code>"
    ],
    correct: [2, 0]
  },
  {
    question: "A long-running task, like the <code class='w3-codespan'>wait()</code> function on this page, is running. What happens if the user clicks a button?",
    options: [
      "The browser cannot respond to the click until the task finishes",
      "JavaScript stops the task and handles the click",
      "The task moves to the background automatically"
    ],
    correct: 0
  }
]
