window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "class_self",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class called <code class='w3-codespan'>Car</code></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>__init__</code> method with a <code class='w3-codespan'>brand</code> parameter, and store it as a property</li>" +
        "<li style='margin-top:8px'>Add a method called <code class='w3-codespan'>show</code> that prints the brand</li>" +
        "<li style='margin-top:8px'>Create an object <code class='w3-codespan'>c1</code> of the <code class='w3-codespan'>Car</code> class with brand <strong>\"Ford\"</strong></li>" +
        "<li style='margin-top:8px'>Call the <code class='w3-codespan'>show</code> method on <code class='w3-codespan'>c1</code></li>" +
        "</ol>",
      starter:
        "# Create the Car class\n\n\n\n\n\n\n" +
        "# Create an object\n\n" +
        "# Call the show method\n\n",
      solution:
        "# Create the Car class\n" +
        "class Car:\n" +
        "  def __init__(self, brand):\n" +
        "    self.brand = brand\n\n" +
        "  def show(self):\n" +
        "    print(self.brand)\n\n" +
        "# Create an object\n" +
        "c1 = Car(\"Ford\")\n\n" +
        "# Call the show method\n" +
        "c1.show()\n",
      requirements: [
        { type: "regex", id: "hasClass", label: "Create class <code class=\"w3-codespan\">Car</code>", pattern: "^[^#\\n]*class\\s+Car\\s*:", flags: "m", linePattern: "class\\s+Car\\s*:", lineFlags: "" },
        { type: "regex", id: "hasInit", label: "Add <code class=\"w3-codespan\">__init__</code> with <code class=\"w3-codespan\">self</code> and <code class=\"w3-codespan\">brand</code>", pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*self\\s*,\\s*brand\\s*\\)", flags: "m", linePattern: "def\\s+__init__\\s*\\(|self\\.brand\\s*=\\s*brand", lineFlags: "" },
        { type: "regex", id: "hasShow", label: "Add method <code class=\"w3-codespan\">show(self)</code> that prints <code class=\"w3-codespan\">self.brand</code>", pattern: "^[^#\\n]*def\\s+show\\s*\\(\\s*self\\s*\\)\\s*:[\\s\\S]*?print\\s*\\(\\s*self\\.brand\\s*\\)", flags: "m", linePattern: "def\\s+show\\s*\\(|print\\s*\\(\\s*self\\.brand", lineFlags: "" },
        { type: "regex", id: "hasObj", label: "Create <code class=\"w3-codespan\">c1 = Car(\"Ford\")</code>", pattern: "^[^#\\n]*c1\\s*=\\s*Car\\s*\\(\\s*[\"']Ford[\"']\\s*\\)", flags: "m", linePattern: "c1\\s*=\\s*Car\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasCall", label: "Call <code class=\"w3-codespan\">c1.show()</code>", pattern: "^[^#\\n]*c1\\.show\\s*\\(\\)", flags: "m", linePattern: "c1\\.show\\s*\\(\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*brand", flags: "m", msg: "The first parameter of <code class='w3-codespan'>__init__</code> must be <code class='w3-codespan'>self</code>." },
        { pattern: "^[^#\\n]*def\\s+show\\s*\\(\\s*\\)", flags: "m", msg: "Don't forget <code class='w3-codespan'>self</code>: <code class='w3-codespan'>def show(self)</code>." },
        { pattern: "^\\s*#\\s*(print|import|class|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
