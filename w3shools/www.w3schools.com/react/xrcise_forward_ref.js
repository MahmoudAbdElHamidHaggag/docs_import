const qobjects = [
  {
    draganddroptext: "<code>import { ___, useRef } from 'react';<br><br>const MyInput = ___((props, ref) => (<br>&nbsp;&nbsp;&lt;input ref={ref} {...props} /&gt;<br>));<br><br>function Form() {<br>&nbsp;&nbsp;const inputRef = ___();<br>&nbsp;&nbsp;return (&lt;MyInput ___ /&gt;);<br>}</code>",
    draganddropquestion: "Complete the code to implement ref forwarding:",
    options: [
      "<code>useRef</code>",
      "<code>ref={inputRef}</code>",
      "<code>forwardRef</code>",
      "<code>createRef</code>",      
      "<code>forwardRef</code>",
      "<code>useForward</code>"
    ],
    correct: [[2, 4], [2, 4], 0, 1]
  },
  {
    question: "What is the main purpose of forwardRef in React?",
    options: [
      "To pass props from parent to child components",
      "To pass a reference from a parent component to a child component's DOM element",
      "To create references to multiple elements at once",
      "To forward state updates to child components"
    ],
    correct: 1
  },
  {
    question: "When should you use forwardRef?",
    options: [
      "For every component that needs to pass props",
      "Only when you need direct access to a DOM element in a child component",
      "To improve component performance",
      "To share state between components"
    ],
    correct: 1
  },
  {
    question: "What are common use cases for forwardRef?",
    options: [
      "Managing component state and props",
      "Handling form submissions",
      "Focusing input elements and triggering animations",
      "Creating component layouts"
    ],
    correct: 2
  }
];
