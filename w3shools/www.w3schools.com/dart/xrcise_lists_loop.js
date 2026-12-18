qobjects = [
  {
    question: "Which loop is the easiest way to go through every item in a list?",
    options: [
      "<code>do-while</code>",
      "<code>while</code>",
      "<code>for-in</code>",
      "<code>switch</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_lists_loop1.htm"
  },
  {
    draganddroptext: "<code>fruits.___().forEach((index, fruit) {<br>&nbsp;&nbsp;print('$index: $fruit');<br>});</code>",
    draganddropquestion: "Complete the code to get both the index and the item.",
    options: [
      "toList",
      "asMap",
      "map",
      "where"
    ],
    correct: [
      1
    ]
  },
  {
    question: "What happens if you add an item to a list while a <code>for-in</code> loop goes through the same list?",
    options: [
      "The new item is skipped",
      "The loop starts again",
      "The loop never ends",
      "Dart throws an error when the program runs"
    ],
    correct: 3
  }
];
