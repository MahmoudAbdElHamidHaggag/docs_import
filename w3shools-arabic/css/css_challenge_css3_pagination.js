window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "pagination_styled",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Style the <code class='w3-codespan'>.pagination a</code> links: set color to <strong>black</strong>, padding to <strong>8px 16px</strong>, and text-decoration to <strong>none</strong></li>" +
        "<li style='margin-top:8px'>Highlight the active page (<code class='w3-codespan'>.pagination a.active</code>): set background-color to <strong>#04AA6D</strong> and color to <strong>white</strong></li>" +
        "<li style='margin-top:8px'>On hover (<code class='w3-codespan'>.pagination a:hover:not(.active)</code>), set background-color to <strong>lightgray</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".pagination {\n" +
        "  display: inline-block;\n" +
        "}\n" +
        "\n" +
        ".pagination a {\n" +
        "  float: left;\n" +
        "  /* color, padding, text-decoration */\n" +
        "}\n" +
        "\n" +
        ".pagination a.active {\n" +
        "  /* background-color, color */\n" +
        "}\n" +
        "\n" +
        ".pagination a:hover:not(.active) {\n" +
        "  /* hover background */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"pagination\">\n" +
        "  <a href=\"#\">&laquo;</a>\n" +
        "  <a href=\"#\">1</a>\n" +
        "  <a class=\"active\" href=\"#\">2</a>\n" +
        "  <a href=\"#\">3</a>\n" +
        "  <a href=\"#\">4</a>\n" +
        "  <a href=\"#\">&raquo;</a>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".pagination {\n" +
        "  display: inline-block;\n" +
        "}\n" +
        "\n" +
        ".pagination a {\n" +
        "  float: left;\n" +
        "  color: black;\n" +
        "  padding: 8px 16px;\n" +
        "  text-decoration: none;\n" +
        "}\n" +
        "\n" +
        ".pagination a.active {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "}\n" +
        "\n" +
        ".pagination a:hover:not(.active) {\n" +
        "  background-color: lightgray;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"pagination\">\n" +
        "  <a href=\"#\">&laquo;</a>\n" +
        "  <a href=\"#\">1</a>\n" +
        "  <a class=\"active\" href=\"#\">2</a>\n" +
        "  <a href=\"#\">3</a>\n" +
        "  <a href=\"#\">4</a>\n" +
        "  <a href=\"#\">&raquo;</a>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasLinkColor", label: "Set <code class=\"w3-codespan\">.pagination a</code> color to <strong>black</strong>", pattern: "\\.pagination\\s+a\\s*\\{[^}]*color\\s*:\\s*black", flags: "i", linePattern: "color\\s*:\\s*black", lineFlags: "i" },
        { type: "regex", id: "hasLinkPadding", label: "Set <code class=\"w3-codespan\">.pagination a</code> padding to <strong>8px 16px</strong>", pattern: "\\.pagination\\s+a\\s*\\{[^}]*padding\\s*:\\s*8px\\s+16px", flags: "i", linePattern: "padding\\s*:\\s*8px\\s+16px", lineFlags: "i" },
        { type: "regex", id: "hasActiveBg", label: "Set active background-color to <strong>#04AA6D</strong>", pattern: "\\.pagination\\s+a\\.active\\s*\\{[^}]*background-color\\s*:\\s*#04AA6D", flags: "i", linePattern: "background-color\\s*:\\s*#04AA6D", lineFlags: "i" },
        { type: "regex", id: "hasActiveColor", label: "Set active color to <strong>white</strong>", pattern: "\\.pagination\\s+a\\.active\\s*\\{[^}]*color\\s*:\\s*white", flags: "i", linePattern: "color\\s*:\\s*white", lineFlags: "i" },
        { type: "regex", id: "hasHoverBg", label: "On hover (not active), set background-color to <strong>lightgray</strong>", pattern: "\\.pagination\\s+a:hover:not\\(\\.active\\)\\s*\\{[^}]*background-color\\s*:\\s*lightgray", flags: "i", linePattern: "background-color\\s*:\\s*lightgray", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.pagination\\s+a:hover\\s*\\{", flags: "i", msg: "Use <code class='w3-codespan'>.pagination a:hover:not(.active)</code> so the hover effect doesn't apply to the active page." }
      ]
    }
  ]
};
