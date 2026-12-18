qobjects = [
  {
    question: "What does metaprogramming mean, in simple words?",
    options: [
      "Code that only works with numbers",
      "Code that runs before the page loads",
      "Code that handles code"
    ],
    correct: 2
  },
  {
    question: "What is the value of <code class='w3-codespan'>name</code> after this code runs?<br><code class='codeblock'>const person = {name: \"John\", age: 41};<br><br>Object.defineProperty(person, \"name\", {<br>&nbsp;&nbsp;get() { return \"secret\"; }<br>});<br><br>let name = person.name;</code>",
    options: [
      "<code>\"John\"</code>",
      "<code>\"secret\"</code>",
      "<code>undefined</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_meta_programming1.htm"
  }
]
