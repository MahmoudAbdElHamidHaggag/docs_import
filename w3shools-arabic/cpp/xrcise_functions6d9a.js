qobjects = [
  {
    draganddroptext: "<code>___ greet() {<br>&nbsp;&nbsp;cout &lt;&lt; \"Hello!\";<br>}</code>",
    draganddropquestion: "Drag and drop the correct return type so this function takes no parameters and returns nothing.",
    options: ["void", "int", "string", "return"],
    correct: [0]
  },
  {
    draganddroptext: "<code>void greet() {<br>&nbsp;&nbsp;cout &lt;&lt; \"Hello!\";<br>}<br><br>int main() {<br>&nbsp;&nbsp;___;<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct function call to execute <code class='w3-codespan'>greet</code> inside <code class='w3-codespan'>main</code>.",
    options: ["return", "void greet()", "greet;", "greet()"],
    correct: [3]
  },
  {
    question: "What is a function in C++?",
    options: [
      "A loop that runs indefinitely",
      "A data type for integers",
      "A pointer variable",
      "A block of code that runs only when called"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_functions1.htm"
  },
  {
    fillintheblanks: "exercise_functions2.htm"
  },
  {
    question: "Which syntax correctly declares a function that returns nothing and takes no parameters?",
    options: [
      "<code class='w3-codespan'>myFunction() void { /* code */ }</code>",
      "<code class='w3-codespan'>void myFunction() { /* code */ }</code>",
      "<code class='w3-codespan'>function myFunction { /* code */ }</code>",
      "<code class='w3-codespan'>void myFunction { /* code */ }</code>"
    ],
    correct: 1
  }
]
