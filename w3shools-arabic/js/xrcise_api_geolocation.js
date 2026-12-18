qobjects = [
  {
    question: "On which pages does the Geolocation API work?",
    options: [
      "On all pages, both HTTP and HTTPS",
      "Only on non-secure pages, such as HTTP",
      "Only on secure contexts, such as HTTPS"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_api_geolocation1.htm"
  },
  {
    question: "Which method returns the user's position, and continues to return updated positions as the user moves?",
    options: [
      "<code>getCurrentPosition()</code>",
      "<code>clearWatch()</code>",
      "<code>trackPosition()</code>",
      "<code>watchPosition()</code>"
    ],
    correct: 3
  },
  {
    question: "What is <code class='w3-codespan'>showError</code> used for in this code?<br><code class='codeblock'>navigator.geolocation.getCurrentPosition(showPosition, showError);</code>",
    options: [
      "It is a function to run if it fails to get the user's location",
      "It is a function that stops the position updates",
      "It is a function that shows the position on a map"
    ],
    correct: 0
  }
]
