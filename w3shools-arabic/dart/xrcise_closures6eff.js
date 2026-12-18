qobjects = [
  {
    question: "What is a closure?",
    options: [
      "A function that remembers variables from the place where it was created",
      "A function that closes the program",
      "A function without parameters",
      "A class with only one method"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_closures1.htm"
  },
  {
    draganddroptext: "<code>var counter = makeCounter();<br>print(counter());<br>print(counter());</code><br>The first call prints 1, and the second call prints ___.",
    draganddropquestion: "<code>makeCounter()</code> is the counter function from this chapter. Complete the sentence.",
    options: [
      "2",
      "1",
      "0",
      "null"
    ],
    correct: [
      0
    ]
  },
  {
    question: "You call <code>makeCounter()</code> two times. Do the two counters share the same <code>count</code> variable?",
    options: [
      "Yes, all counters share one <code>count</code>",
      "No, each call to <code>makeCounter()</code> creates a new <code>count</code>",
      "Only if they are created on the same line",
      "Only if <code>count</code> is <code>final</code>"
    ],
    correct: 1
  }
];
