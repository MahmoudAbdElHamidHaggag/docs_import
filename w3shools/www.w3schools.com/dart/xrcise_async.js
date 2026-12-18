qobjects = [
  {
    question: "What does asynchronous code let a program do?",
    options: [
      "Start a slow task and do other work while it waits",
      "Run every statement two times",
      "Stop everything until a slow task is done",
      "Make the computer run faster"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_async1.htm"
  },
  {
    draganddroptext: "<code>Future.delayed(___(seconds: 2), () =&gt; print('Hi'));</code>",
    draganddropquestion: "Complete the code so the delayed code waits 2 seconds.",
    options: [
      "Time",
      "Duration",
      "Delay",
      "Seconds"
    ],
    correct: [
      1
    ]
  },
  {
    question: "In which order does Dart run normal code and delayed code?",
    options: [
      "First the delayed code, then the normal code",
      "In the same order as the lines in the file",
      "First all the normal code in <code>main()</code>, then the delayed code",
      "In a random order"
    ],
    correct: 2
  }
];
