qobjects = [
  {
    question: "What does <code class='w3-codespan'>hello()</code> return?<br><code class='codeblock'>async function hello() {<br>&nbsp;&nbsp;return \"Hello World!\";<br>}</code>",
    options: [
      "The string <code>\"Hello World!\"</code>",
      "A Promise",
      "<code>undefined</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_async_await1.htm"
  },
  {
    question: "In which order are the messages displayed?<br><code class='codeblock'>myDisplayer(\"Start\");<br><br>async function getData() {<br>&nbsp;&nbsp;await fetch(\"fetch.txt\");<br>&nbsp;&nbsp;myDisplayer(\"Done\");<br>}<br><br>getData();<br>myDisplayer(\"Continue\");</code>",
    options: [
      "Start, Done, Continue",
      "Done, Start, Continue",
      "Start, Continue, Done"
    ],
    correct: 2
  }
]
