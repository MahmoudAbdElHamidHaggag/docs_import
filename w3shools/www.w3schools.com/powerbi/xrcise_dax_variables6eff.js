qobjects = [
  {
    question: "Which keyword gives the final result of a formula with variables?",
    options: [
      "VAR",
      "RESULT",
      "RETURN",
      "END"
    ],
    correct: 2
  },
  {
    question: "Which of these is a valid variable name?",
    options: [
      "Big Order Sales",
      "BigOrderSales",
      "Sales",
      "1stSales"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_dax_variables1.htm"
  },
  {
    question: "What does <code class='w3-codespan'>VAR AllSales = [Total Sales] RETURN CALCULATE(AllSales, Stores[Region] = \"Kanto\")</code> return in a card?",
    options: [
      "The total of all regions",
      "The Kanto sales",
      "A blank"
    ],
    correct: 0
  }
];
