qobjects = [
  {
    question: "Which line passes <code class='w3-codespan'>myFunction</code> as a callback, so that it runs after 3 seconds?",
    options: [
      "<code>setTimeout(myFunction(), 3000);</code>",
      "<code>setTimeout(3000, myFunction);</code>",
      "<code>setTimeout(myFunction, 3000);</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_callback1.htm"
  },
  {
    question: "Array methods like <code class='w3-codespan'>forEach()</code> and <code class='w3-codespan'>map()</code> take a callback function. What kind of callback is it?",
    options: [
      "An asynchronous callback. It runs later, when an event occurs.",
      "A synchronous callback. It runs immediately, once for each array element.",
      "It is not a callback, because it is not used with an event."
    ],
    correct: 1
  }
]
