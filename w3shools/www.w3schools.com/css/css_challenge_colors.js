window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "colors_three_methods",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>h1</code> color using a <strong>color name</strong>: <strong>Tomato</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>h2</code> color using a <strong>hex value</strong>: <strong>#1e90ff</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>p</code> color using an <strong>rgb value</strong>: <strong>rgb(60, 179, 113)</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "h1 {\n" +
        "  /* color name */\n" +
        "}\n" +
        "\n" +
        "h2 {\n" +
        "  /* hex value */\n" +
        "}\n" +
        "\n" +
        "p {\n" +
        "  /* rgb value */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Color Name</h1>\n" +
        "<h2>Hex Value</h2>\n" +
        "<p>RGB Value</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "h1 {\n" +
        "  color: Tomato;\n" +
        "}\n" +
        "\n" +
        "h2 {\n" +
        "  color: #1e90ff;\n" +
        "}\n" +
        "\n" +
        "p {\n" +
        "  color: rgb(60, 179, 113);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Color Name</h1>\n" +
        "<h2>Hex Value</h2>\n" +
        "<p>RGB Value</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasName", label: "Set <code class=\"w3-codespan\">h1</code> color to the name <strong>Tomato</strong>", pattern: "h1\\s*\\{[^}]*color\\s*:\\s*tomato", flags: "i", linePattern: "color\\s*:\\s*tomato", lineFlags: "i" },
        { type: "regex", id: "hasHex", label: "Set <code class=\"w3-codespan\">h2</code> color to hex <strong>#1e90ff</strong>", pattern: "h2\\s*\\{[^}]*color\\s*:\\s*#1e90ff", flags: "i", linePattern: "color\\s*:\\s*#1e90ff", lineFlags: "i" },
        { type: "regex", id: "hasRgb", label: "Set <code class=\"w3-codespan\">p</code> color to <strong>rgb(60, 179, 113)</strong>", pattern: "p\\s*\\{[^}]*color\\s*:\\s*rgb\\s*\\(\\s*60\\s*,\\s*179\\s*,\\s*113\\s*\\)", flags: "i", linePattern: "color\\s*:\\s*rgb\\s*\\(\\s*60", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "color\\s*:\\s*#tomato", flags: "i", msg: "<code class='w3-codespan'>Tomato</code> is a color name, not a hex value. Use it without the # sign: <code class='w3-codespan'>color: Tomato;</code>" },
        { pattern: "color\\s*:\\s*1e90ff", flags: "i", msg: "Hex values need a # prefix: <code class='w3-codespan'>color: #1e90ff;</code>" }
      ]
    }
  ]
};
