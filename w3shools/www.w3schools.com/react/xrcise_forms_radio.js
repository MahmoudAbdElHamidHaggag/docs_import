const qobjects = [
  {
    draganddroptext: "<code>function ColorPicker() {<br>&nbsp;&nbsp;const [color, setColor] = useState('red');<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;div&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Red: &lt;input type=\"radio\" name=\"color\" value=\"red\"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___={color === 'red'}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___={e => setColor(e.target.___)}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Blue: &lt;input type=\"radio\" name=\"color\" value=\"blue\"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;checked={color === 'blue'}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;onChange={e => setColor(e.target.value)}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to handle a radio button:",
    options: [
      "<code>e</code>",
      "<code>onChange</code>",
      "<code>value</code>",
      "<code>checked</code>",
      "<code>selected</code>",
      "<code>onSelect</code>",
      "<code>checked</code>",
      "<code>isSelected</code>"
    ],
    correct: [[3,6], 1, 2]
  },
  {
    question: "How do you determine if a radio button should be checked in React?",
    options: [
      "Compare the button's value with state using ===",
      "Use a separate boolean state for each radio",
      "Set checked to true/false randomly",
      "Use the defaultChecked attribute"
    ],
    correct: 0
  },
  {
    question: "True or False: All radio buttons in a group must share the same name attribute.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  }
];
