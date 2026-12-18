qobjects = [
  {
    draganddroptext: "<code>void myFunction(string fname, int age) {<br>&nbsp;&nbsp;cout &lt;&lt; fname &lt;&lt; \" is \" &lt;&lt; age;<br>}<br><br>int main() {<br>&nbsp;&nbsp;myFunction(___, ___);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct arguments (in order) to call <code class='w3-codespan'>myFunction</code> with a <code class='w3-codespan'>string</code> then an <code class='w3-codespan'>int</code>.",
    options: ["myFunction", "\"Jenny\"", "22", "fname", "age"],
    correct: [1, 2]
  },
  {
    question: "True or False:<br>A function can accept different types of parameters, such as <code class='w3-codespan'>string</code> and <code class='w3-codespan'>int</code>.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "What must be true about the arguments in a function call with multiple parameters?",
    options: [
      "They can be in any order",
      "They must match the parameters in number and order",
      "Arguments must all be integers"
    ],
    correct: 1
  },
  {
    question: "Which line correctly calls a function <code class='w3-codespan'>myFunction</code> with parameters <code class='w3-codespan'>string fname</code> and <code class='w3-codespan'>int age</code>?",
    options: [
      "<code class='w3-codespan'>myFunction(\"Liam\", 3);</code>",
      "<code class='w3-codespan'>myFunction(fname = Liam, age = 3);</code>",
      "<code class='w3-codespan'>myFunction(\"Liam\" 3);</code>",
      "<code class='w3-codespan'>myFunction(Liam, age: 3);</code>"
    ],
    correct: 0
  }
]
