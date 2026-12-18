window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "selectors_types",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use an <strong>element selector</strong> to set all <code class='w3-codespan'>p</code> elements color to <strong>dimgray</strong></li>" +
        "<li style='margin-top:8px'>Use a <strong>class selector</strong> to set <code class='w3-codespan'>.highlight</code> background-color to <strong>yellow</strong></li>" +
        "<li style='margin-top:8px'>Use an <strong>id selector</strong> to set <code class='w3-codespan'>#intro</code> font-size to <strong>20px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "/* element selector */\n" +
        "\n" +
        "/* class selector */\n" +
        "\n" +
        "/* id selector */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p id=\"intro\">Welcome to CSS selectors.</p>\n" +
        "<p>This is a normal paragraph.</p>\n" +
        "<p class=\"highlight\">This paragraph is highlighted.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "p {\n" +
        "  color: dimgray;\n" +
        "}\n" +
        "\n" +
        ".highlight {\n" +
        "  background-color: yellow;\n" +
        "}\n" +
        "\n" +
        "#intro {\n" +
        "  font-size: 20px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p id=\"intro\">Welcome to CSS selectors.</p>\n" +
        "<p>This is a normal paragraph.</p>\n" +
        "<p class=\"highlight\">This paragraph is highlighted.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasElement", label: "Set all <code class=\"w3-codespan\">p</code> elements color to <strong>dimgray</strong>", pattern: "p\\s*\\{[^}]*color\\s*:\\s*dimgray", flags: "i", linePattern: "color\\s*:\\s*dimgray", lineFlags: "i" },
        { type: "regex", id: "hasClass", label: "Set <code class=\"w3-codespan\">.highlight</code> background-color to <strong>yellow</strong>", pattern: "\\.highlight\\s*\\{[^}]*background-color\\s*:\\s*yellow", flags: "i", linePattern: "background-color\\s*:\\s*yellow", lineFlags: "i" },
        { type: "regex", id: "hasId", label: "Set <code class=\"w3-codespan\">#intro</code> font-size to <strong>20px</strong>", pattern: "#intro\\s*\\{[^}]*font-size\\s*:\\s*20px", flags: "i", linePattern: "font-size\\s*:\\s*20px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.intro\\s*\\{", flags: "i", msg: "Use <code class='w3-codespan'>#intro</code> (id selector with #) not <code class='w3-codespan'>.intro</code> (class selector with .)." }
      ]
    }
  ]
};
