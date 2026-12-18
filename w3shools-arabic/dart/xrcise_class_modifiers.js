qobjects = [
  {
    question: "Which modifier lets other libraries implement a class, but not extend it?",
    options: [
      "<code>base</code>",
      "<code>final</code>",
      "<code>interface</code>",
      "<code>mixin</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_class_modifiers1.htm"
  },
  {
    draganddroptext: "<code>___ class Car extends Vehicle {}</code>",
    draganddropquestion: "Vehicle is a base class in the same file. Choose a modifier so that this code compiles.",
    options: [
      "base",
      "interface",
      "mixin",
      "abstract"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Most class modifiers limit what code can do with your class. Which code do they limit?",
    options: [
      "Only code in the same file",
      "Code in other libraries",
      "Only code inside <code>main()</code>",
      "No code, they are only comments"
    ],
    correct: 1
  }
];
