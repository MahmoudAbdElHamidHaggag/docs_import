const qobjects = [
  {
    draganddroptext: "<code>function Car() {<br>&nbsp;&nbsp;const power = 218;<br><br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;___<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;h1&gt;My Car&lt;/h1&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;p&gt;It has ___ power * 1.36 ___ horsepower&lt;/p&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;___<br>&nbsp;&nbsp;);</code>",
    draganddropquestion: "Complete the code to create a JSX expression:",
    options: [
      "<code>&lt;&gt;</code>",
      "<code>{</code>",
      "<code>}</code>",
      "<code>div</code>",
      "<code>p</code>",
      "<code>&lt;/&gt;</code>"
    ],
    correct: [[0], 1, 2, [5]]
  },
  {
    question: "Which characters are used to embed JavaScript expressions in JSX?",
    options: [
      "<code>${}</code>",
      "<code>{}</code>",
      "<code>()</code>",
      "<code>[]</code>"
    ],
    correct: 1
  },
  {
    question: "Which of these is a valid JSX expression?",
    options: [
      "<code>if(x > 0) return x</code>",
      "<code>x > 0 ? x : 0</code>",
      "<code>x > 0 && x</code>",
      "<code>x = x + 1</code>"
    ],
    correct: 1
  }
];
