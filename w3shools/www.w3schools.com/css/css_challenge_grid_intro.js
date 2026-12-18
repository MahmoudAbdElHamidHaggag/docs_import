window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "grid_intro_layout",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.grid-container</code> display to <strong>grid</strong></li>" +
        "<li style='margin-top:8px'>Define 3 equal columns using <strong>grid-template-columns: auto auto auto</strong></li>" +
        "<li style='margin-top:8px'>Set the gap to <strong>10px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".grid-container {\n" +
        "  background-color: #f1f1f1;\n" +
        "  padding: 10px;\n" +
        "  /* display, grid-template-columns, gap */\n" +
        "}\n" +
        "\n" +
        ".grid-container > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid-container\">\n" +
        "  <div>1</div>\n" +
        "  <div>2</div>\n" +
        "  <div>3</div>\n" +
        "  <div>4</div>\n" +
        "  <div>5</div>\n" +
        "  <div>6</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".grid-container {\n" +
        "  background-color: #f1f1f1;\n" +
        "  padding: 10px;\n" +
        "  display: grid;\n" +
        "  grid-template-columns: auto auto auto;\n" +
        "  gap: 10px;\n" +
        "}\n" +
        "\n" +
        ".grid-container > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  text-align: center;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid-container\">\n" +
        "  <div>1</div>\n" +
        "  <div>2</div>\n" +
        "  <div>3</div>\n" +
        "  <div>4</div>\n" +
        "  <div>5</div>\n" +
        "  <div>6</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasGrid", label: "Set display to <strong>grid</strong>", pattern: "\\.grid-container\\s*\\{[^}]*display\\s*:\\s*grid", flags: "i", linePattern: "display\\s*:\\s*grid", lineFlags: "i" },
        { type: "regex", id: "hasCols", label: "Set grid-template-columns to <strong>auto auto auto</strong>", pattern: "\\.grid-container\\s*\\{[^}]*grid-template-columns\\s*:\\s*auto\\s+auto\\s+auto", flags: "i", linePattern: "grid-template-columns\\s*:\\s*auto\\s+auto\\s+auto", lineFlags: "i" },
        { type: "regex", id: "hasGap", label: "Set gap to <strong>10px</strong>", pattern: "\\.grid-container\\s*\\{[^}]*gap\\s*:\\s*10px", flags: "i", linePattern: "gap\\s*:\\s*10px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "display\\s*:\\s*flex", flags: "i", msg: "Use <code class='w3-codespan'>display: grid</code> for a grid layout, not <code class='w3-codespan'>display: flex</code>." }
      ]
    }
  ]
};
