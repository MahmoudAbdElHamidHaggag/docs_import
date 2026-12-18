window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "navbar_horizontal",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Style the navbar: set <code class='w3-codespan'>.navbar</code> background-color to <strong>dimgray</strong> and overflow to <strong>hidden</strong></li>" +
        "<li style='margin-top:8px'>Style the links: set <code class='w3-codespan'>.navbar a</code> float to <strong>left</strong>, color to <strong>white</strong>, and padding to <strong>14px 16px</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.navbar a</code> text-decoration to <strong>none</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.navbar a:hover</code> background-color to <strong>#04AA6D</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".navbar {\n" +
        "  /* background-color, overflow */\n" +
        "}\n" +
        "\n" +
        ".navbar a {\n" +
        "  /* float, color, padding */\n" +
        "  /* text-decoration */\n" +
        "}\n" +
        "\n" +
        ".navbar a:hover {\n" +
        "  /* background-color */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"navbar\">\n" +
        "  <a href=\"#\">Home</a>\n" +
        "  <a href=\"#\">About</a>\n" +
        "  <a href=\"#\">Services</a>\n" +
        "  <a href=\"#\">Contact</a>\n" +
        "</div>\n" +
        "\n" +
        "<h2>Welcome</h2>\n" +
        "<p>This is a horizontal navigation bar.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".navbar {\n" +
        "  background-color: dimgray;\n" +
        "  overflow: hidden;\n" +
        "}\n" +
        "\n" +
        ".navbar a {\n" +
        "  float: left;\n" +
        "  color: white;\n" +
        "  padding: 14px 16px;\n" +
        "  text-decoration: none;\n" +
        "}\n" +
        "\n" +
        ".navbar a:hover {\n" +
        "  background-color: #04AA6D;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"navbar\">\n" +
        "  <a href=\"#\">Home</a>\n" +
        "  <a href=\"#\">About</a>\n" +
        "  <a href=\"#\">Services</a>\n" +
        "  <a href=\"#\">Contact</a>\n" +
        "</div>\n" +
        "\n" +
        "<h2>Welcome</h2>\n" +
        "<p>This is a horizontal navigation bar.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBg", label: "Set <code class=\"w3-codespan\">.navbar</code> background-color to <strong>dimgray</strong>", pattern: "\\.navbar\\s*\\{[^}]*background-color\\s*:\\s*dimgray", flags: "i", linePattern: "background-color\\s*:\\s*dimgray", lineFlags: "i" },
        { type: "regex", id: "hasOverflow", label: "Set overflow to <strong>hidden</strong>", pattern: "\\.navbar\\s*\\{[^}]*overflow\\s*:\\s*hidden", flags: "i", linePattern: "overflow\\s*:\\s*hidden", lineFlags: "i" },
        { type: "regex", id: "hasFloat", label: "Set <code class=\"w3-codespan\">.navbar a</code> float to <strong>left</strong>", pattern: "\\.navbar\\s+a\\s*\\{[^}]*float\\s*:\\s*left", flags: "i", linePattern: "float\\s*:\\s*left", lineFlags: "i" },
        { type: "regex", id: "hasColor", label: "Set color to <strong>white</strong>", pattern: "\\.navbar\\s+a\\s*\\{[^}]*color\\s*:\\s*white", flags: "i", linePattern: "color\\s*:\\s*white", lineFlags: "i" },
        { type: "regex", id: "hasPad", label: "Set padding to <strong>14px 16px</strong>", pattern: "\\.navbar\\s+a\\s*\\{[^}]*padding\\s*:\\s*14px\\s+16px", flags: "i", linePattern: "padding\\s*:\\s*14px\\s+16px", lineFlags: "i" },
        { type: "regex", id: "hasNoDecor", label: "Set text-decoration to <strong>none</strong>", pattern: "\\.navbar\\s+a\\s*\\{[^}]*text-decoration\\s*:\\s*none", flags: "i", linePattern: "text-decoration\\s*:\\s*none", lineFlags: "i" },
        { type: "regex", id: "hasHover", label: "Set hover background-color to <strong>#04AA6D</strong>", pattern: "\\.navbar\\s+a:hover\\s*\\{[^}]*background-color\\s*:\\s*#04AA6D", flags: "i", linePattern: "background-color\\s*:\\s*#04AA6D", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "display\\s*:\\s*inline", flags: "i", msg: "Use <code class='w3-codespan'>float: left</code> for the horizontal navbar pattern. The overflow: hidden on the container clears the floats." }
      ]
    }
  ]
};
