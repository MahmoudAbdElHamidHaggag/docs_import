qobjects = [
  {
    question: "Which join kind keeps all rows from the first table and the matching rows from the second?",
    options: [
      "Inner",
      "Left Outer",
      "Full Outer",
      "Left Anti"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_pq_merge1.htm"
  },
  {
    question: "Right after Merge Queries, what does every cell of the new poke_mart_products column say?",
    options: [
      "Table",
      "null",
      "Error"
    ],
    correct: 0
  },
  {
    question: "Why does every order find its product in the merge?",
    options: [
      "Merge ignores uppercase and lowercase",
      "Fuzzy matching is turned on by default",
      "The Product column was cleaned first, and a merge finds only exact matches"
    ],
    correct: 2
  }
];
