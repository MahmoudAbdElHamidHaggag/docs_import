const qobjects = [
  {
    question: "What is the main purpose of useCallback?",
    options: [
      "To store component state",
      "To memoize callback functions to prevent unnecessary re-renders",
      "To handle form submissions",
      "To manage component lifecycle"
    ],
    correct: 1
  },
  {
    question: "What are the arguments accepted by useCallback?",
    options: [
      "<code>useCallback(function)</code>",
      "<code>useCallback(function, state)</code>",
      "<code>useCallback(function, dependencies)</code>",
      "<code>useCallback(dependencies, function)</code>"
    ],
    correct: 2
  },
  {
    question: "What is the difference between useCallback and useMemo?",
    options: [
      "useCallback is for functions, useMemo is for values",
      "useCallback is for values, useMemo is for functions",
      "useCallback has dependencies, useMemo doesn't",
      "There is no difference"
    ],
    correct: 0
  }
];
