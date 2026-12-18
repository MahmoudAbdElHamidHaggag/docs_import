qobjects = [
  {
    question: "What is stored in <code class='w3-codespan'>text</code>?<br><code class='codeblock'>function sayHello() {<br>&nbsp;&nbsp;return \"Hello World\";<br>}<br><br>let text = sayHello;</code>",
    options: [
      "The string <code>\"Hello World\"</code>",
      "<code>undefined</code>",
      "The function itself"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_function_invocation1.htm"
  },
  {
    question: "When is the function <code class='w3-codespan'>showHello()</code> invoked?<br><code class='codeblock'>&lt;button onclick=\"showHello()\"&gt;Click Me&lt;/button&gt;</code>",
    options: [
      "When the page has loaded",
      "When the user clicks the button",
      "Every second"
    ],
    correct: 1
  },
  {
    question: "Which line calls the function and stores the text it returns in <code class='w3-codespan'>text</code>?",
    options: [
      "<code>let text = sayHello;</code>",
      "<code>let text = sayHello();</code>",
      "<code>let text = function sayHello;</code>"
    ],
    correct: 1
  }
]
