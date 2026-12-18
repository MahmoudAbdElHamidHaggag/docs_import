window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "mediaqueries_breakpoints",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>For screens up to 600px: set <code class='w3-codespan'>.column</code> width to <strong>100%</strong> inside <code class='w3-codespan'>@media (max-width: 600px)</code></li>" +
        "<li style='margin-top:8px'>For screens 601px to 900px: set <code class='w3-codespan'>.column</code> width to <strong>50%</strong> inside <code class='w3-codespan'>@media (max-width: 900px)</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "* { box-sizing: border-box; }\n" +
        "\n" +
        ".row::after {\n" +
        "  content: \"\";\n" +
        "  display: table;\n" +
        "  clear: both;\n" +
        "}\n" +
        "\n" +
        ".column {\n" +
        "  float: left;\n" +
        "  width: 25%;\n" +
        "  padding: 15px;\n" +
        "  background-color: #f1f1f1;\n" +
        "  border: 1px solid lightgray;\n" +
        "}\n" +
        "\n" +
        "/* @media for max-width 900px */\n" +
        "\n" +
        "/* @media for max-width 600px */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"row\">\n" +
        "  <div class=\"column\">Col 1</div>\n" +
        "  <div class=\"column\">Col 2</div>\n" +
        "  <div class=\"column\">Col 3</div>\n" +
        "  <div class=\"column\">Col 4</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "* { box-sizing: border-box; }\n" +
        "\n" +
        ".row::after {\n" +
        "  content: \"\";\n" +
        "  display: table;\n" +
        "  clear: both;\n" +
        "}\n" +
        "\n" +
        ".column {\n" +
        "  float: left;\n" +
        "  width: 25%;\n" +
        "  padding: 15px;\n" +
        "  background-color: #f1f1f1;\n" +
        "  border: 1px solid lightgray;\n" +
        "}\n" +
        "\n" +
        "@media (max-width: 900px) {\n" +
        "  .column {\n" +
        "    width: 50%;\n" +
        "  }\n" +
        "}\n" +
        "\n" +
        "@media (max-width: 600px) {\n" +
        "  .column {\n" +
        "    width: 100%;\n" +
        "  }\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"row\">\n" +
        "  <div class=\"column\">Col 1</div>\n" +
        "  <div class=\"column\">Col 2</div>\n" +
        "  <div class=\"column\">Col 3</div>\n" +
        "  <div class=\"column\">Col 4</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMedia900", label: "Add <code class=\"w3-codespan\">@media (max-width: 900px)</code>", pattern: "@media[^{]*\\(\\s*max-width\\s*:\\s*900px\\s*\\)", flags: "i", linePattern: "@media.*900px", lineFlags: "i" },
        { type: "regex", id: "has50", label: "Set width to <strong>50%</strong> at 900px breakpoint", pattern: "@media[^{]*\\(\\s*max-width\\s*:\\s*900px\\s*\\)[^@]*width\\s*:\\s*50%", flags: "i", linePattern: "width\\s*:\\s*50%", lineFlags: "i" },
        { type: "regex", id: "hasMedia600", label: "Add <code class=\"w3-codespan\">@media (max-width: 600px)</code>", pattern: "@media[^{]*\\(\\s*max-width\\s*:\\s*600px\\s*\\)", flags: "i", linePattern: "@media.*600px", lineFlags: "i" },
        { type: "regex", id: "has100", label: "Set width to <strong>100%</strong> at 600px breakpoint", pattern: "@media[^{]*\\(\\s*max-width\\s*:\\s*600px\\s*\\)[^@]*width\\s*:\\s*100%", flags: "i", linePattern: "width\\s*:\\s*100%", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "@media[^{]*\\(\\s*min-width", flags: "i", msg: "Use <code class='w3-codespan'>max-width</code> for mobile-first breakpoints. <code class='w3-codespan'>max-width: 600px</code> targets screens 600px and smaller." }
      ]
    }
  ]
};
