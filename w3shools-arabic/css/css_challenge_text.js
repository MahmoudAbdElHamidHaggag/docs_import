window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "text_color_bg",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>body</code> color to <strong>dimgray</strong> (default text color for the page)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>h1</code> color to <strong>green</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>.highlight</code> rule: set background-color to <strong>yellow</strong> and color to <strong>red</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {\n" +
        "  /* default text color */\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  /* heading color */\n" +
        "}\n" +
        "\n" +
        "/* add .highlight rule here */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Text Color</h1>\n" +
        "<p>The body color sets the default text color for the whole page.</p>\n" +
        "<p>You can also combine <span class=\"highlight\">text color with background color</span> for emphasis.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {\n" +
        "  color: dimgray;\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  color: green;\n" +
        "}\n" +
        "\n" +
        ".highlight {\n" +
        "  background-color: yellow;\n" +
        "  color: red;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Text Color</h1>\n" +
        "<p>The body color sets the default text color for the whole page.</p>\n" +
        "<p>You can also combine <span class=\"highlight\">text color with background color</span> for emphasis.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBodyColor", label: "Set <code class=\"w3-codespan\">body</code> color to <strong>dimgray</strong>", pattern: "body\\s*\\{[^}]*color\\s*:\\s*dimgray", flags: "i", linePattern: "color\\s*:\\s*dimgray", lineFlags: "i" },
        { type: "regex", id: "hasH1Color", label: "Set <code class=\"w3-codespan\">h1</code> color to <strong>green</strong>", pattern: "h1\\s*\\{[^}]*color\\s*:\\s*green", flags: "i", linePattern: "color\\s*:\\s*green", lineFlags: "i" },
        { type: "regex", id: "hasHighlightBg", label: "Set <code class=\"w3-codespan\">.highlight</code> background-color to <strong>yellow</strong>", pattern: "\\.highlight\\s*\\{[^}]*background-color\\s*:\\s*yellow", flags: "i", linePattern: "^\\.highlight|background-color\\s*:\\s*yellow", lineFlags: "i", lineScope: "^\\.highlight\\s*\\{" },
        { type: "regex", id: "hasHighlightColor", label: "Set <code class=\"w3-codespan\">.highlight</code> color to <strong>red</strong>", pattern: "\\.highlight\\s*\\{[^}]*color\\s*:\\s*red", flags: "i", linePattern: "^\\.highlight|color\\s*:\\s*red", lineFlags: "i", lineScope: "^\\.highlight\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "background\\s*:\\s*yellow", flags: "i", msg: "Use <code class='w3-codespan'>background-color</code> (not <code class='w3-codespan'>background</code>) to set just the background color." }
      ]
    }
  ]
};
