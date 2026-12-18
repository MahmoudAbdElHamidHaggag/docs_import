const qobjects = [
  {
    question: "What is the main purpose of the useTransition hook in React?",
    options: [
      "To create CSS transitions and animations",
      "To mark state updates as non-urgent, allowing urgent updates to happen first",
      "To handle page transitions in React Router",
      "To manage component lifecycle transitions"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>import { useState, ___ } from 'react';<br><br>function SearchBar() {<br>&nbsp;&nbsp;const [text, setText] = useState('');<br>&nbsp;&nbsp;const [results, setResults] = useState('');<br>&nbsp;&nbsp;const [isPending, startTransition] = ___;<br><br>&nbsp;&nbsp;const handleChange = (e) => {<br>&nbsp;&nbsp;&nbsp;&nbsp;setText(e.target.value);<br>&nbsp;&nbsp;&nbsp;&nbsp;___(()&nbsp;=> {<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;setResults(e.target.value);<br>&nbsp;&nbsp;&nbsp;&nbsp;});<br>&nbsp;&nbsp;};</code>",
    draganddropquestion: "Fill in the blanks with the correct React transition features:",
    options: [
      "<code>startTransition</code>",
      "<code>useTransition()</code>",
      "<code>useTransitionState</code>",
      "<code>transition</code>",
      "<code>useTransition</code>",
      "<code>createTransition</code>",
      "<code>useTransitionEffect</code>",
      "<code>beginTransition</code>"
    ],
    correct: [4, 1, 0]
  },
  {
    question: "When should you use transitions in React?",
    options: [
      "For immediate user input updates like typing in a text field",
      "For heavy computations that might freeze the UI",
      "For network requests and API calls",
      "For simple state updates that don't affect performance"
    ],
    correct: 1
  },
  {
    question: "What does the isPending value from useTransition indicate?",
    options: [
      "Whether the component is about to unmount",
      "Whether a network request is pending",
      "Whether a transition state update is currently in progress",
      "Whether the component is rendering for the first time"
    ],
    correct: 2
  }
];
