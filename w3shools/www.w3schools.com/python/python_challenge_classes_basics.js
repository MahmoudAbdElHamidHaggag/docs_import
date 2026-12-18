window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "classes_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class called <code class='w3-codespan'>Dog</code></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>__init__</code> method with parameters <code class='w3-codespan'>name</code> and <code class='w3-codespan'>age</code>, and store them as properties using <code class='w3-codespan'>self</code></li>" +
        "<li style='margin-top:8px'>Add a method called <code class='w3-codespan'>bark</code> that prints the dog's name followed by <strong>\" says Woof!\"</strong></li>" +
        "<li style='margin-top:8px'>Create an object <code class='w3-codespan'>d1</code> of the <code class='w3-codespan'>Dog</code> class with name <strong>\"Buddy\"</strong> and age <strong>3</strong></li>" +
        "<li style='margin-top:8px'>Call the <code class='w3-codespan'>bark</code> method on <code class='w3-codespan'>d1</code></li>" +
        "</ol>",
      starter:
        "# Create the Dog class\n" +
        "\n" +
        "# Create an object\n" +
        "\n" +
        "# Call the bark method\n" +
        "\n",
      solution:
        "# Create the Dog class\n" +
        "class Dog:\n" +
        "  def __init__(self, name, age):\n" +
        "    self.name = name\n" +
        "    self.age = age\n" +
        "\n" +
        "  def bark(self):\n" +
        "    print(self.name + \" says Woof!\")\n" +
        "\n" +
        "# Create an object\n" +
        "d1 = Dog(\"Buddy\", 3)\n" +
        "\n" +
        "# Call the bark method\n" +
        "d1.bark()\n",
      requirements: [
        { type: "regex", id: "hasClass", label: "Create class <code class=\"w3-codespan\">Dog</code>", pattern: "^[^#\\n]*class\\s+Dog\\s*:", flags: "m", linePattern: "class\\s+Dog\\s*:", lineFlags: "" },
        { type: "regex", id: "hasInit", label: "Add <code class=\"w3-codespan\">__init__</code> with name and age", pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*self\\s*,\\s*name\\s*,\\s*age\\s*\\)", flags: "m", linePattern: "def\\s+__init__\\s*\\(\\s*self\\s*,\\s*name\\s*,\\s*age|self\\.name\\s*=|self\\.age\\s*=", lineFlags: "" },
        { type: "regex", id: "hasBark", label: "Add method <code class=\"w3-codespan\">bark(self)</code>", pattern: "^[^#\\n]*def\\s+bark\\s*\\(\\s*self\\s*\\)\\s*:[\\s\\S]*?print\\s*\\(", flags: "m", linePattern: "def\\s+bark\\s*\\(\\s*self\\s*\\)|print\\s*\\(\\s*self\\.name", lineFlags: "" },
        { type: "regex", id: "hasObject", label: "Create object <code class=\"w3-codespan\">d1 = Dog(\"Buddy\", 3)</code>", pattern: "^[^#\\n]*class\\s+Dog[\\s\\S]*^[^#\\n]*d1\\s*=\\s*Dog\\s*\\(\\s*[\"']Buddy[\"']\\s*,\\s*3\\s*\\)", flags: "m", linePattern: "d1\\s*=\\s*Dog\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasCallBark", label: "Call <code class=\"w3-codespan\">d1.bark()</code>", pattern: "^[^#\\n]*d1\\s*=\\s*Dog[\\s\\S]*^[^#\\n]*d1\\.bark\\s*\\(\\)", flags: "m", linePattern: "d1\\.bark\\s*\\(\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*name", flags: "m", msg: "The <code class='w3-codespan'>__init__</code> method must have <code class='w3-codespan'>self</code> as the first parameter." },
        { pattern: "^[^#\\n]*def\\s+bark\\s*\\(\\)\\s*:", flags: "m", msg: "Methods need <code class='w3-codespan'>self</code> as the first parameter: <code class='w3-codespan'>def bark(self):</code>" },
        { pattern: "^[^#\\n]*d1\\s*=\\s*Dog\\s*\\([\\s\\S]*^[^#\\n]*class\\s+Dog", flags: "m", msg: "Define the class <strong>before</strong> creating an object from it." },
        { pattern: "^\\s*#\\s*(print|import|class|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
