window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "polymorphism",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class <code class='w3-codespan'>Cat</code> with a method <code class='w3-codespan'>sound</code> that prints <strong>\"Meow\"</strong></li>" +
        "<li style='margin-top:8px'>Create a class <code class='w3-codespan'>Fox</code> with a method <code class='w3-codespan'>sound</code> that prints <strong>\"Wa-pa-pa-pa-pa-pow!\"</strong></li>" +
        "<li style='margin-top:8px'>Create objects <code class='w3-codespan'>c1 = Cat()</code> and <code class='w3-codespan'>f1 = Fox()</code></li>" +
        "<li style='margin-top:8px'>Call <code class='w3-codespan'>sound()</code> on both objects</li>" +
        "</ol>",
      starter:
        "# Create the Cat class\n\n\n\n" +
        "# Create the Fox class\n\n\n\n" +
        "# Create objects and loop\n\n\n\n",
      solution:
        "# Create the Cat class\n" +
        "class Cat:\n" +
        "  def sound(self):\n" +
        "    print(\"Meow\")\n\n" +
        "# Create the Fox class\n" +
        "class Fox:\n" +
        "  def sound(self):\n" +
        "    print(\"Wa-pa-pa-pa-pa-pow!\")\n\n" +
        "# Create objects and loop\n" +
        "c1 = Cat()\n" +
        "f1 = Fox()\n\n" +
        "for animal in (c1, f1):\n" +
        "  animal.sound()\n",
      requirements: [
        { type: "regex", id: "hasCat", label: "Create class <code class=\"w3-codespan\">Cat</code> with <code class=\"w3-codespan\">sound</code> method", pattern: "^[^#\\n]*class\\s+Cat\\s*:[\\s\\S]*?def\\s+sound\\s*\\(\\s*self\\s*\\)\\s*:[\\s\\S]*?print\\s*\\(\\s*[\"']Meow[\"']\\s*\\)", flags: "m", linePattern: "class\\s+Cat|print\\s*\\(\\s*[\"']Meow[\"']", lineFlags: "" },
        { type: "regex", id: "hasFox", label: "Create class <code class=\"w3-codespan\">Fox</code> with <code class=\"w3-codespan\">sound</code> method", pattern: "^[^#\\n]*class\\s+Fox\\s*:[\\s\\S]*?def\\s+sound\\s*\\(\\s*self\\s*\\)\\s*:[\\s\\S]*?print\\s*\\(\\s*[\"']Wa-pa-pa-pa-pa-pow![\"']\\s*\\)", flags: "m", linePattern: "class\\s+Fox|def\\s+sound\\s*\\(|print\\s*\\(\\s*[\"']Wa-pa-pa-pa-pa-pow![\"']", lineFlags: "" },
        { type: "regex", id: "hasObjects", label: "Create <code class=\"w3-codespan\">c1 = Cat()</code> and <code class=\"w3-codespan\">f1 = Fox()</code>", pattern: "^[^#\\n]*f1\\s*=\\s*Fox\\s*\\(\\)", flags: "m", linePattern: "f1\\s*=\\s*Fox\\s*\\(\\)|c1\\s*=\\s*Cat\\s*\\(\\)", lineFlags: "" },
        { type: "regex", id: "hasCallSound", label: "Call <code class=\"w3-codespan\">sound()</code> on both objects", pattern: "^[^#\\n]*(?:f1\\.sound\\s*\\(\\)|for\\s+\\w+\\s+in\\s+[\\s\\S]*?\\.sound\\s*\\(\\))", flags: "m", linePattern: "\\.sound\\s*\\(\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*def\\s+sound\\s*\\(\\s*\\)", flags: "m", msg: "Don't forget <code class='w3-codespan'>self</code>: <code class='w3-codespan'>def sound(self)</code>." },
        { pattern: "^\\s*#\\s*(print|import|class|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
