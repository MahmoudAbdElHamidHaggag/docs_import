window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "inheritance",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a parent class <code class='w3-codespan'>Animal</code> with an <code class='w3-codespan'>__init__</code> that takes <code class='w3-codespan'>name</code></li>" +
        "<li style='margin-top:8px'>Add a method <code class='w3-codespan'>speak</code> that prints the name</li>" +
        "<li style='margin-top:8px'>Create a child class <code class='w3-codespan'>Dog</code> that inherits from <code class='w3-codespan'>Animal</code></li>" +
        "<li style='margin-top:8px'>Create an object <code class='w3-codespan'>d1 = Dog(\"Rex\")</code></li>" +
        "<li style='margin-top:8px'>Call <code class='w3-codespan'>d1.speak()</code></li>" +
        "</ol>",
      starter:
        "# Create the Animal class\n\n\n\n\n\n\n" +
        "# Create the Dog class (inherits from Animal)\n\n\n" +
        "# Create an object\n\n" +
        "# Call the speak method\n\n",
      solution:
        "# Create the Animal class\n" +
        "class Animal:\n" +
        "  def __init__(self, name):\n" +
        "    self.name = name\n\n" +
        "  def speak(self):\n" +
        "    print(self.name)\n\n" +
        "# Create the Dog class (inherits from Animal)\n" +
        "class Dog(Animal):\n" +
        "  pass\n\n" +
        "# Create an object\n" +
        "d1 = Dog(\"Rex\")\n\n" +
        "# Call the speak method\n" +
        "d1.speak()\n",
      requirements: [
        { type: "regex", id: "hasAnimal", label: "Create class <code class=\"w3-codespan\">Animal</code>", pattern: "^[^#\\n]*class\\s+Animal\\s*:", flags: "m", linePattern: "class\\s+Animal\\s*:", lineFlags: "" },
        { type: "regex", id: "hasInit", label: "Add <code class=\"w3-codespan\">__init__</code> with name", pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*self\\s*,\\s*name\\s*\\)", flags: "m", linePattern: "def\\s+__init__\\s*\\(|self\\.name\\s*=\\s*name", lineFlags: "" },
        { type: "regex", id: "hasSpeak", label: "Add method <code class=\"w3-codespan\">speak</code> that prints name", pattern: "^[^#\\n]*def\\s+speak\\s*\\(\\s*self\\s*\\)\\s*:[\\s\\S]*?print\\s*\\(\\s*self\\.name\\s*\\)", flags: "m", linePattern: "def\\s+speak\\s*\\(|print\\s*\\(\\s*self\\.name", lineFlags: "" },
        { type: "regex", id: "hasDog", label: "Create <code class=\"w3-codespan\">Dog</code> inheriting from <code class=\"w3-codespan\">Animal</code>", pattern: "^[^#\\n]*class\\s+Dog\\s*\\(\\s*Animal\\s*\\)\\s*:", flags: "m", linePattern: "class\\s+Dog\\s*\\(\\s*Animal\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasObj", label: "Create <code class=\"w3-codespan\">d1 = Dog(\"Rex\")</code>", pattern: "^[^#\\n]*d1\\s*=\\s*Dog\\s*\\(\\s*[\"']Rex[\"']\\s*\\)", flags: "m", linePattern: "d1\\s*=\\s*Dog\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasCall", label: "Call <code class=\"w3-codespan\">d1.speak()</code>", pattern: "^[^#\\n]*d1\\.speak\\s*\\(\\)", flags: "m", linePattern: "d1\\.speak\\s*\\(\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*class\\s+Dog\\s*:", flags: "m", msg: "To inherit, use parentheses: <code class='w3-codespan'>class Dog(Animal):</code>" },
        { pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*name", flags: "m", msg: "The first parameter must be <code class='w3-codespan'>self</code>." },
        { pattern: "^\\s*#\\s*(print|import|class|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
