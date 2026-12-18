qobjects = [
  {
    draganddroptext: "<code>SELECT * FROM Customers<br>WHERE City ___ '___ondon';</code>",
    draganddropquestion: "Drag and drop the correct parts to select the customers in a city that is any one character, followed by ondon:",
    options: [
      "<code>=</code>",
      "<code>%</code>",
      "<code>GLOB</code>",
      "<code>LIKE</code>",
      "<code>*</code>",
      "<code>_</code>"
    ],
    correct: [3, 5]
  },
  {
    question: "Which wildcard means zero, one or many characters in a LIKE pattern?",
    options: [
      "_",
      "*",
      "%"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_wildcards1.htm"
  }
]
