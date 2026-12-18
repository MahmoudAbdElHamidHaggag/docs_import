qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>result</code>?<br><code class='codeblock'>const id1 = Symbol(\"id\");<br>const id2 = Symbol(\"id\");<br>let result = (id1 === id2);</code>",
    options: [
      "<code>true</code>",
      "<code>false</code>",
      "<code>\"id\"</code>",
      "<code>undefined</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_datatypes_symbol1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>type</code>?<br><code class='codeblock'>const id = Symbol(\"id\");<br>let type = typeof id;</code>",
    options: [
      "<code>\"object\"</code>",
      "<code>\"string\"</code>",
      "<code>\"symbol\"</code>",
      "<code>\"id\"</code>"
    ],
    correct: 2
  },
  {
    question: "What is the value of <code class='w3-codespan'>text</code>?<br><code class='codeblock'>const id = Symbol(\"id\");<br>const person = {name: \"John\"};<br>person[id] = 123;<br>let text = JSON.stringify(person);</code>",
    options: [
      "<code>{\"name\":\"John\"}</code>",
      "<code>{\"name\":\"John\",\"id\":123}</code>",
      "<code>{\"name\":\"John\",\"Symbol(id)\":123}</code>",
      "<code>{}</code>"
    ],
    correct: 0
  }
]
