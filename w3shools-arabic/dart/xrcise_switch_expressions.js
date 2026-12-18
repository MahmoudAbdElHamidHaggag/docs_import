qobjects = [
  {
    question: "Which case matches any value in a switch expression, like <code>default</code> in a switch statement?",
    options: [
      "<code>else =&gt;</code>",
      "<code>* =&gt;</code>",
      "<code>_ =&gt;</code>",
      "<code>any =&gt;</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_switch_expressions1.htm"
  },
  {
    draganddroptext: "<code>'Sat' ___ 'Sun' =&gt; 'Weekend',</code>",
    draganddropquestion: "Complete the case so it matches both Sat and Sun.",
    options: [
      "&amp;&amp;",
      "||",
      "or",
      ","
    ],
    correct: [
      1
    ]
  },
  {
    question: "A switch expression on an <code>int</code> has only the cases <code>1</code>, <code>2</code> and <code>3</code>, and no <code>_</code> case. What happens?",
    options: [
      "It returns null for values that are not covered",
      "It returns 0 for values that are not covered",
      "Nothing, it works the same as with <code>_</code>",
      "The program does not compile, because not every value is covered"
    ],
    correct: 3
  }
];
