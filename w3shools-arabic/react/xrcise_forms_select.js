const qobjects = [
  {
    draganddroptext: "<code>function Select() {<br>&nbsp;&nbsp;const [car, setCar] = useState(\"Volvo\");<br><br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;select<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___={car}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___={e => setCar(e.target.value)}<br>&nbsp;&nbsp;&nbsp;&nbsp;&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;option value=\"Ford\"&gt;Ford&lt;/option&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/select&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to create a controlled select:",
    options: [
      "<code>defaultValue</code>",
      "<code>onChange</code>",
      "<code>selected</code>",
      "<code>value</code>"
    ],
    correct: [3, 1]
  },
  {
    question: "How do you set the default selected option in a React select?",
    options: [
      "Using the defaultValue prop",
      "Using the defaultSelected prop",
      "Using the value prop on the select with useState",
      "Using the selected attribute on the option"
    ],
    correct: 2
  },
  {
    question: "True or False: In React, you use the selected attribute on option tags to control which option is selected.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  }
];
