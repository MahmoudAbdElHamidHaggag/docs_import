window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "overflow_auto_hidden",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.scroll-box</code> overflow to <strong>auto</strong> (scrollbar only when needed)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.clip-box</code> overflow to <strong>hidden</strong> (clip overflowing content)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".box {\n" +
        "  width: 250px;\n" +
        "  height: 100px;\n" +
        "  border: 1px solid lightgray;\n" +
        "  padding: 10px;\n" +
        "  margin-bottom: 15px;\n" +
        "}\n" +
        "\n" +
        ".scroll-box {\n" +
        "  /* overflow: scrollbar when needed */\n" +
        "}\n" +
        "\n" +
        ".clip-box {\n" +
        "  /* overflow: clip content */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"box scroll-box\">\n" +
        "  <p>This box has a lot of content. When it overflows, a scrollbar appears automatically. This is useful for content areas with variable length.</p>\n" +
        "</div>\n" +
        "\n" +
        "<div class=\"box clip-box\">\n" +
        "  <p>This box clips any content that overflows. The extra content is hidden and not accessible to the user.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".box {\n" +
        "  width: 250px;\n" +
        "  height: 100px;\n" +
        "  border: 1px solid lightgray;\n" +
        "  padding: 10px;\n" +
        "  margin-bottom: 15px;\n" +
        "}\n" +
        "\n" +
        ".scroll-box {\n" +
        "  overflow: auto;\n" +
        "}\n" +
        "\n" +
        ".clip-box {\n" +
        "  overflow: hidden;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"box scroll-box\">\n" +
        "  <p>This box has a lot of content. When it overflows, a scrollbar appears automatically. This is useful for content areas with variable length.</p>\n" +
        "</div>\n" +
        "\n" +
        "<div class=\"box clip-box\">\n" +
        "  <p>This box clips any content that overflows. The extra content is hidden and not accessible to the user.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasAuto", label: "Set <code class=\"w3-codespan\">.scroll-box</code> overflow to <strong>auto</strong>", pattern: "\\.scroll-box\\s*\\{[^}]*overflow\\s*:\\s*auto", flags: "i", linePattern: "overflow\\s*:\\s*auto", lineFlags: "i" },
        { type: "regex", id: "hasHidden", label: "Set <code class=\"w3-codespan\">.clip-box</code> overflow to <strong>hidden</strong>", pattern: "\\.clip-box\\s*\\{[^}]*overflow\\s*:\\s*hidden", flags: "i", linePattern: "overflow\\s*:\\s*hidden", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "overflow\\s*:\\s*scroll", flags: "i", msg: "Use <code class='w3-codespan'>overflow: auto</code> instead of <code class='w3-codespan'>scroll</code>. <code class='w3-codespan'>auto</code> only shows scrollbars when content actually overflows." }
      ]
    }
  ]
};
