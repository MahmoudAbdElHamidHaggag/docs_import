window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "grid_item_placement",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make <code class='w3-codespan'>.header</code> span all 3 columns using <strong>grid-column: 1 / 4</strong></li>" +
        "<li style='margin-top:8px'>Make <code class='w3-codespan'>.sidebar</code> span 2 rows using <strong>grid-row: 2 / 4</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".grid {\n" +
        "  display: grid;\n" +
        "  grid-template-columns: 1fr 1fr 1fr;\n" +
        "  gap: 10px;\n" +
        "}\n" +
        "\n" +
        ".grid > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        ".header {\n" +
        "  background-color: dimgray !important;\n" +
        "  /* grid-column: span all 3 columns */\n" +
        "}\n" +
        "\n" +
        ".sidebar {\n" +
        "  background-color: gray !important;\n" +
        "  /* grid-row: span 2 rows */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid\">\n" +
        "  <div class=\"header\">Header</div>\n" +
        "  <div class=\"sidebar\">Sidebar</div>\n" +
        "  <div>Content 1</div>\n" +
        "  <div>Content 2</div>\n" +
        "  <div>Content 3</div>\n" +
        "  <div>Content 4</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".grid {\n" +
        "  display: grid;\n" +
        "  grid-template-columns: 1fr 1fr 1fr;\n" +
        "  gap: 10px;\n" +
        "}\n" +
        "\n" +
        ".grid > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        ".header {\n" +
        "  background-color: dimgray !important;\n" +
        "  grid-column: 1 / 4;\n" +
        "}\n" +
        "\n" +
        ".sidebar {\n" +
        "  background-color: gray !important;\n" +
        "  grid-row: 2 / 4;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid\">\n" +
        "  <div class=\"header\">Header</div>\n" +
        "  <div class=\"sidebar\">Sidebar</div>\n" +
        "  <div>Content 1</div>\n" +
        "  <div>Content 2</div>\n" +
        "  <div>Content 3</div>\n" +
        "  <div>Content 4</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasHeaderCol", label: "Make <code class=\"w3-codespan\">.header</code> span columns 1 to 4", pattern: "\\.header\\s*\\{[^}]*grid-column\\s*:\\s*1\\s*/\\s*4", flags: "i", linePattern: "grid-column\\s*:\\s*1\\s*/\\s*4", lineFlags: "i" },
        { type: "regex", id: "hasSidebarRow", label: "Make <code class=\"w3-codespan\">.sidebar</code> span rows 2 to 4", pattern: "\\.sidebar\\s*\\{[^}]*grid-row\\s*:\\s*2\\s*/\\s*4", flags: "i", linePattern: "grid-row\\s*:\\s*2\\s*/\\s*4", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "grid-column\\s*:\\s*span\\s+3", flags: "i", msg: "You can also use <code class='w3-codespan'>grid-column: 1 / 4</code> (line-based) instead of <code class='w3-codespan'>span 3</code>. Both work, but the challenge asks for line numbers." }
      ]
    }
  ]
};
