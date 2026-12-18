window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "tooltip_positioned",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Position <code class='w3-codespan'>.tooltip</code> as <strong>relative</strong> and make it <strong>inline-block</strong></li>" +
        "<li style='margin-top:8px'>Position <code class='w3-codespan'>.tooltiptext</code> as <strong>absolute</strong> and hide it with <strong>visibility: hidden</strong></li>" +
        "<li style='margin-top:8px'>On hover (<code class='w3-codespan'>.tooltip:hover .tooltiptext</code>), set <strong>visibility: visible</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".tooltip {\n" +
        "  /* position and display */\n" +
        "}\n" +
        "\n" +
        ".tooltiptext {\n" +
        "  background-color: black;\n" +
        "  color: white;\n" +
        "  padding: 5px;\n" +
        "  border-radius: 4px;\n" +
        "  /* position and hide */\n" +
        "}\n" +
        "\n" +
        "/* show on hover */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>Hover over the word <span class=\"tooltip\">here<span class=\"tooltiptext\">I am a tooltip!</span></span> to see the tooltip.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".tooltip {\n" +
        "  position: relative;\n" +
        "  display: inline-block;\n" +
        "}\n" +
        "\n" +
        ".tooltiptext {\n" +
        "  background-color: black;\n" +
        "  color: white;\n" +
        "  padding: 5px;\n" +
        "  border-radius: 4px;\n" +
        "  position: absolute;\n" +
        "  visibility: hidden;\n" +
        "}\n" +
        "\n" +
        ".tooltip:hover .tooltiptext {\n" +
        "  visibility: visible;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>Hover over the word <span class=\"tooltip\">here<span class=\"tooltiptext\">I am a tooltip!</span></span> to see the tooltip.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasRelative", label: "Set <code class=\"w3-codespan\">.tooltip</code> position to <strong>relative</strong>", pattern: "\\.tooltip\\s*\\{[^}]*position\\s*:\\s*relative", flags: "i", linePattern: "position\\s*:\\s*relative", lineFlags: "i" },
        { type: "regex", id: "hasInlineBlock", label: "Set <code class=\"w3-codespan\">.tooltip</code> display to <strong>inline-block</strong>", pattern: "\\.tooltip\\s*\\{[^}]*display\\s*:\\s*inline-block", flags: "i", linePattern: "display\\s*:\\s*inline-block", lineFlags: "i" },
        { type: "regex", id: "hasAbsolute", label: "Set <code class=\"w3-codespan\">.tooltiptext</code> position to <strong>absolute</strong>", pattern: "\\.tooltiptext\\s*\\{[^}]*position\\s*:\\s*absolute", flags: "i", linePattern: "position\\s*:\\s*absolute", lineFlags: "i" },
        { type: "regex", id: "hasHidden", label: "Hide <code class=\"w3-codespan\">.tooltiptext</code> with <strong>visibility: hidden</strong>", pattern: "\\.tooltiptext\\s*\\{[^}]*visibility\\s*:\\s*hidden", flags: "i", linePattern: "visibility\\s*:\\s*hidden", lineFlags: "i" },
        { type: "regex", id: "hasHover", label: "Show on hover with <strong>visibility: visible</strong>", pattern: "\\.tooltip:hover\\s+\\.tooltiptext\\s*\\{[^}]*visibility\\s*:\\s*visible", flags: "i", linePattern: "\\.tooltip:hover|visibility\\s*:\\s*visible", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "display\\s*:\\s*none", flags: "i", msg: "Tooltips use <code class='w3-codespan'>visibility: hidden/visible</code> instead of <code class='w3-codespan'>display: none/block</code> so the tooltip keeps its dimensions for positioning." }
      ]
    }
  ]
};
