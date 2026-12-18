window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "flexbox_items_props",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make all <code class='w3-codespan'>.item</code> elements grow equally with <strong>flex: 1</strong></li>" +
        "<li style='margin-top:8px'>Make <code class='w3-codespan'>#main</code> take up twice the space with <strong>flex: 2</strong></li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#sidebar</code> an order of <strong>-1</strong> to move it first</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".container {\n" +
        "  display: flex;\n" +
        "  gap: 10px;\n" +
        "}\n" +
        "\n" +
        ".item {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "  /* flex */\n" +
        "}\n" +
        "\n" +
        "#main {\n" +
        "  /* flex */\n" +
        "}\n" +
        "\n" +
        "#sidebar {\n" +
        "  background-color: dimgray;\n" +
        "  /* order */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div class=\"item\" id=\"main\">Main Content</div>\n" +
        "  <div class=\"item\" id=\"sidebar\">Sidebar</div>\n" +
        "  <div class=\"item\">Extra</div>\n" +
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
        "  gap: 10px;\n" +
        "}\n" +
        "\n" +
        ".item {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "  flex: 1;\n" +
        "}\n" +
        "\n" +
        "#main {\n" +
        "  flex: 2;\n" +
        "}\n" +
        "\n" +
        "#sidebar {\n" +
        "  background-color: dimgray;\n" +
        "  order: -1;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div class=\"item\" id=\"main\">Main Content</div>\n" +
        "  <div class=\"item\" id=\"sidebar\">Sidebar</div>\n" +
        "  <div class=\"item\">Extra</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasItemFlex", label: "Set <code class=\"w3-codespan\">.item</code> flex to <strong>1</strong>", pattern: "\\.item\\s*\\{[^}]*flex\\s*:\\s*1", flags: "i", linePattern: "flex\\s*:\\s*1", lineFlags: "i" },
        { type: "regex", id: "hasMainFlex", label: "Set <code class=\"w3-codespan\">#main</code> flex to <strong>2</strong>", pattern: "#main\\s*\\{[^}]*flex\\s*:\\s*2", flags: "i", linePattern: "flex\\s*:\\s*2", lineFlags: "i" },
        { type: "regex", id: "hasOrder", label: "Set <code class=\"w3-codespan\">#sidebar</code> order to <strong>-1</strong>", pattern: "#sidebar\\s*\\{[^}]*order\\s*:\\s*-1", flags: "i", linePattern: "order\\s*:\\s*-1", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "#main\\s*\\{[^}]*flex\\s*:\\s*1", flags: "i", msg: "Set <code class='w3-codespan'>#main</code> to <code class='w3-codespan'>flex: 2</code> so it takes twice the space of the other items." }
      ]
    }
  ]
};
