window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "classes_inherit_static",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Inside <code class='w3-codespan'>Car</code>, add a static method <code class='w3-codespan'>hello()</code> that returns <strong>\"Hello!\"</strong></li>" +
        "<li style='margin-top:8px'>Make the <code class='w3-codespan'>Model</code> class extend <code class='w3-codespan'>Car</code></li>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>Model</code> constructor, call <code class='w3-codespan'>super()</code> with <code class='w3-codespan'>brand</code></li>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>myCar</code> from <code class='w3-codespan'>Model</code>, with <strong>\"Ford\"</strong> and <strong>\"Mustang\"</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Hello! I have a Ford, it is a Mustang</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Classes</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "class Car {\n" +
        "  constructor(brand) {\n" +
        "    this.carname = brand;\n" +
        "  }\n" +
        "  present() {\n" +
        "    return \"I have a \" + this.carname;\n" +
        "  }\n" +
        "  // Step 1: add a static method here\n" +
        "\n" +
        "}\n" +
        "\n" +
        "// Step 2: make Model extend Car\n" +
        "class Model {\n" +
        "  constructor(brand, mod) {\n" +
        "    // Step 3: call super here\n" +
        "    this.model = mod;\n" +
        "  }\n" +
        "  show() {\n" +
        "    return this.present() + \", it is a \" + this.model;\n" +
        "  }\n" +
        "}\n" +
        "\n" +
        "// Step 4: create myCar\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = Car.hello() + \" \" + myCar.show();\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Classes</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "class Car {\n" +
        "  constructor(brand) {\n" +
        "    this.carname = brand;\n" +
        "  }\n" +
        "  present() {\n" +
        "    return \"I have a \" + this.carname;\n" +
        "  }\n" +
        "  // Step 1: add a static method here\n" +
        "  static hello() {\n" +
        "    return \"Hello!\";\n" +
        "  }\n" +
        "}\n" +
        "\n" +
        "// Step 2: make Model extend Car\n" +
        "class Model extends Car {\n" +
        "  constructor(brand, mod) {\n" +
        "    // Step 3: call super here\n" +
        "    super(brand);\n" +
        "    this.model = mod;\n" +
        "  }\n" +
        "  show() {\n" +
        "    return this.present() + \", it is a \" + this.model;\n" +
        "  }\n" +
        "}\n" +
        "\n" +
        "// Step 4: create myCar\n" +
        "const myCar = new Model(\"Ford\", \"Mustang\");\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = Car.hello() + \" \" + myCar.show();\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStatic", label: "Add <code class=\"w3-codespan\">static hello()</code> to <code class=\"w3-codespan\">Car</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bstatic\\s+hello\\s*\\(\\s*\\)\\s*\\{\\s*return\\s*\\(?\\s*[\"'`]Hello![\"'`][\\s\\S]*\\b(?:class\\s+Model|Model\\s*=\\s*class)\\b", flags: "m", linePattern: "\\bstatic\\s+hello\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasExtends", label: "Make <code class=\"w3-codespan\">Model</code> extend <code class=\"w3-codespan\">Car</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:class\\s+Model|Model\\s*=\\s*class)\\s+extends\\s+Car\\b", flags: "m", linePattern: "\\bextends\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasSuper", label: "Call <code class=\"w3-codespan\">super(brand)</code> before <code class=\"w3-codespan\">this.model</code> is set", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bsuper\\s*\\(\\s*brand\\s*\\)[\\s\\S]*\\bthis\\.model\\s*=(?!=)", flags: "m", linePattern: "\\bsuper\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasNew", label: "Create <code class=\"w3-codespan\">myCar</code> from <code class=\"w3-codespan\">Model</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bmyCar\\s*=\\s*new\\s+Model\\s*\\(\\s*[\"'`]Ford[\"'`]\\s*,\\s*[\"'`]Mustang[\"'`]\\s*\\)", flags: "m", linePattern: "\\bnew\\s+Model\\s*\\(", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bclass\\s+Model\\s+extend\\s", flags: "", msg: "The keyword is <code class='w3-codespan'>extends</code> (with an s at the end)." },
        { pattern: "^(?:(?!\\/\\/)[^\\n])*\\bsuper\\s*\\(\\s*\\)", flags: "m", msg: "Pass the brand on to the parent class: <code class='w3-codespan'>super(brand)</code>." },
        { pattern: "this\\.model\\s*=\\s*mod\\s*;?\\s*super\\s*\\(", flags: "", msg: "Call <code class='w3-codespan'>super(brand)</code> first. In a child class, you must call <code class='w3-codespan'>super()</code> before you use <code class='w3-codespan'>this</code>." },
        { pattern: "\\bnew\\s+Car\\s*\\(", flags: "", msg: "Create the object from the <code class='w3-codespan'>Model</code> class, so that it also has <code class='w3-codespan'>show()</code>." }
      ]
    }
  ]
};
