qobjects = [
  {
    question: "Which loop prints both the index and value for each element?",
    options: [
      "<code>for (i, fruit) in fruits.enumerated() { print(&quot;\\(i): \\(fruit)&quot;) }</code>",
      "<code>for fruit in fruits.enumerated { print(fruit) }</code>",
      "<code>for (i, fruit) in fruits { print(&quot;\\(i): \\(fruit)&quot;) }</code>"
    ],
    correct: 0
  },
  {
    draganddroptext: "let fruits = [&quot;Apple&quot;, &quot;Banana&quot;, &quot;Cherry&quot;]<br>fruits.___ { print($0) }",
    draganddropquestion: "Fill in the method to run a closure for each element:",
    options: [
      "<code>map</code>",
      "<code>reduce</code>",
      "<code>forEach</code>"
    ],
    correct: [2]
  },
  {
    fillintheblanks: "exercise_arrays_loop1.htm"
  }
]
