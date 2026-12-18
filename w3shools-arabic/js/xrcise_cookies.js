qobjects = [
  {
    question: "What does this code store in <code class='w3-codespan'>x</code>?<br><code class='codeblock'>let x = document.cookie;</code>",
    options: [
      "An array of cookie objects",
      "All cookies in one string, like <code>cookie1=value; cookie2=value;</code>",
      "Only the newest cookie",
      "The expiry date of each cookie"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_cookies1.htm"
  },
  {
    question: "How do you delete a cookie with JavaScript?",
    options: [
      "Call <code>document.cookie.delete()</code>",
      "Set <code>document.cookie</code> to <code>null</code>",
      "Call <code>document.deleteCookie()</code>",
      "Set the expires parameter to a date in the past"
    ],
    correct: 3
  }
]
