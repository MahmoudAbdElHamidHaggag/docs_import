const qobjects = [
  {
    draganddroptext: "<code>$myColor: red;<br><br>h1 {<br>&nbsp;&nbsp;___ : ___ ;<br>}</code>",
    draganddropquestion: "Complete the SASS code to set the text color using the variable:",
    options: [
      "<code>color</code>",
      "<code>text-color</code>",
      "<code>$myColor</code>",
      "<code>myColor</code>",
      "<code>red</code>"
    ],
    correct: [0, 2]
  },
  {
    question: "Which command is used to install Sass in a React project?",
    options: [
      "<code>npm install sass-loader</code>",
      "<code>npm install node-sass</code>",
      "<code>npm install sass</code>",
      "<code>npm install react-sass</code>"
    ],
    correct: 2
  },
  {
    question: "What is the correct way to use the SASS color module to make a color darker?",
    options: [
      "<code>color.darken($myColor, 20%)</code>",
      "<code>color.adjust($myColor, $lightness: -20%)</code>",
      "<code>darken($myColor, 20)</code>",
      "<code>$myColor.darken(20%)</code>"
    ],
    correct: 1
  }
];
