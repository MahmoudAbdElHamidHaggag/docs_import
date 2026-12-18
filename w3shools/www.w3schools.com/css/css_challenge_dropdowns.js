window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "dropdown_menu",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Position the <code class='w3-codespan'>.dropdown</code> as <strong>relative</strong></li>" +
        "<li style='margin-top:8px'>Position the <code class='w3-codespan'>.dropdown-content</code> as <strong>absolute</strong> and hide it with <strong>display: none</strong></li>" +
        "<li style='margin-top:8px'>On hover (<code class='w3-codespan'>.dropdown:hover .dropdown-content</code>), show it with <strong>display: block</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".dropdown {\n" +
        "  display: inline-block;\n" +
        "  /* position */\n" +
        "}\n" +
        "\n" +
        ".dropdown-content {\n" +
        "  background-color: #f9f9f9;\n" +
        "  min-width: 160px;\n" +
        "  box-shadow: 0 8px 16px rgba(0,0,0,0.2);\n" +
        "  padding: 12px;\n" +
        "  /* position and hide */\n" +
        "}\n" +
        "\n" +
        "/* show on hover */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"dropdown\">\n" +
        "  <button>Menu</button>\n" +
        "  <div class=\"dropdown-content\">\n" +
        "    <a href=\"#\">Link 1</a><br>\n" +
        "    <a href=\"#\">Link 2</a><br>\n" +
        "    <a href=\"#\">Link 3</a>\n" +
        "  </div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".dropdown {\n" +
        "  display: inline-block;\n" +
        "  position: relative;\n" +
        "}\n" +
        "\n" +
        ".dropdown-content {\n" +
        "  background-color: #f9f9f9;\n" +
        "  min-width: 160px;\n" +
        "  box-shadow: 0 8px 16px rgba(0,0,0,0.2);\n" +
        "  padding: 12px;\n" +
        "  position: absolute;\n" +
        "  display: none;\n" +
        "}\n" +
        "\n" +
        ".dropdown:hover .dropdown-content {\n" +
        "  display: block;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"dropdown\">\n" +
        "  <button>Menu</button>\n" +
        "  <div class=\"dropdown-content\">\n" +
        "    <a href=\"#\">Link 1</a><br>\n" +
        "    <a href=\"#\">Link 2</a><br>\n" +
        "    <a href=\"#\">Link 3</a>\n" +
        "  </div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasRelative", label: "Set <code class=\"w3-codespan\">.dropdown</code> position to <strong>relative</strong>", pattern: "\\.dropdown\\s*\\{[^}]*position\\s*:\\s*relative", flags: "i", linePattern: "position\\s*:\\s*relative", lineFlags: "i" },
        { type: "regex", id: "hasAbsolute", label: "Set <code class=\"w3-codespan\">.dropdown-content</code> position to <strong>absolute</strong>", pattern: "\\.dropdown-content\\s*\\{[^}]*position\\s*:\\s*absolute", flags: "i", linePattern: "position\\s*:\\s*absolute", lineFlags: "i" },
        { type: "regex", id: "hasHidden", label: "Hide <code class=\"w3-codespan\">.dropdown-content</code> with <strong>display: none</strong>", pattern: "\\.dropdown-content\\s*\\{[^}]*display\\s*:\\s*none", flags: "i", linePattern: "display\\s*:\\s*none", lineFlags: "i" },
        { type: "regex", id: "hasHover", label: "Show on hover with <strong>display: block</strong>", pattern: "\\.dropdown:hover\\s+\\.dropdown-content\\s*\\{[^}]*display\\s*:\\s*block", flags: "i", linePattern: "\\.dropdown:hover|display\\s*:\\s*block", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.dropdown-content\\s*\\{[^}]*position\\s*:\\s*relative", flags: "i", msg: "The dropdown content should be <code class='w3-codespan'>position: absolute</code> (positioned relative to its parent). The parent <code class='w3-codespan'>.dropdown</code> should be <code class='w3-codespan'>position: relative</code>." }
      ]
    }
  ]
};
