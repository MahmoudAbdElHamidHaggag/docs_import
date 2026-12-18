window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "flexbox_container_props",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.container</code> justify-content to <strong>space-between</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.container</code> align-items to <strong>center</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.container</code> flex-wrap to <strong>wrap</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".container {\n" +
        "  display: flex;\n" +
        "  height: 200px;\n" +
        "  background-color: #f1f1f1;\n" +
        "  /* justify-content, align-items, flex-wrap */\n" +
        "}\n" +
        "\n" +
        ".container > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  width: 100px;\n" +
        "  margin: 5px;\n" +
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
        "  <div>4</div>\n" +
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
        "  height: 200px;\n" +
        "  background-color: #f1f1f1;\n" +
        "  justify-content: space-between;\n" +
        "  align-items: center;\n" +
        "  flex-wrap: wrap;\n" +
        "}\n" +
        "\n" +
        ".container > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  width: 100px;\n" +
        "  margin: 5px;\n" +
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
        "  <div>4</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasJustify", label: "Set justify-content to <strong>space-between</strong>", pattern: "\\.container\\s*\\{[^}]*justify-content\\s*:\\s*space-between", flags: "i", linePattern: "justify-content\\s*:\\s*space-between", lineFlags: "i" },
        { type: "regex", id: "hasAlign", label: "Set align-items to <strong>center</strong>", pattern: "\\.container\\s*\\{[^}]*align-items\\s*:\\s*center", flags: "i", linePattern: "align-items\\s*:\\s*center", lineFlags: "i" },
        { type: "regex", id: "hasWrap", label: "Set flex-wrap to <strong>wrap</strong>", pattern: "\\.container\\s*\\{[^}]*flex-wrap\\s*:\\s*wrap", flags: "i", linePattern: "flex-wrap\\s*:\\s*wrap", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "justify-content\\s*:\\s*center", flags: "i", msg: "Use <code class='w3-codespan'>space-between</code> to distribute items with equal space between them, not <code class='w3-codespan'>center</code>." }
      ]
    }
  ]
};
