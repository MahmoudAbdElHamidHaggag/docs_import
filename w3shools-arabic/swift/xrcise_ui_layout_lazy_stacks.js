qobjects = [
  {
    question: "Which view lazily renders a vertical stack inside a scroll view?",
    options: [
      "LazyVStack",
      "VStack",
      "List"
    ],
    correct: 0
  },
  {
    draganddroptext: "ScrollView(.horizontal) { ___ { ForEach(1...100, id: \\.self) { Text(\"Item\") } } }",
    draganddropquestion: "Insert the lazy horizontal stack:",
    options: [
      "LazyHStack",
      "HStack",
      "VStack"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_ui_layout_lazy_stacks1.htm"
  }
]