window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "inline_block_compare",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.inline</code> display to <strong>inline</strong> (notice: width/height are ignored)</li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.block</code> display to <strong>block</strong> (each takes a full row)</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>.inline-block</code> rule: set display to <strong>inline-block</strong>, width to <strong>150px</strong>, and height to <strong>50px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "span {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 5px;\n" +
        "  width: 150px;\n" +
        "  height: 50px;\n" +
        "  margin: 5px;\n" +
        "}\n" +
        "\n" +
        ".inline {\n" +
        "  /* display */\n" +
        "}\n" +
        "\n" +
        ".block {\n" +
        "  /* display */\n" +
        "}\n" +
        "\n" +
        "/* add .inline-block rule */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h3>display: inline</h3>\n" +
        "<span class=\"inline\">One</span>\n" +
        "<span class=\"inline\">Two</span>\n" +
        "<span class=\"inline\">Three</span>\n" +
        "\n" +
        "<h3>display: block</h3>\n" +
        "<span class=\"block\">One</span>\n" +
        "<span class=\"block\">Two</span>\n" +
        "<span class=\"block\">Three</span>\n" +
        "\n" +
        "<h3>display: inline-block</h3>\n" +
        "<span class=\"inline-block\">One</span>\n" +
        "<span class=\"inline-block\">Two</span>\n" +
        "<span class=\"inline-block\">Three</span>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "span {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 5px;\n" +
        "  width: 150px;\n" +
        "  height: 50px;\n" +
        "  margin: 5px;\n" +
        "}\n" +
        "\n" +
        ".inline {\n" +
        "  display: inline;\n" +
        "}\n" +
        "\n" +
        ".block {\n" +
        "  display: block;\n" +
        "}\n" +
        "\n" +
        ".inline-block {\n" +
        "  display: inline-block;\n" +
        "  width: 150px;\n" +
        "  height: 50px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h3>display: inline</h3>\n" +
        "<span class=\"inline\">One</span>\n" +
        "<span class=\"inline\">Two</span>\n" +
        "<span class=\"inline\">Three</span>\n" +
        "\n" +
        "<h3>display: block</h3>\n" +
        "<span class=\"block\">One</span>\n" +
        "<span class=\"block\">Two</span>\n" +
        "<span class=\"block\">Three</span>\n" +
        "\n" +
        "<h3>display: inline-block</h3>\n" +
        "<span class=\"inline-block\">One</span>\n" +
        "<span class=\"inline-block\">Two</span>\n" +
        "<span class=\"inline-block\">Three</span>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasInline", label: "Set <code class=\"w3-codespan\">.inline</code> display to <strong>inline</strong>", pattern: "\\.inline\\s*\\{[^}]*display\\s*:\\s*inline\\s*[;}]", flags: "", linePattern: "^\\s+display\\s*:\\s*inline\\s*;", lineFlags: "" },
        { type: "regex", id: "hasBlock", label: "Set <code class=\"w3-codespan\">.block</code> display to <strong>block</strong>", pattern: "\\.block\\s*\\{[^}]*display\\s*:\\s*block", flags: "i", linePattern: "^\\s+display\\s*:\\s*block", lineFlags: "i" },
        { type: "regex", id: "hasIB", label: "Add <code class=\"w3-codespan\">.inline-block</code> with display <strong>inline-block</strong>", pattern: "\\.inline-block\\s*\\{[^}]*display\\s*:\\s*inline-block", flags: "i", linePattern: "^\\.inline-block|^\\s+display\\s*:\\s*inline-block", lineFlags: "i", lineScope: "^\\.inline-block\\s*\\{" },
        { type: "regex", id: "hasIBWidth", label: "Set <code class=\"w3-codespan\">.inline-block</code> width to <strong>150px</strong>", pattern: "\\.inline-block\\s*\\{[^}]*width\\s*:\\s*150px", flags: "i", linePattern: "^\\.inline-block|^\\s+width\\s*:\\s*150px", lineFlags: "i", lineScope: "^\\.inline-block\\s*\\{" },
        { type: "regex", id: "hasIBHeight", label: "Set <code class=\"w3-codespan\">.inline-block</code> height to <strong>50px</strong>", pattern: "\\.inline-block\\s*\\{[^}]*height\\s*:\\s*50px", flags: "i", linePattern: "^\\.inline-block|^\\s+height\\s*:\\s*50px", lineFlags: "i", lineScope: "^\\.inline-block\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "\\.inline\\s*\\{[^}]*display\\s*:\\s*inline-block", flags: "i", msg: "The .inline class should use <code class='w3-codespan'>display: inline</code>, not <code class='w3-codespan'>inline-block</code>. Compare all three to see the difference!" }
      ]
    }
  ]
};
