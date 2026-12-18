qobjects = [
  {
    draganddroptext: "<code>void myFunction() {<br>&nbsp;&nbsp;int ___ = 5;<br>&nbsp;&nbsp;cout &lt;&lt; x;<br>}</code>",
    draganddropquestion: "Drag and drop the correct variable name to declare a local variable inside <code class='w3-codespan'>myFunction</code> and print it.",
    options: ["local", "x", "globalX", "main", "cout"],
    correct: [1]
  },
  {
    draganddroptext: "<code>int score = 100; // global variable<br><br>void printScore() {<br>&nbsp;&nbsp;cout &lt;&lt; ___;<br>}</code>",
    draganddropquestion: "Drag and drop the correct variable name to access the global variable inside <code class='w3-codespan'>printScore</code>.",
    options: ["points", "score", "x", "main"],
    correct: [1]
  },
  {
    question: "What is a local variable in C++?",
    options: [
      "A variable that can be accessed from any function",
      "A variable that stores local time",
      "A variable that is created globally",
      "A variable that can only be accessed within the function it was declared"
    ],
    correct: 3
  },
  {
    question: "In the following code example, what is <code class='w3-codespan'>x</code>? <br><code class='codeblock'>void myFunction() {<br>&nbsp;&nbsp;int x = 5;<br>&nbsp;&nbsp;cout &lt;&lt; x;<br>}<br><br>int main() {<br>&nbsp;&nbsp;myFunction();<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "A local variable",
      "A global variable"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>A global variable can be accessed from within any function in C++.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "What is a key reason to prefer using local variables over global variables?",
    options: [
      "They make code easier to maintain",
      "They also store the time and date of processes",
      "They cannot be modified"
    ],
    correct: 0
  }
]
