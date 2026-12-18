window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "z_index_position",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.container</code> position to <strong>relative</strong> (z-index only works on positioned elements)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.overlay</code> z-index to <strong>1</strong></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>img</code> rule: set position to <strong>relative</strong> and z-index to <strong>-1</strong> (send behind the overlay)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".container {\n" +
        "  /* position (needed for z-index) */\n" +
        "}\n" +
        "\n" +
        ".overlay {\n" +
        "  position: absolute;\n" +
        "  top: 0;\n" +
        "  left: 0;\n" +
        "  width: 100%;\n" +
        "  background: rgba(0,0,0,0.5);\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  /* z-index */\n" +
        "}\n" +
        "\n" +
        "/* add img rule: position and z-index */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div class=\"overlay\">This text overlays the image</div>\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\" width=\"400\">\n" +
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
        "  position: relative;\n" +
        "}\n" +
        "\n" +
        ".overlay {\n" +
        "  position: absolute;\n" +
        "  top: 0;\n" +
        "  left: 0;\n" +
        "  width: 100%;\n" +
        "  background: rgba(0,0,0,0.5);\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  z-index: 1;\n" +
        "}\n" +
        "\n" +
        "img {\n" +
        "  position: relative;\n" +
        "  z-index: -1;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div class=\"overlay\">This text overlays the image</div>\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\" width=\"400\">\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasContainerPos", label: "Set <code class=\"w3-codespan\">.container</code> position to <strong>relative</strong>", pattern: "\\.container\\s*\\{[^}]*position\\s*:\\s*relative", flags: "i", linePattern: "position\\s*:\\s*relative", lineFlags: "i" },
        { type: "regex", id: "hasOverlayZ", label: "Set <code class=\"w3-codespan\">.overlay</code> z-index to <strong>1</strong>", pattern: "\\.overlay\\s*\\{[^}]*z-index\\s*:\\s*1", flags: "i", linePattern: "z-index\\s*:\\s*1", lineFlags: "i" },
        { type: "regex", id: "hasImgPos", label: "Add <code class=\"w3-codespan\">img</code> position <strong>relative</strong>", pattern: "img\\s*\\{[^}]*position\\s*:\\s*relative", flags: "i", linePattern: "^img|position\\s*:\\s*relative", lineFlags: "i", lineScope: "^img\\s*\\{" },
        { type: "regex", id: "hasImgZ", label: "Set <code class=\"w3-codespan\">img</code> z-index to <strong>-1</strong>", pattern: "img\\s*\\{[^}]*z-index\\s*:\\s*-1", flags: "i", linePattern: "^img|z-index\\s*:\\s*-1", lineFlags: "i", lineScope: "^img\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "z-index\\s*:\\s*\\d", flags: "i", msg: "Remember: <code class='w3-codespan'>z-index</code> only works on positioned elements. Make sure the element has <code class='w3-codespan'>position: relative</code> (or absolute/fixed)." }
      ]
    }
  ]
};
