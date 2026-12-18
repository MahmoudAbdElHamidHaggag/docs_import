qobjects = [
  {
    draganddroptext: "<code>struct Person {<br>&nbsp;&nbsp;string name;<br>&nbsp;&nbsp;___ ___;<br>};</code>",
    draganddropquestion: "Drag and drop the correct keyword to define an integer member named <code class='w3-codespan'>age</code> in the structure.",
    options: ["age", "num", "int", "double", "string", "count", "value"],
    correct: [2, 0]
  },
  {
    draganddroptext: "<code>struct Person {<br>&nbsp;&nbsp;string name;<br>&nbsp;&nbsp;int age;<br>};<br><br>Person p1;<br>p1.___ = 25;</code>",
    draganddropquestion: "Drag and drop the correct member name to store the value <code class='w3-codespan'>25</code> in <code class='w3-codespan'>p1</code>.",
    options: ["age", "name", "value", "number"],
    correct: [0]
  },
  {
    question: "What is a structure (or struct) in C++?",
    options: [
      "An array of integers",
      "A function that performs calculations",
      "A way to group related variables of different data types",
      "A data type that stores only strings"
    ],
    correct: 2
  },
  {
    question: "True or False:<br>Structures in C++ can contain variables of different data types.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "Which syntax correctly accesses a structure member?",
    options: [
      "<code class='w3-codespan'>myStructure.myNum</code>",
      "<code class='w3-codespan'>myStructure[myNum]</code>",
      "<code class='w3-codespan'>myStructure(myNum)</code>",
      "<code class='w3-codespan'>myStructure:myNum</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_structs1.htm"
  }
]
