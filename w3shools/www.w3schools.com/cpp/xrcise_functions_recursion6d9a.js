qobjects = [
  {
    draganddroptext: "<code>void countdown(int n) {<br>&nbsp;&nbsp;if (n &gt; 0) {<br>&nbsp;&nbsp;&nbsp;&nbsp;cout &lt;&lt; n &lt;&lt; \" \";<br>&nbsp;&nbsp;&nbsp;&nbsp;countdown(___);<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Drag and drop the correct argument so the function calls itself with a value decreased by one.",
    options: ["n - 1", "n", "countdown", "0"],
    correct: [0]
  },
  {
    question: "What is recursion?",
    options: [
      "A technique of solving a problem by using multiple functions",
      "A technique of making a function call itself",
      "A method of storing values in memory",
      "A way to iterate over arrays"
    ],
    correct: 1
  },
  {
    question: "Why is recursion useful?",
    options: [
      "It provides a way to break down complex problems into simpler ones",
      "It reduces memory usage",
      "It removes the need for loops",
      "It increases processing speed by avoiding function calls"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>When written correctly, recursion can be a very efficient and mathematically-elegant approach to programming.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  }
];
