qobjects = [
  {
    draganddroptext: "<code>int ___ = 10;<br>System.out.println(myVar);</code>",
    draganddropquestion: "Drag and drop the correct variable name to replace the blank so the code compiles.",
    options: ["int", "10", "myVar", "System"],
    correct: [2]
  },
  {
    draganddroptext: "<code>int myNum = 5;<br>int ___ = 10; // Illegal - same name used twice</code>",
    draganddropquestion: "Drag and drop the identifier that makes this code invalid because it duplicates the first variable name.",
    options: ["myNum", "myVar", "num", "x"],
    correct: [0]
  },
  {
    question: "Which is NOT a legal variable name?",
    options: [
      "int myInteger = 20;",
      "int int = 20;",      
      "int myNum = 20;",
      "int num = 20;"
    ],
    correct: 1
  },
  {
    question: "True or False:<br>All Java variables must be identified with unique names.",
    options: [
      "True",      
      "False"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_variables2.htm"
  }
]
