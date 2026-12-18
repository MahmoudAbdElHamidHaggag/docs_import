window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "performance_optimize",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Replace the <code class='w3-codespan'>*</code> universal selector with <code class='w3-codespan'>.card</code> (target only what's needed)</li>" +
        "<li style='margin-top:8px'>Replace the four border properties with the shorthand: <strong>border: 1px solid lightgray</strong></li>" +
        "<li style='margin-top:8px'>Replace the four padding properties with the shorthand: <strong>padding: 15px 20px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "* {\n" +
        "  border-top: 1px solid lightgray;\n" +
        "  border-right: 1px solid lightgray;\n" +
        "  border-bottom: 1px solid lightgray;\n" +
        "  border-left: 1px solid lightgray;\n" +
        "  padding-top: 15px;\n" +
        "  padding-right: 20px;\n" +
        "  padding-bottom: 15px;\n" +
        "  padding-left: 20px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"card\">\n" +
        "  <h3>Optimized CSS</h3>\n" +
        "  <p>Use shorthand properties and specific selectors.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".card {\n" +
        "  border: 1px solid lightgray;\n" +
        "  padding: 15px 20px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"card\">\n" +
        "  <h3>Optimized CSS</h3>\n" +
        "  <p>Use shorthand properties and specific selectors.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasCard", label: "Change selector to <code class=\"w3-codespan\">.card</code>", pattern: "\\.card\\s*\\{", flags: "i", linePattern: "\\.card\\s*\\{", lineFlags: "i" },
        { type: "regex", id: "hasBorderShort", label: "Use shorthand: <strong>border: 1px solid lightgray</strong>", pattern: "border\\s*:\\s*1px\\s+solid\\s+lightgray", flags: "i", linePattern: "border\\s*:\\s*1px\\s+solid\\s+lightgray", lineFlags: "i" },
        { type: "regex", id: "hasPadShort", label: "Use shorthand: <strong>padding: 15px 20px</strong>", pattern: "padding\\s*:\\s*15px\\s+20px", flags: "i", linePattern: "padding\\s*:\\s*15px\\s+20px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\*\\s*\\{", flags: "", msg: "Replace the <code class='w3-codespan'>*</code> universal selector with <code class='w3-codespan'>.card</code>. The universal selector applies styles to every element, which is slow." }
      ]
    }
  ]
};
