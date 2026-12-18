window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "padding_individual_shorthand",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.box1</code> padding using individual sides: padding-top <strong>20px</strong>, padding-right <strong>30px</strong>, padding-bottom <strong>20px</strong>, padding-left <strong>30px</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>.box2</code> rule: set the same padding using the 4-value shorthand: <strong>20px 30px 20px 30px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".box1 {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  /* padding-top, padding-right, padding-bottom, padding-left */\n" +
        "}\n" +
        "\n" +
        "/* add .box2 rule with padding shorthand */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"box1\">Individual padding sides</div>\n" +
        "<br>\n" +
        "<div class=\"box2\" style=\"background-color:#2196F3;color:white;\">Padding shorthand (same result)</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".box1 {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding-top: 20px;\n" +
        "  padding-right: 30px;\n" +
        "  padding-bottom: 20px;\n" +
        "  padding-left: 30px;\n" +
        "}\n" +
        "\n" +
        ".box2 {\n" +
        "  padding: 20px 30px 20px 30px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"box1\">Individual padding sides</div>\n" +
        "<br>\n" +
        "<div class=\"box2\" style=\"background-color:#2196F3;color:white;\">Padding shorthand (same result)</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasPadTop", label: "Set <code class=\"w3-codespan\">.box1</code> padding-top to <strong>20px</strong>", pattern: "\\.box1\\s*\\{[^}]*padding-top\\s*:\\s*20px", flags: "i", linePattern: "padding-top\\s*:\\s*20px", lineFlags: "i" },
        { type: "regex", id: "hasPadRight", label: "Set <code class=\"w3-codespan\">.box1</code> padding-right to <strong>30px</strong>", pattern: "\\.box1\\s*\\{[^}]*padding-right\\s*:\\s*30px", flags: "i", linePattern: "padding-right\\s*:\\s*30px", lineFlags: "i" },
        { type: "regex", id: "hasPadBottom", label: "Set <code class=\"w3-codespan\">.box1</code> padding-bottom to <strong>20px</strong>", pattern: "\\.box1\\s*\\{[^}]*padding-bottom\\s*:\\s*20px", flags: "i", linePattern: "padding-bottom\\s*:\\s*20px", lineFlags: "i" },
        { type: "regex", id: "hasPadLeft", label: "Set <code class=\"w3-codespan\">.box1</code> padding-left to <strong>30px</strong>", pattern: "\\.box1\\s*\\{[^}]*padding-left\\s*:\\s*30px", flags: "i", linePattern: "padding-left\\s*:\\s*30px", lineFlags: "i" },
        { type: "regex", id: "hasShorthand", label: "Add <code class=\"w3-codespan\">.box2</code> padding shorthand <strong>20px 30px 20px 30px</strong>", pattern: "\\.box2\\s*\\{[^}]*padding\\s*:\\s*20px\\s+30px\\s+20px\\s+30px", flags: "i", linePattern: "^\\.box2|padding\\s*:\\s*20px\\s+30px\\s+20px\\s+30px", lineFlags: "i", lineScope: "^\\.box2\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "\\.box1\\s*\\{[^}]*padding\\s*:", flags: "i", msg: "For .box1, use individual properties (<code class='w3-codespan'>padding-top</code>, <code class='w3-codespan'>padding-right</code>, etc.), not the shorthand." }
      ]
    }
  ]
};
