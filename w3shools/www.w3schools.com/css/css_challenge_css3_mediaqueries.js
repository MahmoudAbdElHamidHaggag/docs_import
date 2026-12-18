window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "mediaqueries_responsive",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a media query for screens with <strong>max-width: 768px</strong></li>" +
        "<li style='margin-top:8px'>Inside the media query, change <code class='w3-codespan'>.col</code> width to <strong>100%</strong> (stack columns on small screens)</li>" +
        "<li style='margin-top:8px'>Inside the media query, hide <code class='w3-codespan'>.sidebar</code> with <strong>display: none</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "* { box-sizing: border-box; }\n" +
        "\n" +
        ".col {\n" +
        "  float: left;\n" +
        "  width: 50%;\n" +
        "  padding: 15px;\n" +
        "}\n" +
        "\n" +
        ".sidebar {\n" +
        "  background-color: #f1f1f1;\n" +
        "  padding: 15px;\n" +
        "}\n" +
        "\n" +
        "/* media query for small screens */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"col\">Main Content</div>\n" +
        "<div class=\"col\">Second Column</div>\n" +
        "<div class=\"sidebar\">Sidebar (hidden on small screens)</div>\n" +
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
        ".col {\n" +
        "  float: left;\n" +
        "  width: 50%;\n" +
        "  padding: 15px;\n" +
        "}\n" +
        "\n" +
        ".sidebar {\n" +
        "  background-color: #f1f1f1;\n" +
        "  padding: 15px;\n" +
        "}\n" +
        "\n" +
        "@media (max-width: 768px) {\n" +
        "  .col {\n" +
        "    width: 100%;\n" +
        "  }\n" +
        "  .sidebar {\n" +
        "    display: none;\n" +
        "  }\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"col\">Main Content</div>\n" +
        "<div class=\"col\">Second Column</div>\n" +
        "<div class=\"sidebar\">Sidebar (hidden on small screens)</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMedia", label: "Create a media query with <strong>max-width: 768px</strong>", pattern: "@media[^{]*\\(\\s*max-width\\s*:\\s*768px\\s*\\)", flags: "i", linePattern: "@media.*max-width.*768px", lineFlags: "i" },
        { type: "regex", id: "hasColWidth", label: "Inside the query, set <code class=\"w3-codespan\">.col</code> width to <strong>100%</strong>", pattern: "@media[^{]*\\{[^}]*\\.col\\s*\\{[^}]*width\\s*:\\s*100%", flags: "is", linePattern: "width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasSidebarHide", label: "Inside the query, hide <code class=\"w3-codespan\">.sidebar</code> with <strong>display: none</strong>", pattern: "@media[^{]*\\{[\\s\\S]*?\\.sidebar\\s*\\{[^}]*display\\s*:\\s*none", flags: "i", linePattern: "display\\s*:\\s*none", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "@media[^{]*\\(\\s*min-width", flags: "i", msg: "Use <code class='w3-codespan'>max-width: 768px</code> (not min-width) to target screens <em>smaller</em> than 768px." }
      ]
    }
  ]
};
