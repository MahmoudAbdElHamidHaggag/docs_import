qobjects = [
  {
    question: "Which binding syntax sets a DOM/property value from the component?",
    options: [
      "[prop] (property binding)",
      "{{ }} (interpolation)",
      "(event) (event binding)"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>&lt;input [value]=\"name\" ___ \"name = $any($event.target).value\"&gt;</code>",
    draganddropquestion: "Choose the event binding to update the name as the user types:",
    options: [
      "<code>(input)</code>",
      "<code>(change)</code>",
      "<code>(click)</code>"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_data_binding1.htm"
  }
]
