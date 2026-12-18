qobjects = [
  {
    draganddroptext: "Node.js uses a ___ programming model for handling I/O operations.",
    draganddropquestion: "Drag and drop the correct model.",
    options: ["synchronous", "asynchronous", "blocking", "sequential"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_async1.htm"
  },
  {
    question: "Which of the following best describes the non-blocking I/O model in Node.js?",
    options: [
      "The program waits for each operation to complete before moving to the next one",
      "The program continues executing while I/O operations are processed in the background",
      "The program runs multiple threads to handle I/O operations in parallel",
      "The program caches I/O operations to perform them later"
    ],
    correct: 1
  },
  {
    question: "What is 'callback hell' in Node.js?",
    options: [
      "When a callback function crashes the application",
      "When you need to create too many callback functions",
      "Deeply nested callbacks that make code hard to read and maintain",
      "When callbacks execute in the wrong order"
    ],
    correct: 2
  },
  {
    draganddroptext: "The event loop allows Node.js to perform ___ operations despite being single-threaded.",
    draganddropquestion: "Drag and drop the correct word.",
    options: ["non-blocking", "multi-threaded", "blocking", "sequential"],
    correct: [0]
  }
];
