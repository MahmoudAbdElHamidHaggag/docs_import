qobjects = [
  {
    question: "Which condition applies if isMember = true and hasCoupon = false?",
    options: [
      "if isMember && hasCoupon",
      "if !isMember && hasCoupon",
      "if isMember || hasCoupon"
    ],
    correct: 2
  },
  {
    draganddroptext: "let isMember = true, expired = false<br>if isMember && ___expired { print(\"Active member\") }",
    draganddropquestion: "Drag the operator that correctly negates expired:",
    options: [
      "!!",
      "!",
      "=="
    ],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_if_logical1.htm"
  }
]