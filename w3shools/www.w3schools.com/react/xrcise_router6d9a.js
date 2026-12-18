const qobjects = [
  {
    question: "What is the main purpose of React Router?",
    options: [
      "To create multiple separate HTML pages",
      "To handle navigation between different views in a single-page application",
      "To handle HTTP requests to the backend"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>import { ___, Routes, Route, Link } from 'react-router-dom';<br><br>function App() {<br>&nbsp;&nbsp;return (<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;___&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;nav&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;Link to=\"/about\"&gt;About&lt;/___&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/nav&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;Routes&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;Route ___=\"/about\" element={&lt;About /&gt;} /&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/Routes&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/___&gt;<br>&nbsp;&nbsp;);<br>}</code>",
    draganddropquestion: "Complete the code to set up basic routing:",
    options: [
      "<code>BrowserRouter</code>",
      "<code>BrowserRouter</code>",
      "<code>BrowserRouter</code>",
      "<code>Link</code>",
      "<code>Router</code>",
      "<code>NavLink</code>",
      "<code>path</code>",
      "<code>to</code>",
      "<code>url</code>",
      "<code>Navigate</code>",
      "<code>Outlet</code>",
      "<code>Switch</code>"
    ],
    correct: [[0, 1, 2], [0, 1, 2], 3, 6, [0, 1, 2]]
  },
  {
    question: "How do you create a dynamic route with URL parameters in React Router?",
    options: [
      "Using {parameter} in the path",
      "Using $parameter in the path",
      "Using :parameter in the path (e.g., /user/:id)",      
      "Using [parameter] in the path"
    ],
    correct: 2
  },
  {
    question: "Which hook do you use to access URL parameters in a component?",
    options: [
      "useRouter",
      "useLocation",
      "useNavigate",
      "useParams"      
    ],
    correct: 3
  }
];
