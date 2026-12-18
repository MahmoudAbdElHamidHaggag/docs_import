qobjects = [
  {
    question: "What happens if you try to create an object from an abstract class?",
    options: [
      "You get an error",
      "Dart creates an empty object",
      "Dart creates an object of the first subclass",
      "It works, but all methods return <code>null</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_abstract_classes1.htm"
  },
  {
    draganddroptext: "<code>abstract class Shape { double area()___ }</code>",
    draganddropquestion: "Complete the code so that <code>area()</code> is an abstract method.",
    options: [
      "{}",
      ";",
      "=&gt; 0;",
      ": abstract;"
    ],
    correct: [
      1
    ]
  },
  {
    question: "What must a subclass of an abstract class do?",
    options: [
      "Override all methods, also the normal ones",
      "Use the <code>abstract</code> keyword too",
      "Override all abstract methods",
      "Nothing, abstract methods are optional"
    ],
    correct: 2
  }
];
