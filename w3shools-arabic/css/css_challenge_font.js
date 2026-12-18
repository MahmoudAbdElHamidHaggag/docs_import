window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "font_three_families",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.serif</code> font-family to <strong>\"Times New Roman\", Times, serif</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.sans</code> font-family to <strong>Arial, Helvetica, sans-serif</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>.mono</code> rule: set font-family to <strong>\"Courier New\", Courier, monospace</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".serif {\n" +
        "  /* Times New Roman with fallbacks */\n" +
        "}\n" +
        "\n" +
        ".sans {\n" +
        "  /* Arial with fallbacks */\n" +
        "}\n" +
        "\n" +
        "/* add .mono rule here */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p class=\"serif\">This is a serif font (Times New Roman).</p>\n" +
        "<p class=\"sans\">This is a sans-serif font (Arial).</p>\n" +
        "<p class=\"mono\">This is a monospace font (Courier New).</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".serif {\n" +
        "  font-family: \"Times New Roman\", Times, serif;\n" +
        "}\n" +
        "\n" +
        ".sans {\n" +
        "  font-family: Arial, Helvetica, sans-serif;\n" +
        "}\n" +
        "\n" +
        ".mono {\n" +
        "  font-family: \"Courier New\", Courier, monospace;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p class=\"serif\">This is a serif font (Times New Roman).</p>\n" +
        "<p class=\"sans\">This is a sans-serif font (Arial).</p>\n" +
        "<p class=\"mono\">This is a monospace font (Courier New).</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasSerif", label: "Set <code class=\"w3-codespan\">.serif</code> font-family to <strong>\"Times New Roman\", Times, serif</strong>", pattern: "\\.serif\\s*\\{[^}]*font-family\\s*:[^}]*Times New Roman[^}]*serif", flags: "i", linePattern: "font-family\\s*:.*Times New Roman", lineFlags: "i" },
        { type: "regex", id: "hasSans", label: "Set <code class=\"w3-codespan\">.sans</code> font-family to <strong>Arial, Helvetica, sans-serif</strong>", pattern: "\\.sans\\s*\\{[^}]*font-family\\s*:[^}]*Arial[^}]*sans-serif", flags: "i", linePattern: "font-family\\s*:.*Arial", lineFlags: "i" },
        { type: "regex", id: "hasMono", label: "Add a <code class=\"w3-codespan\">.mono</code> rule with font-family <strong>\"Courier New\", Courier, monospace</strong>", pattern: "\\.mono\\s*\\{[^}]*font-family\\s*:[^}]*Courier New[^}]*monospace", flags: "i", linePattern: "^\\.mono|font-family\\s*:.*Courier New", lineFlags: "i", lineScope: "^\\.mono\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "font-family\\s*:\\s*Times New Roman[^,]", flags: "i", msg: "Multi-word font names need quotes: <code class='w3-codespan'>\"Times New Roman\"</code>. Always end with a generic family as fallback." }
      ]
    }
  ]
};
