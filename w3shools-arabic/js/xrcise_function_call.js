qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>text</code>?<br><code class='codeblock'>function greet(greeting) {<br>&nbsp;&nbsp;return greeting + \" \" + this.name;<br>}<br>const person = { name: \"Anna\" };<br>let text = greet.call(person, \"Hi\");</code>",
    options: [
      "<code>\"Hi undefined\"</code>",
      "<code>\"Anna Hi\"</code>",
      "<code>\"Hi Anna\"</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_function_call1.htm"
  },
  {
    question: "The <code class='w3-codespan'>fullName</code> method has two parameters: <code class='w3-codespan'>city</code> and <code class='w3-codespan'>country</code>. Which line passes the arguments correctly with <code class='w3-codespan'>call()</code>?",
    options: [
      "<code>person.fullName.call(person1, \"Oslo\", \"Norway\");</code>",
      "<code>person.fullName.call(person1, [\"Oslo\", \"Norway\"]);</code>",
      "<code>person.fullName.call(\"Oslo\", \"Norway\", person1);</code>"
    ],
    correct: 0
  },
  {
    question: "What is the main difference between <code class='w3-codespan'>call()</code> and a normal function call?",
    options: [
      "<code>call()</code> runs the function faster",
      "<code>call()</code> lets you choose the object that <code>this</code> refers to",
      "<code>call()</code> can only be used with arrow functions"
    ],
    correct: 1
  }
]
