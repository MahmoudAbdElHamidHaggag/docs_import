qobjects = [
  {
    draganddroptext: "<code>int myInt = 9;<br>double myDouble = ___;</code>",
    draganddropquestion: "Drag and drop the correct value to show widening casting (automatic type conversion).",
    options: ["myInt", "(int) myInt", "double", "String"],
    correct: [0]
  },
  {
    draganddroptext: "<code>double myDouble = 9.78;<br>int myInt = ___ myDouble;</code>",
    draganddropquestion: "Drag and drop the correct syntax to perform narrowing casting (manual).",
    options: ["(int)", "(i)", "int()", "(Int)"],
    correct: [0]
  },
  {
    question: "What is Type Casting?",
    options: [
      "When you accidentally uses the wrong data type.",      
      "When you assign a value of one primitive data type to another type.",
      "A concept that occurs when you are using constant variables."
    ],
    correct: 1
  },
  {
    question: "Passing a smaller size type to a larger size type, is called:",
    options: [
      "Widening Casting",      
      "Narrowing Casting",
      "Manual Casting"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>Narrowing casting must be done manually",
    options: [
      "True",      
      "False"
    ],
    correct: 0
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>double myDouble = 5.99d;</code><br><code class='codeblock'>int myInt = (int) myDouble;</code><br><code class='codeblock'>System.out.println(myInt);</code>",
    options: [
      "Error",      
      "5.99",
      "5",
      "5.9"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_data_types3.htm"
  }
]