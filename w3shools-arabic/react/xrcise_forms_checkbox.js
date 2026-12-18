const qobjects = [
  {
    draganddroptext: "<code>function Checkbox() {<br>&nbsp;&nbsp;const [x, setX] = useState(false);<br>&nbsp;&nbsp;return &lt;input type=\"checkbox\"<br>&nbsp;&nbsp;&nbsp;&nbsp;___={x}<br>&nbsp;&nbsp;&nbsp;&nbsp;___={e => setX(e.target.checked)}<br>&nbsp;&nbsp;/&gt;;<br>}</code>",
    draganddropquestion: "Complete the code to handle a checkbox input:",
    options: [
      "<code>checked</code>",
      "<code>onChange</code>",
      "<code>value</code>",
      "<code>checked</code>",
      "<code>isChecked</code>"
    ],
    correct: [[0, 3], 1]
  },
  {
    question: "What property should you use to get a checkbox's state in the onChange handler?",
    options: [
      "e.target.isChecked",
      "e.target.value",
      "e.target.selected",
      "e.target.checked"
    ],
    correct: 3
  },
  {
    question: "True or False: In React, checkboxes use the value attribute to control their state.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  }
];
