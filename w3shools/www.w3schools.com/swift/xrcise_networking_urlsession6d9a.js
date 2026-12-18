qobjects = [
  {
    question: "Which call fetches data with async/await?",
    options: [
      "let (data, _) = try await URLSession.shared.data(from: url)",
      "URLSession.shared.get(url)",
      "URLSession.dataTask(with:)"
    ],
    correct: 0
  },
  {
    draganddroptext: "var req = URLRequest(url: url); req.httpMethod = \"___\"",
    draganddropquestion: "Fill in the HTTP method used to send JSON:",
    options: [
      "POST",
      "GET",
      "PUT"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_networking_urlsession1.htm"
  }
]
