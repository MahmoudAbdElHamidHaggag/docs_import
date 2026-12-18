window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "grid_12col_layout",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.grid</code> grid-template-columns to <strong>repeat(12, 1fr)</strong> (12-column grid)</li>" +
        "<li style='margin-top:8px'>Make <code class='w3-codespan'>.col-8</code> span 8 columns using <strong>grid-column: span 8</strong></li>" +
        "<li style='margin-top:8px'>Make <code class='w3-codespan'>.col-4</code> span 4 columns using <strong>grid-column: span 4</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".grid {\n" +
        "  display: grid;\n" +
        "  gap: 10px;\n" +
        "  /* grid-template-columns: 12 equal columns */\n" +
        "}\n" +
        "\n" +
        ".grid > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        ".col-8 {\n" +
        "  /* span 8 columns */\n" +
        "}\n" +
        "\n" +
        ".col-4 {\n" +
        "  background-color: dimgray !important;\n" +
        "  /* span 4 columns */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid\">\n" +
        "  <div class=\"col-8\">Main (8/12)</div>\n" +
        "  <div class=\"col-4\">Sidebar (4/12)</div>\n" +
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
        "  gap: 10px;\n" +
        "  grid-template-columns: repeat(12, 1fr);\n" +
        "}\n" +
        "\n" +
        ".grid > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "\n" +
        ".col-8 {\n" +
        "  grid-column: span 8;\n" +
        "}\n" +
        "\n" +
        ".col-4 {\n" +
        "  background-color: dimgray !important;\n" +
        "  grid-column: span 4;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid\">\n" +
        "  <div class=\"col-8\">Main (8/12)</div>\n" +
        "  <div class=\"col-4\">Sidebar (4/12)</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "has12Cols", label: "Set grid-template-columns to <strong>repeat(12, 1fr)</strong>", pattern: "\\.grid\\s*\\{[^}]*grid-template-columns\\s*:\\s*repeat\\s*\\(\\s*12\\s*,\\s*1fr\\s*\\)", flags: "i", linePattern: "grid-template-columns\\s*:\\s*repeat\\s*\\(\\s*12", lineFlags: "i" },
        { type: "regex", id: "hasCol8", label: "Make <code class=\"w3-codespan\">.col-8</code> span 8 columns", pattern: "\\.col-8\\s*\\{[^}]*grid-column\\s*:\\s*span\\s+8", flags: "i", linePattern: "grid-column\\s*:\\s*span\\s+8", lineFlags: "i" },
        { type: "regex", id: "hasCol4", label: "Make <code class=\"w3-codespan\">.col-4</code> span 4 columns", pattern: "\\.col-4\\s*\\{[^}]*grid-column\\s*:\\s*span\\s+4", flags: "i", linePattern: "grid-column\\s*:\\s*span\\s+4", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "grid-template-columns\\s*:\\s*(1fr\\s+){11}1fr", flags: "i", msg: "Use <code class='w3-codespan'>repeat(12, 1fr)</code> instead of writing out all 12 values - it's cleaner and easier to maintain." }
      ]
    }
  ]
};
