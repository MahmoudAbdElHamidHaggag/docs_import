qobjects = [
  {
    question: "What is a <code>Future</code>?",
    options: [
      "A list of many values",
      "A value that will be ready later",
      "A variable that can never change",
      "A loop that runs forever"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_futures1.htm"
  },
  {
    draganddroptext: "<code>order.then((food) =&gt; print(food)).___((error) =&gt; print(error));</code>",
    draganddropquestion: "Complete the code to handle an error from the future.",
    options: [
      "onError",
      "catch",
      "catchError",
      "error"
    ],
    correct: [
      2
    ]
  },
  {
    question: "What is the value of the future that <code>Future.wait()</code> returns?",
    options: [
      "Only the result of the first future",
      "Only the result of the fastest future",
      "The number of futures",
      "A list with the results of all the futures"
    ],
    correct: 3
  }
];
