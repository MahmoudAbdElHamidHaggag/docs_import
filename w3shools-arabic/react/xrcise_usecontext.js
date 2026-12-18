const qobjects = [
  {
    draganddroptext: "<code>import { useState } from 'react';<br>import { createContext } from 'react';<br>import { ___ } from 'react';<br><br>const UserContext = ___;<br><br>function Component1() {<br>&nbsp;&nbsp;const [user, setUser] = useState('John');<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;UserContext.Provider value={user}&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;Component2 /&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/UserContext.Provider&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to create and use a Context Provider:",
    options: [
      "<code>createContext</code>",
      "<code>useRef</code>",
      "<code>Provider</code>",
      "<code>value</code>",
      "<code>useContext</code>",
      "<code>user</code>"
    ],
    correct: [4, 0]
  },
  {
    question: "What is the correct way to access context value in a child component?",
    options: [
      "<code>const value = UserContext.value;</code>",
      "<code>const value = useContext(UserContext);</code>",
      "<code>const value = UserContext.getValue();</code>",
      "<code>const { value } = UserContext;</code>"
    ],
    correct: 1
  },
  {
    question: "What is the main problem that React Context solves?",
    options: [
      "State management in small components",
      "Prop drilling through nested components",
      "Component styling",
      "Event handling between components"
    ],
    correct: 1
  }
];
