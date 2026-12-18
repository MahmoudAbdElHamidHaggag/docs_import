qobjects = [
  {
    question: "What does <code class='w3-codespan'>person.getName()</code> return?<br><code class='codeblock'>const person = {<br>&nbsp;&nbsp;name: \"John\",<br>&nbsp;&nbsp;getName: function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return this.name;<br>&nbsp;&nbsp;}<br>};<br><br>person.getName();</code>",
    options: [
      "<code>\"John\"</code>",
      "<code>undefined</code>",
      "<code>\"person\"</code>"
    ],
    correct: 0
  },
  {
    question: "What is the value of <code class='w3-codespan'>this</code> when calling <code class='w3-codespan'>getName()</code> like this?<br><code class='codeblock'>const getName = person.getName;<br>getName();</code>",
    options: [
      "It is still the person object",
      "It depends on how the function is called",
      "It is always undefined"
    ],
    correct: 1
  },
  {
    question: "Which line correctly calls <code class='w3-codespan'>getName</code> with <code class='w3-codespan'>person</code> as <code class='w3-codespan'>this</code>?<br><code class='codeblock'>const person = { name: \"John\" };<br>function getName() { return this.name; }</code>",
    options: [
      "<code>getName(person)</code>",
      "<code>getName.call(person)</code>",
      "<code>getName.apply = person</code>"
    ],
    correct: 1
  },
  {
    question: "What is the main difference between <code class='w3-codespan'>call()</code> and <code class='w3-codespan'>apply()</code>?",
    options: [
      "<code>call()</code> returns a value, <code>apply()</code> does not",
      "<code>call()</code> takes arguments as a list, <code>apply()</code> takes arguments as an array",
      "<code>apply()</code> is faster than <code>call()</code>"
    ],
    correct: 1
  },
  {
    question: "What does this code return?<br><code class='codeblock'>function add(a, b) {<br>&nbsp;&nbsp;return a + b;<br>}<br><br>add.apply(null, [4, 5]);</code>",
    options: [
      "<code>9</code>",
      "<code>[4, 5]</code>",
      "<code>null</code>"
    ],
    correct: 0
  },
  {
    question: "What does <code class='w3-codespan'>bind()</code> do?",
    options: [
      "Calls a function immediately",
      "Creates a new function with a fixed <code>this</code> value",
      "Converts a function into an arrow function"
    ],
    correct: 1
  },
  {
    question: "What is stored in <code class='w3-codespan'>getJohn</code>?<br><code class='codeblock'>function greet() {<br>&nbsp;&nbsp;return \"Hello \" + this.name;<br>}<br><br>const person = { name: \"John\" };<br>const getJohn = greet.bind(person);</code>",
    options: [
      "The string <code>\"Hello John\"</code>",
      "A new function",
      "The <code>person</code> object"
    ],
    correct: 1
  },
  {
    question: "What does this code return on the second call?<br><code class='codeblock'>function counter() {<br>&nbsp;&nbsp;let count = 0;<br>&nbsp;&nbsp;return function() {<br>&nbsp;&nbsp;&nbsp;&nbsp;count++;<br>&nbsp;&nbsp;&nbsp;&nbsp;return count;<br>&nbsp;&nbsp;};<br>}<br><br>const c = counter();<br>c();<br>c();</code>",
    options: [
      "<code>1</code>",
      "<code>2</code>",
      "<code>0</code>"
    ],
    correct: 1
  },
  {
    question: "Which statement best describes a closure?",
    options: [
      "A function that runs immediately",
      "A function that remembers variables from its outer scope",
      "A function that always returns an object"
    ],
    correct: 1
  },
  {
    question: "What is the difference between passing a function and calling a function?<br><code class='codeblock'>function sayHello() { return \"Hello\"; }<br><br>function run(fn) { return fn(); }<br><br>run(sayHello);</code>",
    options: [
      "<code>sayHello</code> is passed, <code>sayHello()</code> is called",
      "<code>sayHello()</code> is passed, <code>sayHello</code> is called",
      "There is no difference"
    ],
    correct: 0
  },
  {
    question: "What is an IIFE used for?",
    options: [
      "To delay code execution",
      "To create a private scope",
      "To repeat code automatically"
    ],
    correct: 1
  }
]
