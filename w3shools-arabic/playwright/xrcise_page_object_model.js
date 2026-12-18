qobjects = [
  {
    question: "In the Page Object Model, what does each page of your app get?",
    options: ["Its own test file","Its own class","Its own browser","Its own config file"],
    correct: 1
  },
  {
    fillintheblanks: "exercise_page_object_model1.htm"
  },
  {
    draganddroptext: "<code>async addTodo(text) {<br>&nbsp;&nbsp;await ___.newTodo.fill(text);<br>&nbsp;&nbsp;await this.addButton.___();<br>}</code>",
    draganddropquestion: "Complete the page object method that adds a todo.",
    options: ["this","page","click","fill"],
    correct: [0,2]
  },
  {
    question: "Where should most checks (expect calls) stay when you use page objects?",
    options: ["In the page object","In the test","In the config file","In a separate expect file"],
    correct: 1
  }
];
