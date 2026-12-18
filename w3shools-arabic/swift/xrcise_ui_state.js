qobjects = [
  {
    question: "Which property wrapper stores view-local mutable state?",
    options: [
      "@State",
      "@Binding",
      "@ObservedObject"
    ],
    correct: 0
  },
  {
    draganddroptext: "struct C { @State var count = 0 <br> var body: some View { Button(\"Go\") { ___ += 1 } } }",
    draganddropquestion: "Increment the state property:",
    options: [
      "count",
      "self",
      "state"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_ui_state1.htm"
  }
]