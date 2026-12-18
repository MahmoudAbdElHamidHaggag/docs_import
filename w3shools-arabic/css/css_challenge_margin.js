window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "margin_sides_auto",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.box</code> margin-top to <strong>30px</strong> and margin-bottom to <strong>30px</strong> (individual sides)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.box</code> margin-left to <strong>50px</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>.centered</code> rule: set width to <strong>300px</strong> and margin to <strong>0 auto</strong> (auto centers horizontally)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".box {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 15px;\n" +
        "  /* margin-top, margin-bottom, margin-left */\n" +
        "}\n" +
        "\n" +
        "/* add .centered rule: width and margin auto */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"box\">This box uses individual margin sides.</div>\n" +
        "<div class=\"centered\" style=\"background:dimgray;color:white;padding:15px;\">This box is centered with margin auto.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".box {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  padding: 15px;\n" +
        "  margin-top: 30px;\n" +
        "  margin-bottom: 30px;\n" +
        "  margin-left: 50px;\n" +
        "}\n" +
        "\n" +
        ".centered {\n" +
        "  width: 300px;\n" +
        "  margin: 0 auto;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"box\">This box uses individual margin sides.</div>\n" +
        "<div class=\"centered\" style=\"background:dimgray;color:white;padding:15px;\">This box is centered with margin auto.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMarginTop", label: "Set <code class=\"w3-codespan\">.box</code> margin-top to <strong>30px</strong>", pattern: "\\.box\\s*\\{[^}]*margin-top\\s*:\\s*30px", flags: "i", linePattern: "margin-top\\s*:\\s*30px", lineFlags: "i" },
        { type: "regex", id: "hasMarginBottom", label: "Set <code class=\"w3-codespan\">.box</code> margin-bottom to <strong>30px</strong>", pattern: "\\.box\\s*\\{[^}]*margin-bottom\\s*:\\s*30px", flags: "i", linePattern: "margin-bottom\\s*:\\s*30px", lineFlags: "i" },
        { type: "regex", id: "hasMarginLeft", label: "Set <code class=\"w3-codespan\">.box</code> margin-left to <strong>50px</strong>", pattern: "\\.box\\s*\\{[^}]*margin-left\\s*:\\s*50px", flags: "i", linePattern: "margin-left\\s*:\\s*50px", lineFlags: "i" },
        { type: "regex", id: "hasCenteredWidth", label: "Add <code class=\"w3-codespan\">.centered</code> width <strong>300px</strong>", pattern: "\\.centered\\s*\\{[^}]*width\\s*:\\s*300px", flags: "i", linePattern: "^\\.centered|width\\s*:\\s*300px", lineFlags: "i", lineScope: "^\\.centered\\s*\\{" },
        { type: "regex", id: "hasAuto", label: "Set <code class=\"w3-codespan\">.centered</code> margin to <strong>0 auto</strong>", pattern: "\\.centered\\s*\\{[^}]*margin\\s*:\\s*0\\s+auto", flags: "i", linePattern: "^\\.centered|margin\\s*:\\s*0\\s+auto", lineFlags: "i", lineScope: "^\\.centered\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "margin\\s*:\\s*auto\\s*;", flags: "i", msg: "Use <code class='w3-codespan'>margin: 0 auto</code> to center horizontally. Just <code class='w3-codespan'>margin: auto</code> adds auto margins on all four sides." },
        { pattern: "margin\\s*:\\s*30px\\s+0\\s+30px\\s+50px", flags: "i", msg: "This challenge asks for individual margin properties (<code class='w3-codespan'>margin-top</code>, <code class='w3-codespan'>margin-bottom</code>, <code class='w3-codespan'>margin-left</code>), not the shorthand." }
      ]
    }
  ]
};
