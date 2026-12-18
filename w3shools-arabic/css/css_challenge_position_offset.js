window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "position_fixed_button",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.btn</code> position to <strong>fixed</strong></li>" +
        "<li style='margin-top:8px'>Set bottom to <strong>20px</strong> and right to <strong>20px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".btn {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 14px 20px;\n" +
        "  border: none;\n" +
        "  border-radius: 4px;\n" +
        "  cursor: pointer;\n" +
        "  font-size: 16px;\n" +
        "  /* position, bottom, right */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Fixed Position</h2>\n" +
        "<p>The button should stay fixed in the bottom-right corner.</p>\n" +
        "<button class=\"btn\">Help</button>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".btn {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 14px 20px;\n" +
        "  border: none;\n" +
        "  border-radius: 4px;\n" +
        "  cursor: pointer;\n" +
        "  font-size: 16px;\n" +
        "  position: fixed;\n" +
        "  bottom: 20px;\n" +
        "  right: 20px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Fixed Position</h2>\n" +
        "<p>The button should stay fixed in the bottom-right corner.</p>\n" +
        "<button class=\"btn\">Help</button>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasFixed", label: "Set <code class=\"w3-codespan\">.btn</code> position to <strong>fixed</strong>", pattern: "\\.btn\\s*\\{[^}]*position\\s*:\\s*fixed", flags: "i", linePattern: "position\\s*:\\s*fixed", lineFlags: "i" },
        { type: "regex", id: "hasBottom", label: "Set bottom to <strong>20px</strong>", pattern: "\\.btn\\s*\\{[^}]*bottom\\s*:\\s*20px", flags: "i", linePattern: "bottom\\s*:\\s*20px", lineFlags: "i" },
        { type: "regex", id: "hasRight", label: "Set right to <strong>20px</strong>", pattern: "\\.btn\\s*\\{[^}]*right\\s*:\\s*20px", flags: "i", linePattern: "right\\s*:\\s*20px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "position\\s*:\\s*absolute", flags: "i", msg: "Use <code class='w3-codespan'>position: fixed</code> instead of <code class='w3-codespan'>absolute</code>. Fixed positions the element relative to the viewport, so it stays in place even when scrolling." }
      ]
    }
  ]
};
