const qobjects = [
  {
    question: "What is a key benefit of CSS-in-JS in React?",
    options: [
      "Faster page loading",
      "Automatic browser prefixing",
      "Built-in CSS minification",
      "Component-scoped styles with unique class names"
    ],
    correct: 3
  },
  {
    draganddroptext: "<code>import ___ from 'styled-components';<br><br>const Button = ___.button`<br>&nbsp;&nbsp;padding: 10px;<br>&nbsp;&nbsp;background-color: ${props => ___.____ === 'primary' ? 'blue' : 'gray'};<br>`;<br><br>function App() {<br>&nbsp;&nbsp;return &lt;Button ___=\"primary\"&gt;Click&lt;/Button&gt;;<br>}</code>",
    draganddropquestion: "Complete the code to create a dynamic styled component:",
    options: [
      "<code>styled</code>",
      "<code>props</code>",
      "<code>styled</code>",
      "<code>props</code>",
      "<code>btntype</code>",
      "<code>btntype</code>"
    ],
    correct: [[0, 2], [0, 2], [1, 3], [4, 5], [4, 5]]
  },
  {
    question: "How do you extend styles from an existing styled component?",
    options: [
      "Using @extend in CSS",
      "Using styled(ExistingComponent)",      
      "Using Object.assign()",
      "Using the extends keyword"
    ],
    correct: 1
  },
  {
    question: "How do you create global styles in styled-components?",
    options: [
      "Using createGlobalStyle",
      "Using global() function",
      "Adding !important to CSS",
      "Using the global keyword"
    ],
    correct: 0
  }
];
