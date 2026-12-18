window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "opacity_hover_effect",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.thumbnail</code> opacity to <strong>0.6</strong></li>" +
        "<li style='margin-top:8px'>On hover, restore full visibility: set <code class='w3-codespan'>.thumbnail:hover</code> opacity to <strong>1.0</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.overlay-text</code> background-color to <strong>rgba(0, 0, 0, 0.5)</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".thumbnail {\n" +
        "  width: 200px;\n" +
        "  cursor: pointer;\n" +
        "  /* opacity */\n" +
        "}\n" +
        "\n" +
        ".thumbnail:hover {\n" +
        "  /* opacity: full visibility */\n" +
        "}\n" +
        "\n" +
        ".overlay-text {\n" +
        "  color: white;\n" +
        "  padding: 10px;\n" +
        "  /* background-color with rgba */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<img class=\"thumbnail\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "<div class=\"overlay-text\">Semi-transparent background</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".thumbnail {\n" +
        "  width: 200px;\n" +
        "  cursor: pointer;\n" +
        "  opacity: 0.6;\n" +
        "}\n" +
        "\n" +
        ".thumbnail:hover {\n" +
        "  opacity: 1.0;\n" +
        "}\n" +
        "\n" +
        ".overlay-text {\n" +
        "  color: white;\n" +
        "  padding: 10px;\n" +
        "  background-color: rgba(0, 0, 0, 0.5);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<img class=\"thumbnail\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "<div class=\"overlay-text\">Semi-transparent background</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasOpacity", label: "Set <code class=\"w3-codespan\">.thumbnail</code> opacity to <strong>0.6</strong>", pattern: "\\.thumbnail\\s*\\{[^}]*opacity\\s*:\\s*0\\.6", flags: "i", linePattern: "opacity\\s*:\\s*0\\.6", lineFlags: "i" },
        { type: "regex", id: "hasHoverOp", label: "Set <code class=\"w3-codespan\">.thumbnail:hover</code> opacity to <strong>1.0</strong>", pattern: "\\.thumbnail:hover\\s*\\{[^}]*opacity\\s*:\\s*1(\\.0)?", flags: "i", linePattern: "opacity\\s*:\\s*1", lineFlags: "i" },
        { type: "regex", id: "hasRgba", label: "Set <code class=\"w3-codespan\">.overlay-text</code> background-color to <strong>rgba(0, 0, 0, 0.5)</strong>", pattern: "\\.overlay-text\\s*\\{[^}]*background-color\\s*:\\s*rgba\\(", flags: "i", linePattern: "background-color\\s*:\\s*rgba\\(", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.overlay-text\\s*\\{[^}]*opacity\\s*:", flags: "i", msg: "Use <code class='w3-codespan'>background-color: rgba(0,0,0,0.5)</code> instead of <code class='w3-codespan'>opacity</code>. RGBA makes only the background transparent, while opacity affects the entire element including text." }
      ]
    }
  ]
};
