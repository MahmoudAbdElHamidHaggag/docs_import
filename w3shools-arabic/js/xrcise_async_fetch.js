qobjects = [
  {
    question: "What does the <code class='w3-codespan'>fetch()</code> method return?",
    options: [
      "The text of the downloaded file",
      "A Promise that resolves to a Response object",
      "A JavaScript object with the JSON data",
      "<code>undefined</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_async_fetch1.htm"
  },
  {
    question: "When does this code throw an error?<br><code class='codeblock'>const response = await fetch(file);<br>if (!response.ok) {<br>&nbsp;&nbsp;throw new Error(response.status + \" \" + response.statusText);<br>}</code>",
    options: [
      "Every time the code runs",
      "Never, because <code>fetch()</code> rejects the Promise first",
      "When the server answers with an HTTP error, like 404 (Not Found)"
    ],
    correct: 2
  }
]
