const qobjects = [
  {
    question: "What is the main purpose of React Portals?",
    options: [
      "To create new DOM nodes",
      "To render content outside the parent component's DOM hierarchy",
      "To improve application performance",
      "To handle state management"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>import { ___ } from '___';<br><br>function Modal({ isOpen, children }) {<br>&nbsp;&nbsp;return ___(children, document.body);<br>}</code>",
    draganddropquestion: "Complete the code to create a portal:",
    options: [
      "<code>createPortal</code>",
      "<code>react-dom</code>",
      "<code>portal</code>",
      "<code>portal</code>",
      "<code>createPortal</code>",
      "<code>createRoot</code>"
    ],
    correct: [[0, 4], 1, [0, 4]]
  },
  {
    question: "What happens to events in portals?",
    options: [
      "They are isolated from the rest of the application",
      "They only work inside the portal",
      "They bubble up through the React component tree normally",
      "They must be manually forwarded to parent components"
    ],
    correct: 2
  },
  {
    question: "Which is NOT a common use case for portals?",
    options: [
      "Modals and dialogs",
      "Regular page navigation",
      "Tooltips",
      "Floating menus"
    ],
    correct: 1
  }
];
