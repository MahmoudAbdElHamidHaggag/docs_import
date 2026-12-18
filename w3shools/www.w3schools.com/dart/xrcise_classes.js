qobjects = [
  {
    question: "How do you create an object of the class <code>Car</code> in modern Dart?",
    options: [
      "<code>var myCar = new Car;</code>",
      "<code>var myCar = Car;</code>",
      "<code>var myCar = Car();</code>",
      "<code>var myCar = class Car();</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_classes1.htm"
  },
  {
    draganddroptext: "<code>void update(String brand) {<br>&nbsp;&nbsp;___.brand = brand;<br>}</code>",
    draganddropquestion: "Complete the code so the field gets the value of the parameter.",
    options: [
      "this",
      "self",
      "Car",
      "super"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What does <code>print(myCar)</code> show if the class <code>Car</code> has no <code>toString()</code> method of its own?",
    options: [
      "All the fields of the object",
      "<code>null</code>",
      "An error",
      "<code>Instance of 'Car'</code>"
    ],
    correct: 3
  }
];
