qobjects = [
{
  draganddroptext: "<code>void greet(string ___) {<br>&nbsp;&nbsp;cout &lt;&lt; \"Hello, \" &lt;&lt; name;<br>}<br><br>int main() {<br>&nbsp;&nbsp;greet(\"Jenny\");<br>&nbsp;&nbsp;return 0;<br>}</code>",
  draganddropquestion: "Drag and drop the correct parameter name to complete the function definition.",
  options: ["Jenny", "\"Jenny\"", "name", "greet"],
  correct: [2]
},
  {
    question: "What is a parameter in a C++ function?",
    options: [
      "A variable inside the function that receives data",
      "The function name",
      "The return type of the function",
      "A fixed value that cannot change"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_functions3.htm"
  },
  {
    question: "True or False:<br>Multiple parameters can be added to a function by separating them with commas.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "Which of the following correctly declares a function with two parameters?",
    options: [
      "<code class='w3-codespan'>void myFunction(string name, int age)</code>",
      "<code class='w3-codespan'>void myFunction(name, age)</code>",
      "<code class='w3-codespan'>void myFunction(string name int age)</code>",
      "<code class='w3-codespan'>void myFunction(string, int)</code>"
    ],
    correct: 0
  },
  {
    question: "What will be the output of <code class='w3-codespan'>myFunction(\"Alice\");</code> if <code class='w3-codespan'>myFunction</code> takes <code class='w3-codespan'>fname</code> as a parameter and prints <code class='w3-codespan'>fname + \" Doe\"</code>?",
    options: [
      "Alice Doe",
      "Alice",
      "Doe Alice",
      "Alice Ref"
    ],
    correct: 0
  }
]
