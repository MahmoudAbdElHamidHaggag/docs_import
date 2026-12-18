qobjects = [
  {
    draganddroptext: "<code>CREATE ___ ___ idx_shippername<br>ON Shippers (ShipperName);</code>",
    draganddropquestion: "Drag and drop the correct parts to make all the shipper names different, with an index:",
    options: [
      "<code>KEY</code>",
      "<code>PRIMARY</code>",
      "<code>DISTINCT</code>",
      "<code>UNIQUE</code>",
      "<code>INDEX</code>",
      "<code>TABLE</code>"
    ],
    correct: [3, 4]
  },
  {
    question: "How many NULL values can a UNIQUE column have?",
    options: [
      "None",
      "Only one",
      "Many"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_unique1.htm"
  }
]
