qobjects = [
  {
    question: "Which initializer must call another initializer in the same type?",
    options: [
      "designated",
      "convenience",
      "failable"
    ],
    correct: 1
  },
  {
    draganddroptext: "struct Email { init?(_ s: String) { if s.contains(\"@\") { ... } else { return ___ } } }",
    draganddropquestion: "Fill in the keyword used to indicate failure in a failable initializer:",
    options: [
      "nil",
      "throw",
      "fail"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_initializers1.htm"
  }
]
