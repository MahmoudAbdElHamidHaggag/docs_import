qobjects = [
  {
    question: "Which method prevents any changes to an object (no modification, addition or deletion of properties)?",
    options: [
      "<code>Object.seal()</code>",
      "<code>Object.preventExtensions()</code>",
      "<code>Object.isFrozen()</code>",
      "<code>Object.freeze()</code>"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_js_object_protection1.htm"
  },
  {
    question: "What is the value of <code class='w3-codespan'>answer</code> after this code runs?<br><code class='codeblock'>const person = {firstName:\"John\", lastName:\"Doe\"};<br><br>Object.preventExtensions(person);<br><br>let answer = Object.isExtensible(person);</code>",
    options: [
      "<code>true</code>",
      "<code>false</code>",
      "<code>undefined</code>"
    ],
    correct: 1
  }
]
