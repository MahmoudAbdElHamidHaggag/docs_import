qobjects = [
  {
    question: "What does <code>Size.large.index</code> return for <code>enum Size { small, medium, large }</code>?",
    options: [
      "<code>2</code>",
      "<code>3</code>",
      "<code>1</code>",
      "<code>'large'</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_enums1.htm"
  },
  {
    draganddroptext: "<code>for (var day in Day.___) { print(day.name); }</code>",
    draganddropquestion: "Complete the code to loop through all values of the enum.",
    options: [
      "items",
      "values",
      "all",
      "list"
    ],
    correct: [
      1
    ]
  },
  {
    question: "What happens if a <code>switch</code> on an enum does not handle every value (and has no default case)?",
    options: [
      "The missing values are ignored",
      "Dart adds the missing cases for you",
      "You get an error",
      "The program prints a warning and continues"
    ],
    correct: 2
  }
];
