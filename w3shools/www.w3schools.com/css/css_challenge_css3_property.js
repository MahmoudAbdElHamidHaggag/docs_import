window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "property_typed",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>@property --myColor</code> rule, set syntax to <strong>\"&lt;color&gt;\"</strong></li>" +
        "<li style='margin-top:8px'>Set inherits to <strong>false</strong></li>" +
        "<li style='margin-top:8px'>Set initial-value to <strong>red</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "@property --myColor {\n" +
        "  /* syntax, inherits, initial-value */\n" +
        "}\n" +
        "\n" +
        "div {\n" +
        "  background-color: var(--myColor);\n" +
        "  padding: 20px;\n" +
        "  color: white;\n" +
        "  transition: --myColor 1s;\n" +
        "}\n" +
        "\n" +
        "div:hover {\n" +
        "  --myColor: blue;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>Hover me - the color transitions smoothly because @property defines the type!</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "@property --myColor {\n" +
        "  syntax: \"<color>\";\n" +
        "  inherits: false;\n" +
        "  initial-value: red;\n" +
        "}\n" +
        "\n" +
        "div {\n" +
        "  background-color: var(--myColor);\n" +
        "  padding: 20px;\n" +
        "  color: white;\n" +
        "  transition: --myColor 1s;\n" +
        "}\n" +
        "\n" +
        "div:hover {\n" +
        "  --myColor: blue;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>Hover me - the color transitions smoothly because @property defines the type!</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasSyntax", label: "Set syntax to <strong>\"&lt;color&gt;\"</strong>", pattern: "@property\\s+--myColor\\s*\\{[^}]*syntax\\s*:\\s*[\"']<color>[\"']", flags: "i", linePattern: "syntax\\s*:\\s*[\"']<color>[\"']", lineFlags: "i" },
        { type: "regex", id: "hasInherits", label: "Set inherits to <strong>false</strong>", pattern: "@property\\s+--myColor\\s*\\{[^}]*inherits\\s*:\\s*false", flags: "i", linePattern: "inherits\\s*:\\s*false", lineFlags: "i" },
        { type: "regex", id: "hasInitial", label: "Set initial-value to <strong>red</strong>", pattern: "@property\\s+--myColor\\s*\\{[^}]*initial-value\\s*:\\s*red", flags: "i", linePattern: "initial-value\\s*:\\s*red", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "syntax\\s*:\\s*<color>", flags: "i", msg: "The syntax value must be wrapped in quotes: <code class='w3-codespan'>syntax: \"&lt;color&gt;\"</code>" }
      ]
    }
  ]
};
