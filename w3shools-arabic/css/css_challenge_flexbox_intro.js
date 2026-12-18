window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "flexbox_intro_layout",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.container</code> display to <strong>flex</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.container</code> flex-direction to <strong>row</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.container</code> gap to <strong>10px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".container {\n" +
        "  background-color: #f1f1f1;\n" +
        "  padding: 10px;\n" +
        "  /* display, flex-direction, gap */\n" +
        "}\n" +
        "\n" +
        ".container > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div>1</div>\n" +
        "  <div>2</div>\n" +
        "  <div>3</div>\n" +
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
        "  background-color: #f1f1f1;\n" +
        "  padding: 10px;\n" +
        "  display: flex;\n" +
        "  flex-direction: row;\n" +
        "  gap: 10px;\n" +
        "}\n" +
        "\n" +
        ".container > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div>1</div>\n" +
        "  <div>2</div>\n" +
        "  <div>3</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasFlex", label: "Set display to <strong>flex</strong>", pattern: "\\.container\\s*\\{[^}]*display\\s*:\\s*flex", flags: "i", linePattern: "display\\s*:\\s*flex", lineFlags: "i" },
        { type: "regex", id: "hasDirection", label: "Set flex-direction to <strong>row</strong>", pattern: "\\.container\\s*\\{[^}]*flex-direction\\s*:\\s*row", flags: "i", linePattern: "flex-direction\\s*:\\s*row", lineFlags: "i" },
        { type: "regex", id: "hasGap", label: "Set gap to <strong>10px</strong>", pattern: "\\.container\\s*\\{[^}]*gap\\s*:\\s*10px", flags: "i", linePattern: "gap\\s*:\\s*10px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "display\\s*:\\s*inline-flex", flags: "i", msg: "Use <code class='w3-codespan'>display: flex</code> for a block-level flex container. <code class='w3-codespan'>inline-flex</code> makes the container inline." }
      ]
    }
  ]
};
