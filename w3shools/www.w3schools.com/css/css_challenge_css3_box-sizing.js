window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "box_sizing_comparison",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Apply <code class='w3-codespan'>box-sizing: border-box</code> to all elements using the <strong>*</strong> (universal) selector</li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.col</code> width to <strong>50%</strong>, padding to <strong>20px</strong>, and float to <strong>left</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "/* apply border-box to all elements */\n" +
        "\n" +
        ".col {\n" +
        "  border: 1px solid silver;\n" +
        "  /* width, padding, float */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Two Equal Columns</h1>\n" +
        "<div class=\"col\">Column 1 - with border-box, padding is included in the 50% width.</div>\n" +
        "<div class=\"col\">Column 2 - both columns fit side by side.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "* {\n" +
        "  box-sizing: border-box;\n" +
        "}\n" +
        "\n" +
        ".col {\n" +
        "  border: 1px solid silver;\n" +
        "  width: 50%;\n" +
        "  padding: 20px;\n" +
        "  float: left;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Two Equal Columns</h1>\n" +
        "<div class=\"col\">Column 1 - with border-box, padding is included in the 50% width.</div>\n" +
        "<div class=\"col\">Column 2 - both columns fit side by side.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasUniversal", label: "Apply <code class=\"w3-codespan\">box-sizing: border-box</code> to <strong>*</strong>", pattern: "\\*\\s*\\{[^}]*box-sizing\\s*:\\s*border-box", flags: "i", linePattern: "\\*\\s*\\{|box-sizing\\s*:\\s*border-box", lineFlags: "i" },
        { type: "regex", id: "hasWidth", label: "Set <code class=\"w3-codespan\">.col</code> width to <strong>50%</strong>", pattern: "\\.col\\s*\\{[^}]*width\\s*:\\s*50%", flags: "i", linePattern: "width\\s*:\\s*50%", lineFlags: "i" },
        { type: "regex", id: "hasPadding", label: "Set <code class=\"w3-codespan\">.col</code> padding to <strong>20px</strong>", pattern: "\\.col\\s*\\{[^}]*padding\\s*:\\s*20px", flags: "i", linePattern: "padding\\s*:\\s*20px", lineFlags: "i" },
        { type: "regex", id: "hasFloat", label: "Set <code class=\"w3-codespan\">.col</code> float to <strong>left</strong>", pattern: "\\.col\\s*\\{[^}]*float\\s*:\\s*left", flags: "i", linePattern: "float\\s*:\\s*left", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.col\\s*\\{[^}]*box-sizing", flags: "i", msg: "Apply <code class='w3-codespan'>box-sizing: border-box</code> to the universal selector <code class='w3-codespan'>*</code> so it applies to all elements - this is the recommended best practice." }
      ]
    }
  ]
};
