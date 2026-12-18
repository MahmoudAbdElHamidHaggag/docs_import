qobjects = [
  {
    question: "Which command runs all the tests in a Dart project?",
    options: [
      "<code>dart run test</code>",
      "<code>dart check</code>",
      "<code>dart pub test</code>",
      "<code>dart test</code>"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_testing1.htm"
  },
  {
    draganddroptext: "Use <code>___()</code> to run a function before every test.",
    draganddropquestion: "Complete the sentence.",
    options: [
      "setUp",
      "tearDown",
      "group",
      "before"
    ],
    correct: [
      0
    ]
  },
  {
    question: "How do you test that <code>average([])</code> throws an error?",
    options: [
      "<code>expect(average([]), throwsArgumentError);</code>",
      "<code>expect(() =&gt; average([]), throwsArgumentError);</code>",
      "<code>expect(throwsArgumentError, average([]));</code>",
      "<code>test(average([]), throwsArgumentError);</code>"
    ],
    correct: 1
  }
];
