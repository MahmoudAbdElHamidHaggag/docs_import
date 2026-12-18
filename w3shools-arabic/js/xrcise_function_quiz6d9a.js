qobjects = [
  {
    question: "What is returned in the <code class='w3-codespan'>text</code> variable?<br><code class='codeblock'>function sayHello() {<br>&nbsp;&nbsp;return \"Hello World\";<br>}<br><br>let text = sayHello();</code>",
    options: [
      "<code>sayHello</code>",
      "<code>\"Hello World\"</code>",
      "<code>undefined</code>"
    ],
    correct: 1
  },
  {
    question: "Which line calls the function?<br><code class='codeblock'>function test() {<br>&nbsp;&nbsp;return 5;<br>}<br><br>let x = test;<br>let y = test();</code>",
    options: [
      "<code>function test() { }</code>",
      "<code>let x = test;</code>",
      "<code>let y = test();</code>"
    ],
    correct: 2
  },
  {
    question: "In the function below, what are <code class='w3-codespan'>a</code> and <code class='w3-codespan'>b</code>?<br><code class='codeblock'>function multiply(a, b) {<br>&nbsp;&nbsp;return a * b;<br>}</code>",
    options: [
      "Arguments",
      "Parameters",
      "Return values"
    ],
    correct: 1
  },
  {
    question: "What is the value of <code class='w3-codespan'>x</code> in this example?<br><code class='codeblock'>function add(a, b) {<br>&nbsp;&nbsp;return a + b;<br>}<br><br>x = add(2, 3) * 10;</code>",
    options: [
      "<code>5</code>",
      "<code>10</code>",
      "<code>50</code>"
    ],
    correct: 2
  },
  {
    question: "What value is returned if a function has no <code class='w3-codespan'>return</code> statement?",
    options: [
      "<code>null</code>",
      "<code>false</code>",
      "<code>undefined</code>"
    ],
    correct: 2
  },
  {
    question: "Which type of function can be called before it is defined?",
    options: [
      "Function declaration",
      "Function expression",
      "Arrow function"
    ],
    correct: 0
  },
  {
    question: "Which arrow function is correct?",
    options: [
      "<code>const add = (a, b) =&gt; return a + b;</code>",
      "<code>const add = a, b =&gt; a + b;</code>",
      "<code>const add = (a, b) =&gt; a + b;</code>"
    ],
    correct: 2
  },
  {
    question: "What does <code class='w3-codespan'>this</code> refer to inside an object method?<br><code class='codeblock'>const person = {<br>&nbsp;&nbsp;name: \"John\",<br>&nbsp;&nbsp;getName: function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return this.name;<br>&nbsp;&nbsp;}<br>};</code>",
    options: [
      "The function itself",
      "The global object",
      "The object that owns the method"
    ],
    correct: 2
  },
  {
    question: "Why does this code not work as expected?<br><code class='codeblock'>const person = {<br>&nbsp;&nbsp;name: \"John\",<br>&nbsp;&nbsp;greet: () =&gt; this.name<br>};</code>",
    options: [
      "Arrow functions cannot return values",
      "Arrow functions do not have their own <code>this</code>",
      "The object syntax is wrong"
    ],
    correct: 1
  }
]
