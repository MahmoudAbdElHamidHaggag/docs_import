window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "grid_item_reorder",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#first</code> an order of <strong>3</strong> (move it last)</li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#second</code> an order of <strong>1</strong> (move it first)</li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>#third</code> an order of <strong>2</strong> (move it to the middle)</li>" +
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
        "  font-size: 20px;\n" +
        "}\n" +
        "\n" +
        "#first { /* order */ }\n" +
        "#second { /* order */ }\n" +
        "#third { /* order */ }\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid\">\n" +
        "  <div id=\"first\">A (originally 1st)</div>\n" +
        "  <div id=\"second\">B (originally 2nd)</div>\n" +
        "  <div id=\"third\">C (originally 3rd)</div>\n" +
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
        "  font-size: 20px;\n" +
        "}\n" +
        "\n" +
        "#first { order: 3; }\n" +
        "#second { order: 1; }\n" +
        "#third { order: 2; }\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid\">\n" +
        "  <div id=\"first\">A (originally 1st)</div>\n" +
        "  <div id=\"second\">B (originally 2nd)</div>\n" +
        "  <div id=\"third\">C (originally 3rd)</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasFirst", label: "Set <code class=\"w3-codespan\">#first</code> order to <strong>3</strong>", pattern: "#first\\s*\\{[^}]*order\\s*:\\s*3", flags: "i", linePattern: "order\\s*:\\s*3", lineFlags: "i" },
        { type: "regex", id: "hasSecond", label: "Set <code class=\"w3-codespan\">#second</code> order to <strong>1</strong>", pattern: "#second\\s*\\{[^}]*order\\s*:\\s*1", flags: "i", linePattern: "order\\s*:\\s*1", lineFlags: "i" },
        { type: "regex", id: "hasThird", label: "Set <code class=\"w3-codespan\">#third</code> order to <strong>2</strong>", pattern: "#third\\s*\\{[^}]*order\\s*:\\s*2", flags: "i", linePattern: "order\\s*:\\s*2", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "order\\s*:\\s*0", flags: "i", msg: "All items default to <code class='w3-codespan'>order: 0</code>. Use values 1, 2, 3 to reorder them explicitly." }
      ]
    }
  ]
};
