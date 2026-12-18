const qobjects = [
  {
    draganddroptext: "<code>import { useState, useRef, useEffect } from 'react';<br><br>function App() {<br>&nbsp;&nbsp;const [inputValue, setInputValue] = ___('');<br>&nbsp;&nbsp;const count = ___(0);<br><br>&nbsp;&nbsp;useEffect(() => {<br>&nbsp;&nbsp;&nbsp;&nbsp;count.___ = count.___ + 1;<br>&nbsp;&nbsp;});<br><br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;input<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;type=\"text\"<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;value={inputValue}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;onChange={(e) => setInputValue(e.target.value)}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;h1>Render Count: {count.current}&lt;/h1><br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/><br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to track render count using useRef:",
    options: [
      "<code>value</code>",
      "<code>current</code>",
      "<code>value</code>",
      "<code>current</code>",
      "<code>useState</code>",
      "<code>useRef</code>",
      "<code>useRef</code>",      
      "<code>useEffect</code>"
    ],
    correct: [4, [5, 6], [1, 3], [1, 3]]
  },
  {
    question: "What is the correct way to access a DOM element using useRef?",
    options: [
      "<code>ref.element</code>",
      "<code>ref.current</code>",
      "<code>ref.dom</code>",
      "<code>ref.target</code>"
    ],
    correct: 1
  },
  {
    question: "Which is the main purpose of useRef?",
    options: [
      "To manage component state",
      "To handle form submissions",
      "To persist values between renders without re-rendering",
      "To create component references"
    ],
    correct: 2
  }
];
