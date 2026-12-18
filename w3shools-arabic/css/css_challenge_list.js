window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "list_styled_nav",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>ul</code> list-style-type to <strong>none</strong> (remove bullets)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>ul</code> padding to <strong>0</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>li</code> rule: set padding to <strong>8px 16px</strong>, background-color to <strong>#f1f1f1</strong>, and margin-bottom to <strong>2px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "ul {\n" +
        "  /* list-style-type and padding */\n" +
        "}\n" +
        "\n" +
        "/* add li rule here */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Navigation Menu</h2>\n" +
        "<ul>\n" +
        "  <li>Home</li>\n" +
        "  <li>About</li>\n" +
        "  <li>Services</li>\n" +
        "  <li>Contact</li>\n" +
        "</ul>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "ul {\n" +
        "  list-style-type: none;\n" +
        "  padding: 0;\n" +
        "}\n" +
        "\n" +
        "li {\n" +
        "  padding: 8px 16px;\n" +
        "  background-color: #f1f1f1;\n" +
        "  margin-bottom: 2px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Navigation Menu</h2>\n" +
        "<ul>\n" +
        "  <li>Home</li>\n" +
        "  <li>About</li>\n" +
        "  <li>Services</li>\n" +
        "  <li>Contact</li>\n" +
        "</ul>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasNone", label: "Set <code class=\"w3-codespan\">ul</code> list-style-type to <strong>none</strong>", pattern: "ul\\s*\\{[^}]*list-style-type\\s*:\\s*none", flags: "i", linePattern: "list-style-type\\s*:\\s*none", lineFlags: "i" },
        { type: "regex", id: "hasPad0", label: "Set <code class=\"w3-codespan\">ul</code> padding to <strong>0</strong>", pattern: "ul\\s*\\{[^}]*padding\\s*:\\s*0", flags: "i", linePattern: "padding\\s*:\\s*0", lineFlags: "i" },
        { type: "regex", id: "hasLiPad", label: "Set <code class=\"w3-codespan\">li</code> padding to <strong>8px 16px</strong>", pattern: "li\\s*\\{[^}]*padding\\s*:\\s*8px\\s+16px", flags: "i", linePattern: "^\\s*li\\s*\\{|padding\\s*:\\s*8px\\s+16px", lineFlags: "i", lineScope: "^\\s*li\\s*\\{" },
        { type: "regex", id: "hasLiBg", label: "Set <code class=\"w3-codespan\">li</code> background-color to <strong>#f1f1f1</strong>", pattern: "li\\s*\\{[^}]*background-color\\s*:\\s*#f1f1f1", flags: "i", linePattern: "^\\s*li\\s*\\{|background-color\\s*:\\s*#f1f1f1", lineFlags: "i", lineScope: "^\\s*li\\s*\\{" },
        { type: "regex", id: "hasLiMb", label: "Set <code class=\"w3-codespan\">li</code> margin-bottom to <strong>2px</strong>", pattern: "li\\s*\\{[^}]*margin-bottom\\s*:\\s*2px", flags: "i", linePattern: "^\\s*li\\s*\\{|margin-bottom\\s*:\\s*2px", lineFlags: "i", lineScope: "^\\s*li\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "list-style\\s*:\\s*none", flags: "i", msg: "Use <code class='w3-codespan'>list-style-type: none</code> to specifically remove the bullet markers." }
      ]
    }
  ]
};
