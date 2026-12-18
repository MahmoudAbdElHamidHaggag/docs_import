qobjects = [
  {
    question: "Which Proxy trap runs when your code reads a property, like <code class='w3-codespan'>proxy.name</code>?",
    options: [
      "<code>get</code>",
      "<code>set</code>",
      "<code>has</code>",
      "<code>construct</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_js_meta_proxy1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>text</code>?<br><code class='codeblock'>const person = {first: \"John\", last: \"Doe\"};<br><br>const virtual = new Proxy(person, {<br>&nbsp;&nbsp;get(target, prop) {<br>&nbsp;&nbsp;&nbsp;&nbsp;if (prop === \"fullName\") {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return target.first + \" \" + target.last;<br>&nbsp;&nbsp;&nbsp;&nbsp;}<br>&nbsp;&nbsp;&nbsp;&nbsp;return Reflect.get(target, prop);<br>&nbsp;&nbsp;}<br>});<br><br>let text = virtual.fullName;</code>",
    options: [
      "<code>undefined</code>",
      "<code>\"fullName\"</code>",
      "<code>\"John Doe\"</code>",
      "An error"
    ],
    correct: 2
  }
]
