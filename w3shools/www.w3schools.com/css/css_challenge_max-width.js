window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "max_width",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>max-width</code> (instead of <code class='w3-codespan'>width</code>) to set the maximum width of the <code class='w3-codespan'>div</code> to <strong>500px</strong></li>" +
        "<li style='margin-top:8px'>Center the <code class='w3-codespan'>div</code> horizontally with <code class='w3-codespan'>margin: auto</code></li>" +
        "</ol>" +
        "<p><b>Note:</b> Using <code class='w3-codespan'>max-width</code> instead of <code class='w3-codespan'>width</code> allows the element to shrink on smaller screens.</p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  border: 3px solid #73AD21;\n" +
        "  /* Set max-width and margin here */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>This div has a max-width of 500px and is centered.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  max-width: 500px;\n" +
        "  margin: auto;\n" +
        "  border: 3px solid #73AD21;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>This div has a max-width of 500px and is centered.</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMaxWidth", label: "Set <code class=\"w3-codespan\">max-width</code> to <strong>500px</strong>", pattern: "div\\s*\\{[^}]*max-width\\s*:\\s*500px", flags: "i", linePattern: "max-width\\s*:\\s*500px", lineFlags: "i" },
        { type: "regex", id: "hasMarginAuto", label: "Center with <code class=\"w3-codespan\">margin: auto</code>", pattern: "div\\s*\\{[^}]*margin\\s*:\\s*auto", flags: "i", linePattern: "margin\\s*:\\s*auto", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "div\\s*\\{[^}]*(?:^|[^-])width\\s*:\\s*500px", flags: "im", msg: "Use <code class='w3-codespan'>max-width</code> instead of <code class='w3-codespan'>width</code>. The <code class='w3-codespan'>max-width</code> property allows the element to shrink on smaller screens." }
      ]
    }
  ]
};
