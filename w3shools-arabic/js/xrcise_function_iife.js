qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>result</code>?<br><code class='codeblock'>let result = (function () {<br>&nbsp;&nbsp;return 5 * 4;<br>})();</code>",
    options: [
      "<code>undefined</code>",
      "<code>20</code>",
      "A function"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_function_iife1.htm"
  },
  {
    question: "What happens when this code runs?<br><code class='codeblock'>(function () {<br>&nbsp;&nbsp;let hidden = 42;<br>})();<br><br>let result = hidden;</code>",
    options: [
      "<code>result</code> becomes 42",
      "<code>result</code> becomes <code>undefined</code>",
      "An error, because <code>hidden</code> is not defined outside the IIFE"
    ],
    correct: 2
  },
  {
    question: "Which line is a correct arrow function IIFE?",
    options: [
      "<code>(() =&gt; { let x = 1; })();</code>",
      "<code>() =&gt; { let x = 1; }();</code>",
      "<code>(() =&gt; { let x = 1; });</code>"
    ],
    correct: 0
  },
  {
    question: "Why were IIFEs commonly used before JavaScript modules existed?",
    options: [
      "To make code run faster",
      "To create a private scope and avoid global variable conflicts",
      "To load files from a server"
    ],
    correct: 1
  }
]
