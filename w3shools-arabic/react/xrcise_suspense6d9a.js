const qobjects = [
  {
    question: "What is the main purpose of React Suspense?",
    options: [
      "To display fallback content while components or data load",
      "To manage global state",
      "To handle form submissions",
      "To optimize bundle size"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>import { Suspense, ___ } from 'react';<br><br>const MyComponent = ___(() => import('./MyComponent'));<br><br>function App() {<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;___<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;___={&lt;div&gt;Loading...&lt;/div&gt;}&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;MyComponent /&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/___&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to use lazy loading with Suspense:",
    options: [
      "<code>Suspense</code>",
      "<code>CreatePortal</code>",
      "<code>lazy</code>",
      "<code>From</code>",
      "<code>fallback</code>",
      "<code>Suspense</code>",
      "<code>import</code>",
      "<code>export</code>",
      "<code>lazy</code>"
    ],
    correct: [[2, 8], [2, 8], [0, 5], 4, [0, 5]]
  },
  {
    question: "Which is true about React.lazy()?",
    options: [
      "It can only be used with class components",
      "It enables dynamic imports of components",
      "It automatically caches component data",
      "It requires a Redux store"
    ],
    correct: 1
  },
  {
    question: "What happens if a component wrapped in Suspense throws an error?",
    options: [
      "The fallback content is displayed",
      "The app crashes",
      "The component retries loading automatically",
      "Nothing, the error is silently ignored"
    ],
    correct: 0
  }
];
