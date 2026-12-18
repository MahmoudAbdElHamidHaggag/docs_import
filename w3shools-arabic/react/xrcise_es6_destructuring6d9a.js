qobjects = [
  {
    draganddroptext: "<code>function UserProfile(___ user ___) {<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;div&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Hello, {user.___}!<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;You are {user.___} years old.<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the React component using destructuring:",
    options: [
      "<code>name</code>",
      "<code>[</code>",
      "<code>}</code>",
      "<code>age</code>",
      "<code>{</code>",
      "<code>]</code>"
    ],
    correct: [4, 2, 0, 3]
  },
  {
    question: "What is the correct way to destructure multiple properties from an object?",
    options: [
      "<code>let name, age = person;</code>",
      "<code>let [name, age] = person;</code>",
      "<code>let {name, age} = person;</code>"
    ],
    correct: 2
  },
  {
    question: "How do you skip the second element when destructuring an array?",
    options: [
      "<code>const [first skip last] = arr;</code>",
      "<code>const [first...last] = arr;</code>",
      "<code>const [first,,last] = arr;</code>"
    ],
    correct: 2
  },
  {
    question: "How do you set a default value when destructuring an object?",
    options: [
      "<code>let {name = 'John'} = person;</code>",
      "<code>let {name || 'John'} = person;</code>",
      "<code>let {name: 'John'} = person;</code>"
    ],
    correct: 0
  }
]