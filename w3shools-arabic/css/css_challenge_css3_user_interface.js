window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "user_interface_props",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>textarea</code> resize to <strong>horizontal</strong> (only allow horizontal resizing)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>div</code> resize to <strong>both</strong> and overflow to <strong>auto</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "textarea {\n" +
        "  width: 300px;\n" +
        "  height: 80px;\n" +
        "  /* resize horizontal only */\n" +
        "}\n" +
        "\n" +
        "div {\n" +
        "  border: 2px solid silver;\n" +
        "  padding: 20px;\n" +
        "  width: 300px;\n" +
        "  /* resize both and overflow */\n" +
        "}\n" +
        "\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<textarea>Resize me horizontally!</textarea><br><br>\n" +
        "<div>Resize me in both directions!</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "textarea {\n" +
        "  width: 300px;\n" +
        "  height: 80px;\n" +
        "  resize: horizontal;\n" +
        "}\n" +
        "\n" +
        "div {\n" +
        "  border: 2px solid silver;\n" +
        "  padding: 20px;\n" +
        "  width: 300px;\n" +
        "  resize: both;\n" +
        "  overflow: auto;\n" +
        "}\n" +
        "\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<textarea>Resize me horizontally!</textarea><br><br>\n" +
        "<div>Resize me in both directions!</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasHorizontal", label: "Set <code class=\"w3-codespan\">textarea</code> resize to <strong>horizontal</strong>", pattern: "textarea\\s*\\{[^}]*resize\\s*:\\s*horizontal", flags: "i", linePattern: "resize\\s*:\\s*horizontal", lineFlags: "i" },
        { type: "regex", id: "hasBoth", label: "Set <code class=\"w3-codespan\">div</code> resize to <strong>both</strong>", pattern: "div\\s*\\{[^}]*resize\\s*:\\s*both", flags: "i", linePattern: "resize\\s*:\\s*both", lineFlags: "i" },
        { type: "regex", id: "hasOverflow", label: "Set <code class=\"w3-codespan\">div</code> overflow to <strong>auto</strong>", pattern: "div\\s*\\{[^}]*overflow\\s*:\\s*auto", flags: "i", linePattern: "overflow\\s*:\\s*auto", lineFlags: "i" },
      ],
      commonMistakes: [
        { pattern: "div\\s*\\{[^}]*resize\\s*:\\s*both[^}]*(?!overflow)", flags: "i", msg: "The <code class='w3-codespan'>resize</code> property requires <code class='w3-codespan'>overflow</code> to be set (e.g., <code class='w3-codespan'>overflow: auto</code>) to work on non-textarea elements." }
      ]
    }
  ]
};
