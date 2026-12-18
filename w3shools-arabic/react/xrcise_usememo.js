const qobjects = [
  {
    question: "What is the main purpose of useMemo?",
    options: [
      "To store component state",
      "To memoize values to prevent unnecessary recalculations",
      "To handle side effects",
      "To manage component lifecycle"
    ],
    correct: 1
  },
  {
    question: "When does a memoized value get recalculated?",
    options: [
      "On every render",
      "When any state changes",
      "When its dependencies change",
      "Never"
    ],
    correct: 2
  },
  {
    question: "What is the difference between useMemo and useCallback?",
    options: [
      "useMemo is for values, useCallback is for functions",
      "useMemo is for functions, useCallback is for values",
      "useMemo has dependencies, useCallback doesn't",
      "There is no difference"
    ],
    correct: 0
  },
  {
    question: "In the example, when does the expensiveCalculation function run?",
    options: [
      "When any state changes in the component",
      "Only when the count value changes",
      "When todos are added",
      "On every render regardless of state changes"
    ],
    correct: 1
  }
];
