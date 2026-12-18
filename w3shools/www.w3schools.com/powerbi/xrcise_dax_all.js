qobjects = [
  {
    question: "Used as a filter in CALCULATE, what does <code class='w3-codespan'>ALL(Stores)</code> do?",
    options: [
      "It adds a filter on Stores",
      "It removes the filters from the Stores table",
      "It deletes the Stores table"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_dax_all1.htm"
  },
  {
    question: "<code class='w3-codespan'>% of All Regions</code> uses <code class='w3-codespan'>ALL(Stores)</code>. A Year slicer is set to 2025. What happens to the Year filter?",
    options: [
      "It still applies",
      "ALL removes it too",
      "It is replaced by 2024"
    ],
    correct: 0
  },
  {
    question: "Which of these functions can also return a table, as in <code class='w3-codespan'>COUNTROWS(...(Stores))</code>?",
    options: [
      "REMOVEFILTERS",
      "KEEPFILTERS",
      "ALL"
    ],
    correct: 2
  }
];
