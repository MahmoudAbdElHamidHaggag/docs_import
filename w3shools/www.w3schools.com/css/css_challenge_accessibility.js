window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "accessibility_styles",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Fix the color contrast: set <code class='w3-codespan'>body</code> background-color to <strong>#ffffff</strong> and color to <strong>#000000</strong></li>" +
        "<li style='margin-top:8px'>Improve readability: set <code class='w3-codespan'>body</code> font-size to <strong>1rem</strong> and line-height to <strong>1.6</strong></li>" +
        "<li style='margin-top:8px'>Add a visible focus indicator: set <code class='w3-codespan'>a:focus</code> outline to <strong>2px solid orange</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {\n" +
        "  font-family: Arial, sans-serif;\n" +
        "  background-color: gainsboro;\n" +
        "  color: silver;\n" +
        "  /* fix contrast, font-size, line-height */\n" +
        "}\n" +
        "\n" +
        "a:focus {\n" +
        "  /* add visible focus outline */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<nav>\n" +
        "  <a href=\"#\">Home</a> |\n" +
        "  <a href=\"#\">About</a> |\n" +
        "  <a href=\"#\">Contact</a>\n" +
        "</nav>\n" +
        "<main>\n" +
        "  <h1>Welcome</h1>\n" +
        "  <p>This page demonstrates accessible CSS styling.</p>\n" +
        "</main>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {\n" +
        "  font-family: Arial, sans-serif;\n" +
        "  background-color: #ffffff;\n" +
        "  color: #000000;\n" +
        "  font-size: 1rem;\n" +
        "  line-height: 1.6;\n" +
        "}\n" +
        "\n" +
        "a:focus {\n" +
        "  outline: 2px solid orange;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<nav>\n" +
        "  <a href=\"#\">Home</a> |\n" +
        "  <a href=\"#\">About</a> |\n" +
        "  <a href=\"#\">Contact</a>\n" +
        "</nav>\n" +
        "<main>\n" +
        "  <h1>Welcome</h1>\n" +
        "  <p>This page demonstrates accessible CSS styling.</p>\n" +
        "</main>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBgColor", label: "Set <code class=\"w3-codespan\">body</code> background-color to <strong>#ffffff</strong>", pattern: "body\\s*\\{[^}]*background-color\\s*:\\s*#(?:ffffff|fff)\\b", flags: "i", linePattern: "background-color\\s*:\\s*#(?:ffffff|fff)\\b", lineFlags: "i" },
        { type: "regex", id: "hasTextColor", label: "Set <code class=\"w3-codespan\">body</code> color to <strong>#000000</strong>", pattern: "body\\s*\\{[^}]*(?:^|[^-])color\\s*:\\s*#(?:000000|000)\\b", flags: "im", linePattern: "(?:^|[^-])color\\s*:\\s*#(?:000000|000)\\b", lineFlags: "i" },
        { type: "regex", id: "hasFontSize", label: "Set <code class=\"w3-codespan\">body</code> font-size to <strong>1rem</strong>", pattern: "body\\s*\\{[^}]*font-size\\s*:\\s*1rem", flags: "i", linePattern: "font-size\\s*:\\s*1rem", lineFlags: "i" },
        { type: "regex", id: "hasLineHeight", label: "Set <code class=\"w3-codespan\">body</code> line-height to <strong>1.6</strong>", pattern: "body\\s*\\{[^}]*line-height\\s*:\\s*1\\.6", flags: "i", linePattern: "line-height\\s*:\\s*1\\.6", lineFlags: "i" },
        { type: "regex", id: "hasFocusOutline", label: "Set <code class=\"w3-codespan\">a:focus</code> outline to <strong>2px solid orange</strong>", pattern: "a:focus\\s*\\{[^}]*outline\\s*:\\s*2px\\s+solid\\s+orange", flags: "i", linePattern: "outline\\s*:\\s*2px\\s+solid\\s+orange", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "outline\\s*:\\s*none", flags: "i", msg: "Never remove focus outlines with <code class='w3-codespan'>outline: none</code> - keyboard users rely on them to see which element is focused." },
        { pattern: "font-size\\s*:\\s*\\d+px", flags: "i", msg: "Use <code class='w3-codespan'>rem</code> instead of <code class='w3-codespan'>px</code> for font-size. This allows users to scale text in their browser settings." }
      ]
    }
  ]
};
