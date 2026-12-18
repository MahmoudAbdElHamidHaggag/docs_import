qobjects = [
  {
    question: "Where must the direct subclasses of a sealed class be written?",
    options: [
      "In the same file (library) as the sealed class",
      "In any file of the program",
      "In a separate file",
      "Inside the curly brackets of the sealed class"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_sealed_classes1.htm"
  },
  {
    draganddroptext: "<code>___ c =&gt; 3.14 * c.radius * c.radius,</code>",
    draganddropquestion: "Complete the switch case so it matches a Circle and puts it in the variable c.",
    options: [
      "Shape",
      "case",
      "Circle",
      "sealed"
    ],
    correct: [
      2
    ]
  },
  {
    question: "Can you create an object of a sealed class directly, like <code>Shape()</code>?",
    options: [
      "Yes, always",
      "No, because a sealed class is also abstract",
      "Only inside <code>main()</code>",
      "Only if the class has no fields"
    ],
    correct: 1
  }
];
