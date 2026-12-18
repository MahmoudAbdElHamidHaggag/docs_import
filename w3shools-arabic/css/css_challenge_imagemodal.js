window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "imagemodal_fullscreen",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make the overlay cover the full screen: set <code class='w3-codespan'>.modal</code> position to <strong>fixed</strong>, and top, left, width, height all to cover the viewport (<strong>0</strong>, <strong>0</strong>, <strong>100%</strong>, <strong>100%</strong>)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.modal</code> background-color to <strong>rgba(0, 0, 0, 0.8)</strong></li>" +
        "<li style='margin-top:8px'>Center the modal image: set <code class='w3-codespan'>.modal img</code> display to <strong>block</strong> and margin to <strong>auto</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".modal {\n" +
        "  display: flex;\n" +
        "  align-items: center;\n" +
        "  /* position, top, left, width, height */\n" +
        "  /* background-color with rgba */\n" +
        "}\n" +
        "\n" +
        ".modal img {\n" +
        "  max-width: 80%;\n" +
        "  /* display and margin */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"modal\">\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".modal {\n" +
        "  display: flex;\n" +
        "  align-items: center;\n" +
        "  position: fixed;\n" +
        "  top: 0;\n" +
        "  left: 0;\n" +
        "  width: 100%;\n" +
        "  height: 100%;\n" +
        "  background-color: rgba(0, 0, 0, 0.8);\n" +
        "}\n" +
        "\n" +
        ".modal img {\n" +
        "  max-width: 80%;\n" +
        "  display: block;\n" +
        "  margin: auto;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"modal\">\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasFixed", label: "Set <code class=\"w3-codespan\">.modal</code> position to <strong>fixed</strong>", pattern: "\\.modal\\s*\\{[^}]*position\\s*:\\s*fixed", flags: "i", linePattern: "position\\s*:\\s*fixed", lineFlags: "i" },
        { type: "regex", id: "hasTop", label: "Set top to <strong>0</strong>", pattern: "\\.modal\\s*\\{[^}]*top\\s*:\\s*0", flags: "i", linePattern: "top\\s*:\\s*0", lineFlags: "i" },
        { type: "regex", id: "hasRgba", label: "Set background-color to <strong>rgba(0, 0, 0, 0.8)</strong>", pattern: "\\.modal\\s*\\{[^}]*background-color\\s*:\\s*rgba\\(", flags: "i", linePattern: "background-color\\s*:\\s*rgba\\(", lineFlags: "i" },
        { type: "regex", id: "hasImgBlock", label: "Set <code class=\"w3-codespan\">.modal img</code> display to <strong>block</strong>", pattern: "\\.modal\\s+img\\s*\\{[^}]*display\\s*:\\s*block", flags: "i", linePattern: "display\\s*:\\s*block", lineFlags: "i" },
        { type: "regex", id: "hasImgMargin", label: "Set <code class=\"w3-codespan\">.modal img</code> margin to <strong>auto</strong>", pattern: "\\.modal\\s+img\\s*\\{[^}]*margin\\s*:\\s*auto", flags: "i", linePattern: "margin\\s*:\\s*auto", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "position\\s*:\\s*absolute", flags: "i", msg: "Use <code class='w3-codespan'>position: fixed</code> for the modal overlay. Fixed positioning keeps it in place even when scrolling." }
      ]
    }
  ]
};
