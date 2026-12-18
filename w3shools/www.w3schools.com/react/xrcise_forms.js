const qobjects = [
  {
    draganddroptext: "<code>function Form() {<br>&nbsp;&nbsp;const [x, setX] = useState('');<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;input<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;value={___}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;onChange={e => ___(e.target.value)}<br>&nbsp;&nbsp;&nbsp;&nbsp;/&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to create a controlled input:",
    options: [
      "<code>value</code>",
      "<code>setX</code>",
      "<code>input</code>",
      "<code>x</code>"
    ],
    correct: [3, 1]
  },
  {
    question: "What makes an input a 'controlled component' in React?",
    options: [
      "Using a ref to access the DOM element",
      "Using the defaultValue prop",
      "Using React state to control its value",
      "Using the onSubmit event handler"
    ],
    correct: 2
  },
  {
    question: "True or False: In React forms, you should let the browser control the input values.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  }
];
