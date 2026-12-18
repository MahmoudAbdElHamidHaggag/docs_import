window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "css_variables_theme",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>In <code class='w3-codespan'>:root</code>, define <code class='w3-codespan'>--primary</code> as <strong>#04AA6D</strong> and <code class='w3-codespan'>--text</code> as <strong>white</strong></li>" +
        "<li style='margin-top:8px'>On the <code class='w3-codespan'>.btn</code>, use <code class='w3-codespan'>var(--primary)</code> for background-color and <code class='w3-codespan'>var(--text)</code> for color</li>" +
        "<li style='margin-top:8px'>On the <code class='w3-codespan'>.header</code>, use <code class='w3-codespan'>var(--primary)</code> for background-color</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ":root {\n" +
        "  /* define --primary and --text */\n" +
        "}\n" +
        "\n" +
        ".header {\n" +
        "  padding: 15px;\n" +
        "  /* use var(--primary) */\n" +
        "}\n" +
        "\n" +
        ".btn {\n" +
        "  padding: 10px 20px;\n" +
        "  border: none;\n" +
        "  cursor: pointer;\n" +
        "  /* use var(--primary) and var(--text) */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"header\">My Website</div>\n" +
        "<p><button class=\"btn\">Click Me</button></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ":root {\n" +
        "  --primary: #04AA6D;\n" +
        "  --text: white;\n" +
        "}\n" +
        "\n" +
        ".header {\n" +
        "  padding: 15px;\n" +
        "  background-color: var(--primary);\n" +
        "}\n" +
        "\n" +
        ".btn {\n" +
        "  padding: 10px 20px;\n" +
        "  border: none;\n" +
        "  cursor: pointer;\n" +
        "  background-color: var(--primary);\n" +
        "  color: var(--text);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"header\">My Website</div>\n" +
        "<p><button class=\"btn\">Click Me</button></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasPrimaryVar", label: "Define <code class=\"w3-codespan\">--primary: #04AA6D</code> in :root", pattern: ":root\\s*\\{[^}]*--primary\\s*:\\s*#04AA6D", flags: "i", linePattern: "--primary\\s*:\\s*#04AA6D", lineFlags: "i" },
        { type: "regex", id: "hasTextVar", label: "Define <code class=\"w3-codespan\">--text: white</code> in :root", pattern: ":root\\s*\\{[^}]*--text\\s*:\\s*white", flags: "i", linePattern: "--text\\s*:\\s*white", lineFlags: "i" },
        { type: "regex", id: "hasBtnBg", label: "Use <code class=\"w3-codespan\">var(--primary)</code> on .btn background-color", pattern: "\\.btn\\s*\\{[^}]*background-color\\s*:\\s*var\\s*\\(\\s*--primary\\s*\\)", flags: "i", linePattern: "background-color\\s*:\\s*var\\(--primary\\)", lineFlags: "i" },
        { type: "regex", id: "hasBtnColor", label: "Use <code class=\"w3-codespan\">var(--text)</code> on .btn color", pattern: "\\.btn\\s*\\{[^}]*color\\s*:\\s*var\\s*\\(\\s*--text\\s*\\)", flags: "i", linePattern: "color\\s*:\\s*var\\(--text\\)", lineFlags: "i" },
        { type: "regex", id: "hasHeaderBg", label: "Use <code class=\"w3-codespan\">var(--primary)</code> on .header background-color", pattern: "\\.header\\s*\\{[^}]*background-color\\s*:\\s*var\\s*\\(\\s*--primary\\s*\\)", flags: "i", linePattern: "background-color\\s*:\\s*var\\(--primary\\)", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.btn\\s*\\{[^}]*background-color\\s*:\\s*#04AA6D", flags: "i", msg: "Use the CSS variable <code class='w3-codespan'>var(--primary)</code> instead of the color value directly. That's the whole point of variables!" }
      ]
    }
  ]
};
