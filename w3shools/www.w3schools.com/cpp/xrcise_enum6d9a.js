qobjects = [
  {
    draganddroptext: "<code>___ Direction { NORTH, EAST, SOUTH, WEST };</code>",
    draganddropquestion: "Drag and drop the correct keyword to create an enum.",
    options: ["const", "constant", "enumeration", "enum"],
    correct: [3]
  },
  {
    draganddroptext: "<code>enum Level { LOW, MEDIUM, HIGH };<br>___ myVar = ___;</code>",
    draganddropquestion: "Drag and drop the correct enum name and constant to assign <code class='w3-codespan'>MEDIUM</code> to <code class='w3-codespan'>myVar</code>.",
    options: ["LOW", "MEDIUM", "Level", "myVar", "HIGH"],
    correct: [2,1]
  },
  {
    question: "What is an enum in C++?",
    options: [
      "A data type for decimal numbers",
      "A type that represents a group of constants",
      "A type that holds an array of strings",
      "A structure used to store boolean values"
    ],
    correct: 1
  },
  {
    question: "True or False:<br>The first item in an enum has a default value of 0.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_enums1.htm"
  },
  {
    question: "What will be the output of the following code?<br><code class='codeblock'>enum Level { LOW = 10, MEDIUM, HIGH };<br>cout &lt;&lt; HIGH;</code>",
    options: [
      "12",
      "10",
      "1",
      "11"
    ],
    correct: 0
  }
]
