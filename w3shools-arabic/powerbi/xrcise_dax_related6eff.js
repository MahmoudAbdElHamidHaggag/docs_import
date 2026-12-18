qobjects = [
  {
    question: "Which function gets a value from another table, for the current row, through a relationship?",
    options: [
      "LOOKUP",
      "VLOOKUP",
      "RELATED",
      "RELATEDTABLE"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_dax_related1.htm"
  },
  {
    question: "In which direction does RELATED follow a relationship?",
    options: [
      "From the one side to the many side",
      "From the many side to the one side",
      "In both directions"
    ],
    correct: 1
  },
  {
    question: "Which calculated column in Products counts the Sales rows of each product?",
    options: [
      "<code class='w3-codespan'>COUNTROWS(RELATEDTABLE(Sales))</code>",
      "<code class='w3-codespan'>RELATED(Sales[Quantity])</code>",
      "<code class='w3-codespan'>COUNT(Products)</code>"
    ],
    correct: 0
  }
];
