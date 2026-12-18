window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "classes",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class called <code class='w3-codespan'>Person</code></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>__init__</code> method that takes <code class='w3-codespan'>name</code> and <code class='w3-codespan'>age</code> as parameters</li>" +
        "<li style='margin-top:8px'>Add a method called <code class='w3-codespan'>greet</code> that prints <strong>\"Hello, my name is \"</strong> followed by the name</li>" +
        "<li style='margin-top:8px'>Create an object <code class='w3-codespan'>p1</code> of the class with name <strong>\"John\"</strong> and age <strong>36</strong></li>" +
        "<li style='margin-top:8px'>Call the <code class='w3-codespan'>greet</code> method on <code class='w3-codespan'>p1</code></li>" +
        "</ol>",
      starter:
        "# Create a class\n\n\n\n\n\n\n\n" +
        "# Create an object\n\n" +
        "# Call the greet method\n\n",
      solution:
        "# Create a class\n" +
        "class Person:\n" +
        "  def __init__(self, name, age):\n" +
        "    self.name = name\n" +
        "    self.age = age\n\n" +
        "  def greet(self):\n" +
        "    print(\"Hello, my name is \" + self.name)\n\n" +
        "# Create an object\n" +
        "p1 = Person(\"John\", 36)\n\n" +
        "# Call the greet method\n" +
        "p1.greet()\n",
      requirements: [
        { type: "regex", id: "hasClass", label: "Create class <code class=\"w3-codespan\">Person</code>", pattern: "^[^#\\n]*class\\s+Person\\s*[:(]", flags: "m", linePattern: "class\\s+Person", lineFlags: "" },
        { type: "regex", id: "hasInit", label: "Add <code class=\"w3-codespan\">__init__</code> method with <code class=\"w3-codespan\">name</code> and <code class=\"w3-codespan\">age</code>", pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*self\\s*,\\s*name\\s*,\\s*age\\s*\\)", flags: "m", linePattern: "def\\s+__init__\\s*\\(|self\\.name\\s*=|self\\.age\\s*=", lineFlags: "" },
        { type: "regex", id: "hasGreet", label: "Add <code class=\"w3-codespan\">greet</code> method", pattern: "^[^#\\n]*def\\s+greet\\s*\\(\\s*self\\s*\\)", flags: "m", linePattern: "def\\s+greet\\s*\\(|print\\s*\\(\\s*[\"']Hello, my name is", lineFlags: "" },
        { type: "regex", id: "hasObj", label: "Create object <code class=\"w3-codespan\">p1</code> with <strong>\"John\"</strong> and <strong>36</strong>", pattern: "^[^#\\n]*class\\s+Person[\\s\\S]*^[^#\\n]*p1\\s*=\\s*Person\\s*\\(\\s*[\"']John[\"']\\s*,\\s*36\\s*\\)", flags: "m", linePattern: "p1\\s*=\\s*Person\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasCall", label: "Call <code class=\"w3-codespan\">p1.greet()</code>", pattern: "^[^#\\n]*p1\\s*=\\s*Person\\s*\\([\\s\\S]*^[^#\\n]*p1\\.greet\\s*\\(\\)", flags: "m", linePattern: "p1\\.greet\\s*\\(\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*def\\s+__init__\\s*\\([^s]", flags: "m", msg: "The first parameter of <code class='w3-codespan'>__init__</code> must be <code class='w3-codespan'>self</code>." },
        { pattern: "^[^#\\n]*def\\s+greet\\s*\\(\\s*\\)", flags: "m", msg: "Don't forget the <code class='w3-codespan'>self</code> parameter: <code class='w3-codespan'>def greet(self)</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
