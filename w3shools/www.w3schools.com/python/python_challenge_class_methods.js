window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "class_methods",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class called <code class='w3-codespan'>Rectangle</code></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>__init__</code> method with <code class='w3-codespan'>width</code> and <code class='w3-codespan'>height</code>, and store them as properties</li>" +
        "<li style='margin-top:8px'>Add a method called <code class='w3-codespan'>area</code> that returns the width multiplied by the height</li>" +
        "<li style='margin-top:8px'>Create an object <code class='w3-codespan'>r1</code> with width <strong>5</strong> and height <strong>3</strong></li>" +
        "<li style='margin-top:8px'>Print the area of <code class='w3-codespan'>r1</code></li>" +
        "</ol>",
      starter:
        "# Create the Rectangle class\n\n\n\n\n\n\n\n" +
        "# Create an object\n\n" +
        "# Print the area\n\n",
      solution:
        "# Create the Rectangle class\n" +
        "class Rectangle:\n" +
        "  def __init__(self, width, height):\n" +
        "    self.width = width\n" +
        "    self.height = height\n\n" +
        "  def area(self):\n" +
        "    return self.width * self.height\n\n" +
        "# Create an object\n" +
        "r1 = Rectangle(5, 3)\n\n" +
        "# Print the area\n" +
        "print(r1.area())\n",
      requirements: [
        { type: "regex", id: "hasClass", label: "Create class <code class=\"w3-codespan\">Rectangle</code>", pattern: "^[^#\\n]*class\\s+Rectangle\\s*:", flags: "m", linePattern: "class\\s+Rectangle\\s*:", lineFlags: "" },
        { type: "regex", id: "hasInit", label: "Add <code class=\"w3-codespan\">__init__</code> with width and height", pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*self\\s*,\\s*width\\s*,\\s*height\\s*\\)", flags: "m", linePattern: "def\\s+__init__\\s*\\(|self\\.width\\s*=|self\\.height\\s*=", lineFlags: "" },
        { type: "regex", id: "hasArea", label: "Add method <code class=\"w3-codespan\">area(self)</code> that returns width * height", pattern: "^[^#\\n]*def\\s+area\\s*\\(\\s*self\\s*\\)\\s*:[\\s\\S]*?return\\s+self\\.width\\s*\\*\\s*self\\.height", flags: "m", linePattern: "def\\s+area\\s*\\(|return\\s+self\\.width\\s*\\*\\s*self\\.height", lineFlags: "" },
        { type: "regex", id: "hasObj", label: "Create <code class=\"w3-codespan\">r1 = Rectangle(5, 3)</code>", pattern: "^[^#\\n]*r1\\s*=\\s*Rectangle\\s*\\(\\s*5\\s*,\\s*3\\s*\\)", flags: "m", linePattern: "r1\\s*=\\s*Rectangle\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print <code class=\"w3-codespan\">r1.area()</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*r1\\.area\\s*\\(\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*r1\\.area\\s*\\(\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*def\\s+area\\s*\\(\\s*\\)", flags: "m", msg: "Don't forget <code class='w3-codespan'>self</code>: <code class='w3-codespan'>def area(self)</code>." },
        { pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*width", flags: "m", msg: "The first parameter of <code class='w3-codespan'>__init__</code> must be <code class='w3-codespan'>self</code>." },
        { pattern: "^\\s*#\\s*(print|import|class|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
