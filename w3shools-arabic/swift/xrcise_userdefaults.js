qobjects = [
  {
    question: "Which API stores small preferences like flags or last-used values?",
    options: [
      "Keychain",
      "Core Data",
      "UserDefaults"
    ],
    correct: 2
  },
  {
    draganddroptext: "let d = UserDefaults.standard; d.set(true, forKey: \"hasOnboarded\"); d.___(forKey: \"hasOnboarded\")",
    draganddropquestion: "Fill in the method to read a Bool from UserDefaults:",
    options: [
      "bool",
      "getBool",
      "readBool"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_userdefaults1.htm"
  }
]
