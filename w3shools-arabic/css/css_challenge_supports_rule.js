window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "supports_feature_query",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an <code class='w3-codespan'>@supports (display: grid)</code> feature query</li>" +
        "<li style='margin-top:8px'>Inside the query, set <code class='w3-codespan'>.container</code> display to <strong>grid</strong> and grid-template-columns to <strong>1fr 1fr 1fr</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.container</code> gap to <strong>10px</strong> inside the @supports block</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".container {\n" +
        "  display: flex;\n" +
        "  flex-wrap: wrap;\n" +
        "}\n" +
        "\n" +
        ".item {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        "/* @supports feature query for grid */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div class=\"item\">1</div>\n" +
        "  <div class=\"item\">2</div>\n" +
        "  <div class=\"item\">3</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".container {\n" +
        "  display: flex;\n" +
        "  flex-wrap: wrap;\n" +
        "}\n" +
        "\n" +
        ".item {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        "@supports (display: grid) {\n" +
        "  .container {\n" +
        "    display: grid;\n" +
        "    grid-template-columns: 1fr 1fr 1fr;\n" +
        "    gap: 10px;\n" +
        "  }\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div class=\"item\">1</div>\n" +
        "  <div class=\"item\">2</div>\n" +
        "  <div class=\"item\">3</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasSupports", label: "Create an <code class=\"w3-codespan\">@supports (display: grid)</code> query", pattern: "@supports\\s*\\(\\s*display\\s*:\\s*grid\\s*\\)", flags: "i", linePattern: "@supports\\s*\\(", lineFlags: "i" },
        { type: "regex", id: "hasGrid", label: "Set display to <strong>grid</strong> inside @supports", pattern: "@supports[^]*display\\s*:\\s*grid", flags: "i", linePattern: "display\\s*:\\s*grid", lineFlags: "i" },
        { type: "regex", id: "hasCols", label: "Set grid-template-columns to <strong>1fr 1fr 1fr</strong>", pattern: "grid-template-columns\\s*:\\s*1fr\\s+1fr\\s+1fr", flags: "i", linePattern: "grid-template-columns\\s*:\\s*1fr\\s+1fr\\s+1fr", lineFlags: "i" },
        { type: "regex", id: "hasGap", label: "Set gap to <strong>10px</strong>", pattern: "gap\\s*:\\s*10px", flags: "i", linePattern: "gap\\s*:\\s*10px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "@supports\\s*\\{", flags: "i", msg: "Include the feature condition: <code class='w3-codespan'>@supports (display: grid) { ... }</code>. The parentheses with the property test are required." }
      ]
    }
  ]
};
