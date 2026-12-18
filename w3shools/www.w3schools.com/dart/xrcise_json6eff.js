qobjects = [
  {
    question: "Which library has the <code>jsonEncode()</code> and <code>jsonDecode()</code> functions?",
    options: [
      "<code>dart:convert</code>",
      "<code>dart:json</code>",
      "<code>dart:io</code>",
      "<code>dart:core</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_json1.htm"
  },
  {
    draganddroptext: "<code>Map&lt;String, dynamic&gt; user = ___('{\"name\": \"Liam\"}');</code>",
    draganddropquestion: "Complete the code to turn the JSON string into a Dart map.",
    options: [
      "jsonEncode",
      "jsonDecode",
      "jsonParse",
      "toJson"
    ],
    correct: [
      1
    ]
  },
  {
    question: "What does a <code>toJson()</code> method in a class usually return?",
    options: [
      "A list of the names of the methods",
      "Nothing",
      "A map with the values of the fields",
      "A new object of the class"
    ],
    correct: 2
  }
];
