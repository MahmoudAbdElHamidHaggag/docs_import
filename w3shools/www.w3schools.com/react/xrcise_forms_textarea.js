const qobjects = [
  {
    draganddroptext: "<code>function TextArea() {<br>&nbsp;&nbsp;const [text, setText] = useState(\"\");<br><br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;textarea<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___={text}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___={e => setText(e.target.value)}<br>&nbsp;&nbsp;&nbsp;&nbsp;/&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to create a controlled textarea:",
    options: [
      "<code>onChange</code>",
      "<code>input</code>",
      "<code>value</code>",
      "<code>text</code>"
    ],
    correct: [2, 0]
  },
  {
    question: "How do you set the initial content of a textarea in React?",
    options: [
      "Between the opening and closing tags",
      "Using the value prop with useState",
      "Using defaultValue prop",
      "Using innerHTML"
    ],
    correct: 1
  },
  {
    question: "True or False: In React, textarea content is placed between the tags like in HTML.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  }
];
