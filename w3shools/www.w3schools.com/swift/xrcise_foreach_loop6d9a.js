qobjects = [
  {
    question: "Which prints index and value for [\"A\",\"B\",\"C\"]?",
    options: [
      "items.forEach { print($0) }",
      "items.enumerated().forEach { print(\"\\($0.offset): \\($0.element)\") }",
      "items.forEach { print(index, $0) }"
    ],
    correct: 1
  },
  {
    draganddroptext: "[\"A\",\"B\",\"C\"].forEach { print(___) }",
    draganddropquestion: "Drag the expression that prints each element:",
    options: [
      "$0",
      "$0.element",
      "$0.offset"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_foreach_loop1.htm"
  }
]