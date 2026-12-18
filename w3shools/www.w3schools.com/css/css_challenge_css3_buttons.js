window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "button_styled",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Style the <code class='w3-codespan'>.btn</code>: set background-color to <strong>#04AA6D</strong>, color to <strong>white</strong>, padding to <strong>14px 28px</strong>, border to <strong>none</strong>, and cursor to <strong>pointer</strong></li>" +
        "<li style='margin-top:8px'>On hover (<code class='w3-codespan'>.btn:hover</code>), set background-color to <strong>#059862</strong></li>" +
        "<li style='margin-top:8px'>Style <code class='w3-codespan'>.btn-outline</code>: set background-color to <strong>transparent</strong>, border to <strong>2px solid #04AA6D</strong>, and color to <strong>#04AA6D</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".btn {\n" +
        "  font-size: 16px;\n" +
        "  /* background-color, color, padding, border, cursor */\n" +
        "}\n" +
        "\n" +
        ".btn:hover {\n" +
        "  /* darker background */\n" +
        "}\n" +
        "\n" +
        ".btn-outline {\n" +
        "  font-size: 16px;\n" +
        "  padding: 14px 28px;\n" +
        "  cursor: pointer;\n" +
        "  /* transparent bg, border, color */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<button class=\"btn\">Filled Button</button>\n" +
        "<button class=\"btn-outline\">Outline Button</button>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".btn {\n" +
        "  font-size: 16px;\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 14px 28px;\n" +
        "  border: none;\n" +
        "  cursor: pointer;\n" +
        "}\n" +
        "\n" +
        ".btn:hover {\n" +
        "  background-color: #059862;\n" +
        "}\n" +
        "\n" +
        ".btn-outline {\n" +
        "  font-size: 16px;\n" +
        "  padding: 14px 28px;\n" +
        "  cursor: pointer;\n" +
        "  background-color: transparent;\n" +
        "  border: 2px solid #04AA6D;\n" +
        "  color: #04AA6D;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<button class=\"btn\">Filled Button</button>\n" +
        "<button class=\"btn-outline\">Outline Button</button>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBtnBg", label: "Set <code class=\"w3-codespan\">.btn</code> background-color to <strong>#04AA6D</strong>", pattern: "\\.btn\\s*\\{[^}]*background-color\\s*:\\s*#04AA6D", flags: "i", linePattern: "background-color\\s*:\\s*#04AA6D", lineFlags: "i" },
        { type: "regex", id: "hasBtnColor", label: "Set <code class=\"w3-codespan\">.btn</code> color to <strong>white</strong>", pattern: "\\.btn\\s*\\{[^}]*color\\s*:\\s*white", flags: "i", linePattern: "color\\s*:\\s*white", lineFlags: "i" },
        { type: "regex", id: "hasBtnBorder", label: "Set <code class=\"w3-codespan\">.btn</code> border to <strong>none</strong>", pattern: "\\.btn\\s*\\{[^}]*border\\s*:\\s*none", flags: "i", linePattern: "border\\s*:\\s*none", lineFlags: "i" },
        { type: "regex", id: "hasHoverBg", label: "On hover, set background-color to <strong>#059862</strong>", pattern: "\\.btn:hover\\s*\\{[^}]*background-color\\s*:\\s*#059862", flags: "i", linePattern: "background-color\\s*:\\s*#059862", lineFlags: "i" },
        { type: "regex", id: "hasOutlineBg", label: "Set <code class=\"w3-codespan\">.btn-outline</code> background-color to <strong>transparent</strong>", pattern: "\\.btn-outline\\s*\\{[^}]*background-color\\s*:\\s*transparent", flags: "i", linePattern: "background-color\\s*:\\s*transparent", lineFlags: "i" },
        { type: "regex", id: "hasOutlineBorder", label: "Set <code class=\"w3-codespan\">.btn-outline</code> border to <strong>2px solid #04AA6D</strong>", pattern: "\\.btn-outline\\s*\\{[^}]*border\\s*:\\s*2px\\s+solid\\s+#04AA6D", flags: "i", linePattern: "border\\s*:\\s*2px\\s+solid\\s+#04AA6D", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.btn\\s*\\{[^}]*(?!cursor\\s*:\\s*pointer)", flags: "i", msg: "Add <code class='w3-codespan'>cursor: pointer</code> to buttons so users see a hand cursor on hover." }
      ]
    }
  ]
};
