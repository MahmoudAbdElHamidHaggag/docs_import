qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>text</code>?<br><code class='codeblock'>const person1 = {<br>&nbsp;&nbsp;name: \"John\",<br>&nbsp;&nbsp;hello: function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return \"Hello \" + this.name;<br>&nbsp;&nbsp;}<br>};<br><br>const person2 = {<br>&nbsp;&nbsp;name: \"Anna\",<br>&nbsp;&nbsp;hello: function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return \"Hello \" + this.name;<br>&nbsp;&nbsp;}<br>};<br><br>let text = person2.hello();</code>",
    options: [
      "<code>\"Hello John\"</code>",
      "<code>\"Hello Anna\"</code>",
      "<code>\"Hello undefined\"</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_object_this1.htm"
  },
  {
    question: "In a browser, what does <code class='w3-codespan'>this</code> refer to when it is used alone (not inside a function or an object)?",
    options: [
      "The global <code>window</code> object",
      "The <code>document</code> object",
      "An empty object",
      "The <code>body</code> element"
    ],
    correct: 0
  }
]
