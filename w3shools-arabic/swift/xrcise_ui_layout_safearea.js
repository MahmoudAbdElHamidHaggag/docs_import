qobjects = [
  {
    question: "Which modifier lets content extend under system bars?",
    options: [
      ".ignoresSafeArea()",
      ".safeAreaInset(...)",
      ".padding(...)"
    ],
    correct: 0
  },
  {
    draganddroptext: "ZStack { Text(\"Content\") }.___(edge: .bottom) { Text(\"Toolbar\") }",
    draganddropquestion: "Complete the modifier to insert UI at the bottom edge:",
    options: [
      "safeAreaInset",
      "ignoresSafeArea",
      "overlay"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_ui_layout_safearea1.htm"
  }
]