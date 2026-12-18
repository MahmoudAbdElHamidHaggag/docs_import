window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "grid_container_template",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.grid</code> grid-template-columns to <strong>1fr 1fr 1fr</strong> (three equal columns)</li>" +
        "<li style='margin-top:8px'>Set grid-template-rows to <strong>100px 100px</strong> (two rows of 100px)</li>" +
        "<li style='margin-top:8px'>Set justify-content to <strong>center</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".grid {\n" +
        "  display: grid;\n" +
        "  gap: 10px;\n" +
        "  /* grid-template-columns, grid-template-rows, justify-content */\n" +
        "}\n" +
        "\n" +
        ".grid > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  text-align: center;\n" +
        "  line-height: 100px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid\">\n" +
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
        ".grid {\n" +
        "  display: grid;\n" +
        "  gap: 10px;\n" +
        "  grid-template-columns: 1fr 1fr 1fr;\n" +
        "  grid-template-rows: 100px 100px;\n" +
        "  justify-content: center;\n" +
        "}\n" +
        "\n" +
        ".grid > div {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  text-align: center;\n" +
        "  line-height: 100px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid\">\n" +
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
        { type: "regex", id: "hasCols", label: "Set grid-template-columns to <strong>1fr 1fr 1fr</strong>", pattern: "\\.grid\\s*\\{[^}]*grid-template-columns\\s*:\\s*1fr\\s+1fr\\s+1fr", flags: "i", linePattern: "grid-template-columns\\s*:\\s*1fr\\s+1fr\\s+1fr", lineFlags: "i" },
        { type: "regex", id: "hasRows", label: "Set grid-template-rows to <strong>100px 100px</strong>", pattern: "\\.grid\\s*\\{[^}]*grid-template-rows\\s*:\\s*100px\\s+100px", flags: "i", linePattern: "grid-template-rows\\s*:\\s*100px\\s+100px", lineFlags: "i" },
        { type: "regex", id: "hasJustify", label: "Set justify-content to <strong>center</strong>", pattern: "\\.grid\\s*\\{[^}]*justify-content\\s*:\\s*center", flags: "i", linePattern: "justify-content\\s*:\\s*center", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "grid-template-columns\\s*:\\s*auto", flags: "i", msg: "Use <code class='w3-codespan'>1fr 1fr 1fr</code> for equal-width columns. <code class='w3-codespan'>auto</code> sizes columns based on content." }
      ]
    }
  ]
};
