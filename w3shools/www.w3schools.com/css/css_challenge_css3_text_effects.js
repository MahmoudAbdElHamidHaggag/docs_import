window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "text_effects_overflow",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>On the <code class='w3-codespan'>p</code>, set text-overflow to <strong>ellipsis</strong> to show \"...\" for overflowing text</li>" +
        "<li style='margin-top:8px'>On the <code class='w3-codespan'>p</code>, set white-space to <strong>nowrap</strong> and overflow to <strong>hidden</strong> (needed for text-overflow to work)</li>" +
        "<li style='margin-top:8px'>On the <code class='w3-codespan'>h1</code>, set word-wrap to <strong>break-word</strong> to break long words</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "p {\n" +
        "  width: 200px;\n" +
        "  border: 1px solid silver;\n" +
        "  padding: 10px;\n" +
        "  /* text-overflow, white-space, overflow */\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  width: 200px;\n" +
        "  border: 1px solid silver;\n" +
        "  /* word-wrap */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>This is a long paragraph that will overflow the container and should show an ellipsis.</p>\n" +
        "<h1>Thisisaverylongwordthatwillnotfitinsidethebox</h1>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "p {\n" +
        "  width: 200px;\n" +
        "  border: 1px solid silver;\n" +
        "  padding: 10px;\n" +
        "  text-overflow: ellipsis;\n" +
        "  white-space: nowrap;\n" +
        "  overflow: hidden;\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  width: 200px;\n" +
        "  border: 1px solid silver;\n" +
        "  word-wrap: break-word;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>This is a long paragraph that will overflow the container and should show an ellipsis.</p>\n" +
        "<h1>Thisisaverylongwordthatwillnotfitinsidethebox</h1>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasEllipsis", label: "Set text-overflow to <strong>ellipsis</strong>", pattern: "p\\s*\\{[^}]*text-overflow\\s*:\\s*ellipsis", flags: "i", linePattern: "text-overflow\\s*:\\s*ellipsis", lineFlags: "i" },
        { type: "regex", id: "hasNowrap", label: "Set white-space to <strong>nowrap</strong>", pattern: "p\\s*\\{[^}]*white-space\\s*:\\s*nowrap", flags: "i", linePattern: "white-space\\s*:\\s*nowrap", lineFlags: "i" },
        { type: "regex", id: "hasOverflow", label: "Set overflow to <strong>hidden</strong>", pattern: "p\\s*\\{[^}]*overflow\\s*:\\s*hidden", flags: "i", linePattern: "overflow\\s*:\\s*hidden", lineFlags: "i" },
        { type: "regex", id: "hasWordWrap", label: "Set word-wrap to <strong>break-word</strong>", pattern: "h1\\s*\\{[^}]*word-wrap\\s*:\\s*break-word", flags: "i", linePattern: "word-wrap\\s*:\\s*break-word", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "text-overflow\\s*:\\s*ellipsis[^}]*(?!overflow\\s*:\\s*hidden)", flags: "i", msg: "<code class='w3-codespan'>text-overflow: ellipsis</code> requires both <code class='w3-codespan'>overflow: hidden</code> and <code class='w3-codespan'>white-space: nowrap</code> to work." }
      ]
    }
  ]
};
