qobjects = [
  {
    draganddroptext: "<code>SELECT * FROM Products<br>WHERE Price ___ 10 ___ 20;</code>",
    draganddropquestion: "Drag and drop the correct parts to select the products with a price from 10 to 20:",
    options: [
      "<code>OR</code>",
      "<code>FROM</code>",
      "<code>TO</code>",
      "<code>IN</code>",
      "<code>BETWEEN</code>",
      "<code>AND</code>"
    ],
    correct: [4, 5]
  },
  {
    question: "Does Price BETWEEN 10 AND 20 include a product that costs exactly 20?",
    options: [
      "Yes",
      "No",
      "Only if it also costs 10"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_between1.htm"
  }
]
