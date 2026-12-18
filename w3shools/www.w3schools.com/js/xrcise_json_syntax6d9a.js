qobjects = [
  {
    question: "Which feature is allowed in JavaScript objects, but NOT in JSON?",
    options: [
      "Double-quoted strings",
      "Trailing commas",
      "Square brackets for arrays",
      "A colon between a key and its value"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>___\"name\":\"John\", \"cars\":___\"Ford\", \"BMW\"___ ___</code>",
    draganddropquestion: "Complete the JSON text: an object with the property name, and the property cars, which is an array of two car names.",
    options: [
      "<code>(</code>",
      "<code>[</code>",
      "<code>}</code>",
      "<code>&lt;</code>",
      "<code>{</code>",
      "<code>)</code>",
      "<code>]</code>",
      "<code>&gt;</code>"
    ],
    correct: [4, 1, 6, 2]
  },
  {
    question: "Are these two JSON texts equivalent?<br><code class='codeblock'>{\"name\":\"John\", \"age\":30}</code><br><code class='codeblock'>{<br>&nbsp;&nbsp;\"name\": \"John\",<br>&nbsp;&nbsp;\"age\": 30<br>}</code>",
    options: [
      "No, JSON must be written on one line",
      "No, JSON needs a line break after each property",
      "Yes, whitespace outside strings is ignored"
    ],
    correct: 2
  }
]
