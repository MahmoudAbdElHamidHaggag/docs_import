window.questLesson = {
  language: "java",
  title: "Create Variables",
  steps: [
    {
      type: "learn",
      speech:
        "<p>Variables are containers for storing values.</p>" +
        "<p>You can store a value in a variable and use it later.</p>"
    },
    {
      type: "learn",
      speech:
        "<p>In Java, there are different <b>types</b> of variables.</p>" +
        "<p>The type tells Java what kind of value the variable can store, for example:</p>" +
        "<ul>" +
        "<li><code>String</code> stores text, such as \"Hello\".</li>" +
        "<li><code>int</code> stores integers, such as 123 or -123.</li>" +
        "</ul>"
    },
    {
      type: "choice",
      speech: "<p>True or False:<br>To create a variable in Java, you must specify the type first.</p>",
      options: ["True", "False"],
      correct: 0,
      whyCorrect: "In Java, you specify the variable's type before its name, like `int score = 100;`.",
      whyWrong: "Java needs to know what type of value a variable will store, so you specify the type first, like `String name = \"John\";`."
    },
    {
      type: "learn",
      speech:
        "<p>To create a variable, pick a type, give it a proper name, and use <code>=</code> to assign it a value.</p>" +
        "<p>Here, we create a <code>String</code> variable called <code>name</code> with the value <code>\"John\"</code>:</p>",
      codeOnly: true,
      code: "String name = \"John\";"
    },
    {
      type: "fill",
      code: true,
      speech: "<p>Create a <code>String</code> variable named <code>carName</code> and assign <code>Volvo</code> to it.</p>",
      text: "[blank] [blank] = [blank];",
      tiles: ["String", "carName", "\"Volvo\"", "int"],
      answer: ["String", "carName", "\"Volvo\""],
      whyCorrect: "`String` tells Java that the variable stores text. `carName` is the variable name, and `\"Volvo\"` is the text stored in it.",
      whyWrong: "`String` tells Java that the variable stores text. `carName` is the variable name, and `\"Volvo\"` is the text stored in it."
    },
    {
      type: "learn",
      speech:
        "<p>To print the value of a variable in Java, put the variable name inside <code>println()</code>, like in the code below.</p>" +
        "<p>Click the RESULT button to see what is actually printed.</p>",
      toggle: true,
      code: "String name = \"John\";\nSystem.out.println(name);",
      result: "John"
    },
    {
      type: "output",
      speech: "<p>What will this code output?</p>",
      speechCode: "String city = \"London\";\nSystem.out.println(city);",
      options: ["<p>city</p>", "<p>String</p>", "<p>London</p>", "<p>Error</p>"],
      correct: 2,
      whyCorrect: "`\"London\"` is stored in the `city` variable. When we print `city`, Java displays the value stored inside it: London.",
      whyWrong: "`\"London\"` is stored in the `city` variable. When we print `city`, Java displays the value stored inside it: London."
    },
    {
      type: "error",
      speech: "<p>Find the error in this code:</p>",
      lines: ["String country = \"Norway\";", "String capital = \"Oslo\";", "String city = Oslo;"],
      correct: 2,
      whyCorrect: "`Oslo` is text, so it must be inside double quotes.",
      whyWrong: "Look at the value assigned to `city`. Text values need double quotes, like `\"Oslo\"`."
    }
  ]
};
