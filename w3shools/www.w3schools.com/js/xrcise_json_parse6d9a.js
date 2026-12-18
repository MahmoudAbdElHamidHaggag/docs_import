qobjects = [
  {
    question: "What happens when you call <code class='w3-codespan'>JSON.parse(\"{name:'John'}\")</code>?",
    options: [
      "It returns <code>null</code>",
      "It returns an empty object",
      "It throws a <code>SyntaxError</code>",
      "It returns <code>{name:'John'}</code> unchanged"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_json_parse1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>person.city</code> after this code runs?<br><code class='codeblock'>const text = '{\"name\":\"John\",\"city\":\"Oslo\"}';<br><br>const person = JSON.parse(text, function(key, value) {<br>&nbsp;&nbsp;if (key == \"city\") {<br>&nbsp;&nbsp;&nbsp;&nbsp;return undefined;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;return value;<br>});</code>",
    options: [
      "<code>\"Oslo\"</code>",
      "<code>undefined</code>",
      "<code>null</code>",
      "<code>\"\"</code>"
    ],
    correct: 1
  }
]
