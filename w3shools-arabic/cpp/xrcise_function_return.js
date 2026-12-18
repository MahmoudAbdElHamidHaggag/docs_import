qobjects = [
  {
    draganddroptext: "<code>___ addFive(int x) {<br>&nbsp;&nbsp;return 5 + x;<br>}</code>",
    draganddropquestion: "Drag and drop the correct return type to declare a function that returns an integer.",
    options: ["void", "int", "string", "return"],
    correct: [1]
  },
  {
    draganddroptext: "<code>int addFive(int x) {<br>&nbsp;&nbsp;return 5 + x;<br>}<br><br>int main() {<br>&nbsp;&nbsp;cout &lt;&lt; ___(4);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct function name to call the function above with the value <code class='w3-codespan'>4</code>.",
    options: ["return", "void", "addFive", "myFunction"],
    correct: [2]
  },
  {
    question: "What does the <code class='w3-codespan'>void</code> keyword indicate in a function?",
    options: [
      "The function does not return a value",
      "The function returns an integer",
      "The function returns a string",
      "The function has no parameters"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>A function can return a value by using the <code class='w3-codespan'>return</code> keyword with the data type specified.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_functions4.htm"
  },
  {
    question: "How would you declare a function that returns an integer?",
    options: [
      "<code class='w3-codespan'>int myFunction(int x)</code>",
      "<code class='w3-codespan'>void myFunction(int x)</code>",
      "<code class='w3-codespan'>string myFunction(int x)</code>",
      "<code class='w3-codespan'>myFunction int(int x)</code>"
    ],
    correct: 0
  },
  {
    question: "What is the output of <code class='w3-codespan'>cout &lt;&lt; myFunction(4);</code><br> if <code class='w3-codespan'>myFunction(int x)</code> returns <code class='w3-codespan'>5 + x</code>?",
    options: [
      "9",
      "4",
      "5",
      "20"
    ],
    correct: 0
  }
]
