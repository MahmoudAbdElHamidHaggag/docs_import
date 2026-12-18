qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>text</code> after this code runs?<br><code class='codeblock'>const person = {name: \"John\", age: undefined};<br>let text = JSON.stringify(person);</code>",
    options: [
      "<code>{\"name\":\"John\",\"age\":undefined}</code>",
      "<code>{\"name\":\"John\",\"age\":null}</code>",
      "<code>{\"name\":\"John\",\"age\":\"\"}</code>",
      "<code>{\"name\":\"John\"}</code>"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_js_json_stringify1.htm"
  },
  {
    question: "What does the number <code class='w3-codespan'>2</code> do in <code class='w3-codespan'>JSON.stringify(person, null, 2)</code>?",
    options: [
      "It indents each level with two spaces",
      "It keeps only the first two properties",
      "It repeats the JSON text two times",
      "It rounds all numbers to two decimals"
    ],
    correct: 0
  }
]
