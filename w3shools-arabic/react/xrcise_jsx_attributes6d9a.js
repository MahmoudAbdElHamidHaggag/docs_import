const qobjects = [
  {
    draganddroptext: "<code>function Car() {<br>&nbsp;&nbsp;const btnStyle = {<br>&nbsp;&nbsp;&nbsp;&nbsp;backgroundColor: 'blue',<br>&nbsp;&nbsp;&nbsp;&nbsp;color: 'white'<br>&nbsp;&nbsp;};<br><br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;button<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___ = {btnStyle}<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___ = 'btn-primary'<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___ = {() => alert('Clicked!')}<br>&nbsp;&nbsp;&nbsp;&nbsp;&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Click me<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/button&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the JSX code with the correct attribute names:",
    options: [
      "<code>style</code>",
      "<code>class</code>",
      "<code>className</code>",
      "<code>onclick</code>",
      "<code>onClick</code>",
      "<code>onpress</code>"
    ],
    correct: [0, 2, 4]
  },
  {
    question: "Which is the correct way to add a class to a JSX element?",
    options: [
      "<code>&lt;div class='myclass'&gt;</code>",
      "<code>&lt;div className='myclass'&gt;</code>",
      "<code>&lt;div Class='myclass'&gt;</code>",
      "<code>&lt;div classname='myclass'&gt;</code>"
    ],
    correct: 1
  },
  {
    question: "How should you write CSS properties in JSX style objects?",
    options: [
      "<code>{ background-color: 'red' }</code>",
      "<code>{ 'background-color': 'red' }</code>",
      "<code>{ backgroundColor: 'red' }</code>",
      "<code>{ BACKGROUND_COLOR: 'red' }</code>"
    ],
    correct: 2
  }
];
