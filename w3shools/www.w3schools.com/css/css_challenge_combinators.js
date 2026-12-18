window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "combinators_types",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use the <strong>descendant</strong> selector <code class='w3-codespan'>div p</code> to set color to <strong>blue</strong></li>" +
        "<li style='margin-top:8px'>Use the <strong>child</strong> selector <code class='w3-codespan'>div > p</code> to set font-weight to <strong>bold</strong></li>" +
        "<li style='margin-top:8px'>Use the <strong>adjacent sibling</strong> selector <code class='w3-codespan'>h2 + p</code> to set color to <strong>red</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "/* descendant: all p inside div */\n" +
        "\n" +
        "/* child: only direct p children of div */\n" +
        "\n" +
        "/* adjacent sibling: first p after h2 */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>\n" +
        "  <p>Direct child of div.</p>\n" +
        "  <section>\n" +
        "    <p>Nested inside section (still a descendant of div).</p>\n" +
        "  </section>\n" +
        "</div>\n" +
        "\n" +
        "<h2>Heading</h2>\n" +
        "<p>First paragraph after the heading.</p>\n" +
        "<p>Second paragraph after the heading.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div p {\n" +
        "  color: blue;\n" +
        "}\n" +
        "\n" +
        "div > p {\n" +
        "  font-weight: bold;\n" +
        "}\n" +
        "\n" +
        "h2 + p {\n" +
        "  color: red;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>\n" +
        "  <p>Direct child of div.</p>\n" +
        "  <section>\n" +
        "    <p>Nested inside section (still a descendant of div).</p>\n" +
        "  </section>\n" +
        "</div>\n" +
        "\n" +
        "<h2>Heading</h2>\n" +
        "<p>First paragraph after the heading.</p>\n" +
        "<p>Second paragraph after the heading.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasDescendant", label: "Use <code class=\"w3-codespan\">div p</code> to set color to <strong>blue</strong>", pattern: "div\\s+p\\s*\\{[^}]*color\\s*:\\s*blue", flags: "i", linePattern: "div\\s+p\\s*\\{|color\\s*:\\s*blue", lineFlags: "i" },
        { type: "regex", id: "hasChild", label: "Use <code class=\"w3-codespan\">div > p</code> to set font-weight to <strong>bold</strong>", pattern: "div\\s*>\\s*p\\s*\\{[^}]*font-weight\\s*:\\s*bold", flags: "i", linePattern: "div\\s*>\\s*p\\s*\\{|font-weight\\s*:\\s*bold", lineFlags: "i" },
        { type: "regex", id: "hasAdjacent", label: "Use <code class=\"w3-codespan\">h2 + p</code> to set color to <strong>red</strong>", pattern: "h2\\s*\\+\\s*p\\s*\\{[^}]*color\\s*:\\s*red", flags: "i", linePattern: "h2\\s*\\+\\s*p\\s*\\{|color\\s*:\\s*red", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "div\\s+p\\s*\\{[^}]*font-weight", flags: "i", msg: "The <strong>bold</strong> style should use the child selector <code class='w3-codespan'>div > p</code> (with >), not the descendant selector <code class='w3-codespan'>div p</code>." }
      ]
    }
  ]
};
