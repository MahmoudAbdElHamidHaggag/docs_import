qobjects = [
  {
    question: "What is the difference between a <code>Future</code> and a <code>Stream</code>?",
    options: [
      "A future gives many values, a stream gives one value",
      "A stream can only hold strings",
      "There is no difference",
      "A future gives one value, a stream gives many values over time"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_streams1.htm"
  },
  {
    draganddroptext: "<code>Stream.periodic(Duration(seconds: 1), (i) =&gt; i).___(3);</code>",
    draganddropquestion: "Complete the code to keep only the first 3 events of the stream.",
    options: [
      "take",
      "first",
      "limit",
      "stop"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Which <code>StreamController</code> method sends a new event into the stream?",
    options: [
      "<code>send()</code>",
      "<code>add()</code>",
      "<code>push()</code>",
      "<code>emit()</code>"
    ],
    correct: 1
  }
];
