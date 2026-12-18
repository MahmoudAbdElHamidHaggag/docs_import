const qobjects = [
  {
    draganddroptext: "<code>function Box(props) {<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;div&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{___}&nbsp;&nbsp;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/div&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to display the content of the props:",
    options: [
      "<code>props.children</code>",
      "<code>props.content</code>",
      "<code>props.inner</code>",
      "<code>props.text</code>"
    ],
    correct: [0]
  },
  {
    question: "How do you pass children to a React component?",
    options: [
      "Using the children prop: <code>&lt;Box children='Hello' /&gt;</code>",
      "Using content between tags: <code>&lt;Box&gt;Hello&lt;/Box&gt;</code>",
      "Using the content prop: <code>&lt;Box content='Hello' /&gt;</code>",
      "Using inner HTML: <code>&lt;Box innerHTML='Hello' /&gt;</code>"
    ],
    correct: 1
  },
  {
    question: "True or False: props.children contains the content between a component's opening and closing tags.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  }
];
