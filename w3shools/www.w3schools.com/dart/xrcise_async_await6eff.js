qobjects = [
  {
    question: "Where can you use the <code>await</code> keyword?",
    options: [
      "Anywhere in the program",
      "Only inside a class",
      "Only inside a function that is marked with <code>async</code>",
      "Only outside of functions"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_async_await1.htm"
  },
  {
    draganddroptext: "<code>___&lt;int&gt; getScore() async {<br>&nbsp;&nbsp;return 10;<br>}</code>",
    draganddropquestion: "Complete the return type of an async function that returns an <code>int</code>.",
    options: [
      "Stream",
      "Async",
      "List",
      "Future"
    ],
    correct: [
      3
    ]
  },
  {
    question: "Two tasks do not depend on each other. What is the fastest way to wait for both?",
    options: [
      "Start both, then wait for them with <code>Future.wait()</code>",
      "Use <code>await</code> on the first task, then start and <code>await</code> the second",
      "Put each task in its own <code>main()</code> function",
      "Use <code>print()</code> between the two tasks"
    ],
    correct: 0
  }
];
