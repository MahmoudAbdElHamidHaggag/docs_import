qobjects = [
  {
    question: "What is <strong>row context</strong> in a calculated column?",
    options: [
      "All the filters from a visual",
      "The current row",
      "The whole table at once"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_dax_calculated_columns1.htm"
  },
  {
    question: "When are the values of a calculated column calculated?",
    options: [
      "Each time a visual needs them",
      "Only when you open the file",
      "For every row, and then stored in the model"
    ],
    correct: 2
  },
  {
    question: "You add <code class='w3-codespan'>Amount = Sales[Quantity] * Products[UnitPrice]</code> as a new column in Sales. What happens?",
    options: [
      "Power BI shows an error, and every cell of the new column shows #ERROR",
      "It works and returns the amount of each order",
      "Power BI deletes the Products table"
    ],
    correct: 0
  }
];
