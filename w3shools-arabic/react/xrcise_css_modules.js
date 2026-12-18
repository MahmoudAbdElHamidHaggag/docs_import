const qobjects = [
  {
    question: "What is the main purpose of CSS Modules in React?",
    options: [
      "To scope CSS classes locally to specific components",
      "To make CSS files smaller",
      "To add animations automatically",
      "To combine all CSS into one file"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>// MyButton.module.css<br>.button {<br>&nbsp;&nbsp;padding: 10px;<br>&nbsp;&nbsp;border-radius: 4px;<br>}<br><br>// MyButton.jsx<br>import ___ from './MyButton.___';<br><br>function MyButton() {<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;button ___={styles.button}&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Click me<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/button&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to use a CSS Module:",
    options: [
      "<code>styles</code>",
      "<code>module.css</code>",
      "<code>className</code>",
      "<code>css</code>",
      "<code>class</code>",
      "<code>style</code>"
    ],
    correct: [0, 1, 2]
  },
  {
    question: "How do you combine multiple CSS Module classes in React?",
    options: [
      "Using the composes keyword in the CSS file",
      "Using regular CSS @import",
      "Classes cannot be combined in CSS Modules",
      "Using !important in CSS"
    ],
    correct: 0
  },
  {
    question: "How do you create a global class in a CSS Module?",
    options: [
      "Using the :global wrapper",
      "Adding !important to the CSS",
      "Using the global keyword in React",
      "Global classes are not possible in CSS Modules"
    ],
    correct: 0
  }
];
