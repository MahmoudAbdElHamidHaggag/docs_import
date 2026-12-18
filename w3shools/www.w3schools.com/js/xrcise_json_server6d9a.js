qobjects = [
  {
    question: "The file <code class='w3-codespan'>products.json</code> contains a JSON array. What does <code class='w3-codespan'>await response.json()</code> return?",
    options: [
      "A JSON string",
      "A JavaScript array",
      "An XML document",
      "The number of items in the file"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_json_server1.htm"
  },
  {
    draganddroptext: "<code>fetch(\"/api/person\", {<br>&nbsp;&nbsp;method: ___,<br>&nbsp;&nbsp;headers: {\"Content-Type\": ___},<br>&nbsp;&nbsp;body: ___<br>});</code>",
    draganddropquestion: "Send the person object to the server as JSON. Use the POST method.",
    options: [
      "<code>\"GET\"</code>",
      "<code>JSON.stringify(person)</code>",
      "<code>\"text/html\"</code>",
      "<code>\"POST\"</code>",
      "<code>JSON.parse(person)</code>",
      "<code>\"application/json\"</code>",
      "<code>person</code>"
    ],
    correct: [3, 5, 1]
  }
]
