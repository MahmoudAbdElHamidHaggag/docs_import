window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "magic_methods",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class called <code class='w3-codespan'>Point</code></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>__init__</code> method with <code class='w3-codespan'>x</code> and <code class='w3-codespan'>y</code>, and store them as properties</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>__repr__</code> method that returns <code class='w3-codespan'>f\"Point({x}, {y})\"</code></li>" +
        "<li style='margin-top:8px'>Create an object <code class='w3-codespan'>p1</code> with x <strong>2</strong> and y <strong>3</strong></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>p1</code></li>" +
        "</ol>",
      starter:
        "# Create the Point class\n\n\n\n\n\n\n\n" +
        "# Create an object\n\n" +
        "# Print it\n\n",
      solution:
        "# Create the Point class\n" +
        "class Point:\n" +
        "  def __init__(self, x, y):\n" +
        "    self.x = x\n" +
        "    self.y = y\n\n" +
        "  def __repr__(self):\n" +
        "    return f\"Point({self.x}, {self.y})\"\n\n" +
        "# Create an object\n" +
        "p1 = Point(2, 3)\n\n" +
        "# Print it\n" +
        "print(p1)\n",
      requirements: [
        { type: "regex", id: "hasClass", label: "Create class <code class=\"w3-codespan\">Point</code>", pattern: "^[^#\\n]*class\\s+Point\\s*:", flags: "m", linePattern: "class\\s+Point\\s*:", lineFlags: "" },
        { type: "regex", id: "hasInit", label: "Add <code class=\"w3-codespan\">__init__</code> with x and y", pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*self\\s*,\\s*x\\s*,\\s*y\\s*\\)", flags: "m", linePattern: "def\\s+__init__\\s*\\(|self\\.x\\s*=|self\\.y\\s*=", lineFlags: "" },
        { type: "regex", id: "hasRepr", label: "Add <code class=\"w3-codespan\">__repr__(self)</code> that returns a Point string", pattern: "^[^#\\n]*def\\s+__repr__\\s*\\(\\s*self\\s*\\)\\s*:[\\s\\S]*?return", flags: "m", linePattern: "def\\s+__repr__\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasObj", label: "Create <code class=\"w3-codespan\">p1 = Point(2, 3)</code>", pattern: "^[^#\\n]*p1\\s*=\\s*Point\\s*\\(\\s*2\\s*,\\s*3\\s*\\)", flags: "m", linePattern: "p1\\s*=\\s*Point\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print <code class=\"w3-codespan\">p1</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*p1\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*p1\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*def\\s+__repr__\\s*\\(\\s*\\)", flags: "m", msg: "Don't forget <code class='w3-codespan'>self</code>: <code class='w3-codespan'>def __repr__(self)</code>." },
        { pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*x", flags: "m", msg: "The first parameter of <code class='w3-codespan'>__init__</code> must be <code class='w3-codespan'>self</code>." },
        { pattern: "^\\s*#\\s*(print|import|class|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
