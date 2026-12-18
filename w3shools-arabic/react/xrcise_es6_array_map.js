qobjects = [
  {
    draganddroptext: "<code>const numbers = [1, 2, 3, 4];<br><br>function NumberList() {<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;ul&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{numbers.___(x => <br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;li ___={x}&gt;{x * 2}&lt;/li&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)}<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/ul&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the React component using map():",
    options: [
      "<code>map</code>",
      "<code>key</code>",
      "<code>index</code>"
    ],
    correct: [0, 1]
  },
  {
    question: "What is required when using map() to create list items in React?",
    options: [
      "An index parameter",
      "A unique key prop for each item",
      "The array parameter"
    ],
    correct: 1
  },
  {
    question: "What does the map() method return?",
    options: [
      "It modifies the original array",
      "It returns undefined",
      "It returns a new array"
    ],
    correct: 2
  },
  {
    question: "Which map() parameter is used to access the position of the current element?",
    options: [
      "position",
      "index",
      "current"
    ],
    correct: 1
  }
]
