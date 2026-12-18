window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "inheritance_keywords",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Force the link to inherit the parent's color: set <code class='w3-codespan'>.card a</code> color to <strong>inherit</strong></li>" +
        "<li style='margin-top:8px'>Reset the border on <code class='w3-codespan'>.card p</code> to its default: set border to <strong>initial</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".card {\n" +
        "  color: dimgray;\n" +
        "  border: 2px solid #04AA6D;\n" +
        "  padding: 15px;\n" +
        "  width: 300px;\n" +
        "}\n" +
        "\n" +
        ".card a {\n" +
        "  /* color: inherit from parent */\n" +
        "}\n" +
        "\n" +
        ".card p {\n" +
        "  /* border: reset to default */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"card\">\n" +
        "  <h3>CSS Inheritance</h3>\n" +
        "  <p>Links normally don't inherit color. Use <b>inherit</b> to force it.</p>\n" +
        "  <a href=\"#\">This link inherits the card color</a>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".card {\n" +
        "  color: dimgray;\n" +
        "  border: 2px solid #04AA6D;\n" +
        "  padding: 15px;\n" +
        "  width: 300px;\n" +
        "}\n" +
        "\n" +
        ".card a {\n" +
        "  color: inherit;\n" +
        "}\n" +
        "\n" +
        ".card p {\n" +
        "  border: initial;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"card\">\n" +
        "  <h3>CSS Inheritance</h3>\n" +
        "  <p>Links normally don't inherit color. Use <b>inherit</b> to force it.</p>\n" +
        "  <a href=\"#\">This link inherits the card color</a>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasInherit", label: "Set <code class=\"w3-codespan\">.card a</code> color to <strong>inherit</strong>", pattern: "\\.card\\s+a\\s*\\{[^}]*color\\s*:\\s*inherit", flags: "i", linePattern: "color\\s*:\\s*inherit", lineFlags: "i" },
        { type: "regex", id: "hasInitial", label: "Set <code class=\"w3-codespan\">.card p</code> border to <strong>initial</strong>", pattern: "\\.card\\s+p\\s*\\{[^}]*border\\s*:\\s*initial", flags: "i", linePattern: "border\\s*:\\s*initial", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "color\\s*:\\s*dimgray", flags: "i", msg: "Use <code class='w3-codespan'>color: inherit</code> instead of hardcoding the parent's color. <code class='w3-codespan'>inherit</code> automatically uses the parent's value." }
      ]
    }
  ]
};
