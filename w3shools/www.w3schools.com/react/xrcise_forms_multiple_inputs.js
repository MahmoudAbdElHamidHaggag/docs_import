const qobjects = [
  {
    draganddroptext: "<code>function Form() {<br>&nbsp;&nbsp;const [inputs, setInputs] = useState({});<br><br>&nbsp;&nbsp;const handleChange = (e) => {<br>&nbsp;&nbsp;&nbsp;&nbsp;const name = e.target.___;<br>&nbsp;&nbsp;&nbsp;&nbsp;const value = e.target.___;<br>&nbsp;&nbsp;&nbsp;&nbsp;setInputs(values => ({...values, [name]: value}));<br>&nbsp;&nbsp;};<br>}</code>",
    draganddropquestion: "Complete the code to handle multiple form inputs:",
    options: [
      "<code>target</code>",
      "<code>value</code>",
      "<code>input</code>",
      "<code>name</code>"
    ],
    correct: [3, 1]
  },
  {
    question: "What is the best way to manage state for multiple form inputs in React?",
    options: [
      "Create separate event handlers for each input",
      "Use multiple useState hooks, one for each input",
      "Use a single useState with an object",
      "Store values directly in DOM elements"
    ],
    correct: 2
  },
  {
    question: "True or False: When using an object for form state, you must provide initial values for all fields.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  }
];
