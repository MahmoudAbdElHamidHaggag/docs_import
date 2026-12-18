qobjects = [
  {
    question: "How do you call the named constructor <code>origin</code> of the class <code>Point</code>?",
    options: [
      "<code>Point(origin)</code>",
      "<code>origin.Point()</code>",
      "<code>Point.origin()</code>",
      "<code>Point-&gt;origin()</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_named_constructors1.htm"
  },
  {
    draganddroptext: "<code>Car.newModel(String brand) : ___(brand, 2026);</code>",
    draganddropquestion: "Complete the code so the named constructor redirects to the main constructor.",
    options: [
      "this",
      "super",
      "Car.new",
      "return"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Which is true about a redirecting constructor?",
    options: [
      "It must have a body",
      "It can only be used once",
      "It cannot have a body",
      "It must be a const constructor"
    ],
    correct: 2
  }
];
