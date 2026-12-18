qobjects = [
  {
    question: "A <code class='w3-codespan'>fetch()</code> request fails because the file path is wrong. Where in the developer tools can you see that the request failed?",
    options: [
      "In the Watch panel",
      "In the Network tab",
      "In the Scope panel"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_debugging_async1.htm"
  },
  {
    question: "Which statement do you use to catch errors inside an async function?",
    options: [
      "<code>if...else</code>",
      "<code>switch</code>",
      "<code>try...catch</code>",
      "<code>for...of</code>"
    ],
    correct: 2
  },
  {
    question: "What is wrong with this function?<br><code class='codeblock'>function getData() {<br>&nbsp;&nbsp;fetch(\"data.json\")<br>&nbsp;&nbsp;.then(response =&gt; response.json());<br>}</code>",
    options: [
      "The promise is not returned",
      "<code>fetch()</code> cannot be used inside a function",
      "<code>response.json()</code> must be called two times"
    ],
    correct: 0
  }
]
