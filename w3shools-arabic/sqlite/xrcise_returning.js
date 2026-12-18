qobjects = [
  {
    draganddroptext: "<code>UPDATE Products<br>SET Price = Price * 1.1<br>WHERE CategoryID = 2<br>___ ProductName, ___;</code>",
    draganddropquestion: "Drag and drop the correct parts to return the new prices of the products you changed:",
    options: [
      "<code>RETURNING</code>",
      "<code>OUTPUT</code>",
      "<code>Price</code>",
      "<code>VALUES</code>",
      "<code>RETURN</code>",
      "<code>SELECT</code>"
    ],
    correct: [0, 2]
  },
  {
    question: "Which statements can have a RETURNING clause?",
    options: [
      "Only SELECT",
      "INSERT, UPDATE and DELETE",
      "Only CREATE TABLE"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_returning1.htm"
  }
]
