qobjects = [
  {
    question: "How do you usually create a custom exception class in Dart?",
    options: [
      "<code>class MyException extends Error</code>",
      "<code>exception class MyException</code>",
      "<code>class MyException implements Exception</code>",
      "<code>class MyException with Exception</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_custom_exceptions1.htm"
  },
  {
    draganddroptext: "<code>String ___() =&gt; 'InvalidAgeException: $age is not valid';</code>",
    draganddropquestion: "Complete the method that gives the exception a clear message when it is printed.",
    options: [
      "message",
      "toString",
      "print",
      "describe"
    ],
    correct: [
      1
    ]
  },
  {
    question: "What does <code>print(e)</code> show for a custom exception class without its own <code>toString()</code>?",
    options: [
      "Instance of 'MyException'",
      "The value of its message field",
      "Nothing",
      "Exception: MyException"
    ],
    correct: 0
  }
];
