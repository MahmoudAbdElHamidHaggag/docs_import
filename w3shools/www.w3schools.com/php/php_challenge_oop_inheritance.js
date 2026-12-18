window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "oop_inheritance",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class named <code class='w3-codespan'>Animal</code> with a method <code class='w3-codespan'>eat()</code> that prints <strong>Eating</strong></li>" +
        "<li style='margin-top:8px'>Create a class named <code class='w3-codespan'>Dog</code> that <strong>extends</strong> <code class='w3-codespan'>Animal</code> and has its own method <code class='w3-codespan'>bark()</code> that prints <strong>Woof</strong></li>" +
        "<li style='margin-top:8px'>Create a <code class='w3-codespan'>Dog</code> object and call <code class='w3-codespan'>eat()</code> and then <code class='w3-codespan'>bark()</code> on it</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>Eating</code><br><code class='w3-codespan'>Woof</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "class Animal {\n" +
        "  public function eat() {\n" +
        "    echo \"Eating\\n\";\n" +
        "  }\n" +
        "}\n" +
        "class Dog extends Animal {\n" +
        "  public function bark() {\n" +
        "    echo \"Woof\\n\";\n" +
        "  }\n" +
        "}\n" +
        "$dog = new Dog();\n" +
        "$dog->eat();\n" +
        "$dog->bark();\n" +
        "?>\n",
      expectedOutput: "Eating\nWoof",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "animalClass",
          label: "Create the <strong>Animal</strong> class with <strong>eat()</strong>",
          pattern: "^[^/#\\n]*\\bclass\\s+Animal\\b[\\s\\S]*?\\bfunction\\s+eat\\s*\\(",
          flags: "im",
          linePattern: "\\bclass\\s+Animal\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "dogExtends",
          label: "Create <strong>Dog</strong> that <strong>extends</strong> Animal",
          pattern: "^[^/#\\n]*\\bclass\\s+Dog\\s+extends\\s+Animal\\b",
          flags: "im",
          linePattern: "\\bclass\\s+Dog\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "callBoth",
          label: "Create a Dog object and call <strong>eat()</strong> on it",
          pattern: "^[^/#\\n]*\\bnew\\s+Dog\\b[\\s\\S]*->\\s*eat\\s*\\(",
          flags: "im",
          linePattern: "->\\s*(eat|bark)\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
