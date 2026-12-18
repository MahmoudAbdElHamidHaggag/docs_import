qobjects = [
  {
    question: "What does the null-safe navigation operator (?.) do in Angular templates?",
    options: [
      "Converts values to null when falsy",
      "Triggers change detection on null values",
      "Prevents errors when accessing possibly null/undefined values"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>&lt;p&gt;{{ user___profile?.email }}&lt;/p&gt;</code>",
    draganddropquestion: "Which operator makes this safe if profile is missing?",
    options: [
      "<code>?.</code>",
      "<code>||</code>",
      "<code>&&</code>"
    ],
    correct: [0]
  }
]
