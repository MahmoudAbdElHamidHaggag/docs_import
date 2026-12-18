const qobjects = [
  {
    draganddroptext: "<code>function MoodCheck() {<br>&nbsp;&nbsp;const happy = true;<br><br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;h1&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{___&nbsp;___&nbsp;___&nbsp;___&nbsp;___}<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/h1&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the ternary expression to show 1 if happy, otherwise 0:",
    options: [
      "<code>happy</code>",
      "<code>?</code>",
      "<code>:</code>",
      "<code>1</code>",
      "<code>0</code>",
      "<code>if</code>",
      "<code>else</code>"
    ],
    correct: [0, 1, 3, 2, 4]
  },
  {
    question: "Where can you use if statements in React?",
    options: [
      "Inside JSX expressions with {if...}",
      "Inside JSX elements directly",
      "Outside JSX, before the return statement",
      "Inside JSX attributes"
    ],
    correct: 2
  },
  {
    question: "Which is the correct way to conditionally render content in JSX?",
    options: [
      "<code>&lt;div&gt;{if(x > 5) 'High' else 'Low'}&lt;/div&gt;</code>",
      "<code>&lt;div&gt;{x > 5 ? 'High' : 'Low'}&lt;/div&gt;</code>",
      "<code>&lt;div&gt;{x > 5 && 'High' || 'Low'}&lt;/div&gt;</code>",
      "<code>&lt;div if={x > 5}&gt;High&lt;/div&gt;</code>"
    ],
    correct: 1
  }
];
