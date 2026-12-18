window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "position_types",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.container</code> position to <strong>relative</strong> (establishes positioning context)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.badge</code> position to <strong>absolute</strong>, top to <strong>-10px</strong>, and right to <strong>-10px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".container {\n" +
        "  width: 200px;\n" +
        "  padding: 20px;\n" +
        "  background-color: #f1f1f1;\n" +
        "  border: 1px solid lightgray;\n" +
        "  /* position */\n" +
        "}\n" +
        "\n" +
        ".badge {\n" +
        "  background-color: red;\n" +
        "  color: white;\n" +
        "  padding: 4px 8px;\n" +
        "  border-radius: 50%;\n" +
        "  font-size: 12px;\n" +
        "  /* position, top, right */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <span class=\"badge\">3</span>\n" +
        "  <p>Notifications</p>\n" +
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
        "  width: 200px;\n" +
        "  padding: 20px;\n" +
        "  background-color: #f1f1f1;\n" +
        "  border: 1px solid lightgray;\n" +
        "  position: relative;\n" +
        "}\n" +
        "\n" +
        ".badge {\n" +
        "  background-color: red;\n" +
        "  color: white;\n" +
        "  padding: 4px 8px;\n" +
        "  border-radius: 50%;\n" +
        "  font-size: 12px;\n" +
        "  position: absolute;\n" +
        "  top: -10px;\n" +
        "  right: -10px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <span class=\"badge\">3</span>\n" +
        "  <p>Notifications</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasRelative", label: "Set <code class=\"w3-codespan\">.container</code> position to <strong>relative</strong>", pattern: "\\.container\\s*\\{[^}]*position\\s*:\\s*relative", flags: "i", linePattern: "position\\s*:\\s*relative", lineFlags: "i" },
        { type: "regex", id: "hasAbsolute", label: "Set <code class=\"w3-codespan\">.badge</code> position to <strong>absolute</strong>", pattern: "\\.badge\\s*\\{[^}]*position\\s*:\\s*absolute", flags: "i", linePattern: "position\\s*:\\s*absolute", lineFlags: "i" },
        { type: "regex", id: "hasTop", label: "Set <code class=\"w3-codespan\">.badge</code> top to <strong>-10px</strong>", pattern: "\\.badge\\s*\\{[^}]*top\\s*:\\s*-10px", flags: "i", linePattern: "top\\s*:\\s*-10px", lineFlags: "i" },
        { type: "regex", id: "hasRight", label: "Set <code class=\"w3-codespan\">.badge</code> right to <strong>-10px</strong>", pattern: "\\.badge\\s*\\{[^}]*right\\s*:\\s*-10px", flags: "i", linePattern: "right\\s*:\\s*-10px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.badge\\s*\\{[^}]*position\\s*:\\s*relative", flags: "i", msg: "The badge needs <code class='w3-codespan'>position: absolute</code> to position it relative to the container. The container needs <code class='w3-codespan'>position: relative</code>." }
      ]
    }
  ]
};
