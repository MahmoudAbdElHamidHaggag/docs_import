qobjects = [
  {
    draganddroptext: "To delete a collection in MongoDB, you can use either the ___ method or the dropCollection() method.",
    draganddropquestion: "Drag and drop the correct method.",
    options: ["remove()", "delete()", "drop()", "deleteCollection()"],
    correct: [2]
  },
  {
    question: "What is returned by the drop() method's callback function if the collection was successfully deleted?",
    options: [
      "true",
      "false",
      "null",
      "The collection name"
    ],
    correct: 0
  },
  {
    question: "How many parameters does the dropCollection() method take?",
    options: [
      "One - the name of the collection",
      "Two - the name of the collection and a callback function",
      "Three - the database name, collection name, and a callback function",
      "None - it drops the current collection"
    ],
    correct: 1
  }
];
