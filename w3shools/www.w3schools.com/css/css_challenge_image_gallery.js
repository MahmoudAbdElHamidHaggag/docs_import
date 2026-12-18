window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "gallery_flex",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.gallery</code> display to <strong>flex</strong> and flex-wrap to <strong>wrap</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.gallery-item</code> margin to <strong>5px</strong> and width to <strong>180px</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>.gallery-item img</code> rule: set width to <strong>100%</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".gallery {\n" +
        "  /* display and flex-wrap */\n" +
        "}\n" +
        "\n" +
        ".gallery-item {\n" +
        "  border: 1px solid silver;\n" +
        "  /* margin and width */\n" +
        "}\n" +
        "\n" +
        "/* add .gallery-item img rule */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"gallery\">\n" +
        "  <div class=\"gallery-item\">\n" +
        "    <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "    <p>Cinque Terre</p>\n" +
        "  </div>\n" +
        "  <div class=\"gallery-item\">\n" +
        "    <img src=\"https://www.w3schools.com/css/img_forest.jpg\" alt=\"Forest\">\n" +
        "    <p>Forest</p>\n" +
        "  </div>\n" +
        "  <div class=\"gallery-item\">\n" +
        "    <img src=\"https://www.w3schools.com/css/img_lights.jpg\" alt=\"Lights\">\n" +
        "    <p>Northern Lights</p>\n" +
        "  </div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".gallery {\n" +
        "  display: flex;\n" +
        "  flex-wrap: wrap;\n" +
        "}\n" +
        "\n" +
        ".gallery-item {\n" +
        "  border: 1px solid silver;\n" +
        "  margin: 5px;\n" +
        "  width: 180px;\n" +
        "}\n" +
        "\n" +
        ".gallery-item img {\n" +
        "  width: 100%;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"gallery\">\n" +
        "  <div class=\"gallery-item\">\n" +
        "    <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "    <p>Cinque Terre</p>\n" +
        "  </div>\n" +
        "  <div class=\"gallery-item\">\n" +
        "    <img src=\"https://www.w3schools.com/css/img_forest.jpg\" alt=\"Forest\">\n" +
        "    <p>Forest</p>\n" +
        "  </div>\n" +
        "  <div class=\"gallery-item\">\n" +
        "    <img src=\"https://www.w3schools.com/css/img_lights.jpg\" alt=\"Lights\">\n" +
        "    <p>Northern Lights</p>\n" +
        "  </div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasFlex", label: "Set <code class=\"w3-codespan\">.gallery</code> display to <strong>flex</strong>", pattern: "\\.gallery\\s*\\{[^}]*display\\s*:\\s*flex", flags: "i", linePattern: "display\\s*:\\s*flex", lineFlags: "i" },
        { type: "regex", id: "hasFlexWrap", label: "Set <code class=\"w3-codespan\">.gallery</code> flex-wrap to <strong>wrap</strong>", pattern: "\\.gallery\\s*\\{[^}]*flex-wrap\\s*:\\s*wrap", flags: "i", linePattern: "flex-wrap\\s*:\\s*wrap", lineFlags: "i" },
        { type: "regex", id: "hasMargin", label: "Set <code class=\"w3-codespan\">.gallery-item</code> margin to <strong>5px</strong>", pattern: "\\.gallery-item\\s*\\{[^}]*margin\\s*:\\s*5px", flags: "i", linePattern: "margin\\s*:\\s*5px", lineFlags: "i" },
        { type: "regex", id: "hasWidth", label: "Set <code class=\"w3-codespan\">.gallery-item</code> width to <strong>180px</strong>", pattern: "\\.gallery-item\\s*\\{[^}]*width\\s*:\\s*180px", flags: "i", linePattern: "width\\s*:\\s*180px", lineFlags: "i" },
        { type: "regex", id: "hasImgWidth", label: "Add <code class=\"w3-codespan\">.gallery-item img</code> width <strong>100%</strong>", pattern: "\\.gallery-item\\s+img\\s*\\{[^}]*width\\s*:\\s*100%", flags: "i", linePattern: "^\\.gallery-item\\s+img|width\\s*:\\s*100%", lineFlags: "i", lineScope: "^\\.gallery-item\\s+img\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "float\\s*:", flags: "i", msg: "This gallery uses <code class='w3-codespan'>display: flex</code> instead of <code class='w3-codespan'>float</code>. Set <code class='w3-codespan'>display: flex</code> on the <code class='w3-codespan'>.gallery</code> container." }
      ]
    }
  ]
};
