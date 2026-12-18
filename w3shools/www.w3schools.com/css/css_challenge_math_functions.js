window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "math_calc_minmax",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.sidebar</code> width using calc: <strong>calc(100% / 3)</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.content</code> width using calc: <strong>calc(100% - 100% / 3)</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.content</code> padding using calc: <strong>calc(1rem + 10px)</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".container {\n" +
        "  display: flex;\n" +
        "}\n" +
        "\n" +
        ".sidebar {\n" +
        "  background-color: dimgray;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  /* width with calc */\n" +
        "}\n" +
        "\n" +
        ".content {\n" +
        "  background-color: #f1f1f1;\n" +
        "  /* width with calc */\n" +
        "  /* padding with calc */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div class=\"sidebar\">Sidebar</div>\n" +
        "  <div class=\"content\">Main Content</div>\n" +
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
        "  display: flex;\n" +
        "}\n" +
        "\n" +
        ".sidebar {\n" +
        "  background-color: dimgray;\n" +
        "  color: white;\n" +
        "  padding: 20px;\n" +
        "  width: calc(100% / 3);\n" +
        "}\n" +
        "\n" +
        ".content {\n" +
        "  background-color: #f1f1f1;\n" +
        "  width: calc(100% - 100% / 3);\n" +
        "  padding: calc(1rem + 10px);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"container\">\n" +
        "  <div class=\"sidebar\">Sidebar</div>\n" +
        "  <div class=\"content\">Main Content</div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasSidebarCalc", label: "Set <code class=\"w3-codespan\">.sidebar</code> width to <strong>calc(100% / 3)</strong>", pattern: "\\.sidebar\\s*\\{[^}]*width\\s*:\\s*calc\\(\\s*100%\\s*/\\s*3\\s*\\)", flags: "i", linePattern: "width\\s*:\\s*calc\\(", lineFlags: "i" },
        { type: "regex", id: "hasContentCalc", label: "Set <code class=\"w3-codespan\">.content</code> width using <strong>calc()</strong>", pattern: "\\.content\\s*\\{[^}]*width\\s*:\\s*calc\\(", flags: "i", linePattern: "width\\s*:\\s*calc\\(", lineFlags: "i" },
        { type: "regex", id: "hasPadCalc", label: "Set <code class=\"w3-codespan\">.content</code> padding to <strong>calc(1rem + 10px)</strong>", pattern: "\\.content\\s*\\{[^}]*padding\\s*:\\s*calc\\(\\s*1rem\\s*\\+\\s*10px\\s*\\)", flags: "i", linePattern: "padding\\s*:\\s*calc\\(", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "width\\s*:\\s*33%", flags: "i", msg: "Use <code class='w3-codespan'>calc(100% / 3)</code> instead of <code class='w3-codespan'>33%</code>. The calc() function gives an exact one-third value." }
      ]
    }
  ]
};
