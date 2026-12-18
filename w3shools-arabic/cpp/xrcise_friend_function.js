qobjects = [
  {
    draganddroptext: "<code>class Employee {<br>&nbsp;&nbsp;private:<br>&nbsp;&nbsp;&nbsp;&nbsp;int salary;<br><br>&nbsp;&nbsp;public:<br>&nbsp;&nbsp;&nbsp;&nbsp;Employee(int s) { salary = s; }<br>&nbsp;&nbsp;&nbsp;&nbsp;___ void displaySalary(Employee emp);<br>};</code>",
    draganddropquestion: "Drag and drop the correct keyword to declare a friend function.",
    options: ["extern", "private", "public", "protected", "friend"],
    correct: [4]
  },
  {
    question: "What is a friend function in C++?",
    options: [
      "A function that belongs to the class and is public",
      "A non-member function that can access the class's private data",
      "A function that can only access public members"
    ],
    correct: 1
  },
  {
    draganddroptext: "A friend function can access a class's ___ members.",
    draganddropquestion: "Drag and drop the correct term.",
    options: ["private", "public", "protected", "static", "local"],
    correct: [0]
  }
]
