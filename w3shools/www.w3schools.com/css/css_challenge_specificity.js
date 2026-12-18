window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "specificity_override",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use the higher-specificity selector <code class='w3-codespan'>p.text</code> to set color to <strong>blue</strong></li>" +
        "<li style='margin-top:8px'>Use the even higher-specificity selector <code class='w3-codespan'>#main</code> to set color to <strong>red</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".text {\n" +
        "  color: green;\n" +
        "}\n" +
        "\n" +
        "/* Use p.text selector to override to blue */\n" +
        "\n" +
        "/* Use #main selector to override to red */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p id=\"main\" class=\"text\">What color am I?</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".text {\n" +
        "  color: green;\n" +
        "}\n" +
        "\n" +
        "p.text {\n" +
        "  color: blue;\n" +
        "}\n" +
        "\n" +
        "#main {\n" +
        "  color: red;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p id=\"main\" class=\"text\">What color am I?</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasPText", label: "Use <code class=\"w3-codespan\">p.text</code> to set color to <strong>blue</strong>", pattern: "p\\.text\\s*\\{[^}]*color\\s*:\\s*blue", flags: "i", linePattern: "color\\s*:\\s*blue", lineFlags: "i" },
        { type: "regex", id: "hasId", label: "Use <code class=\"w3-codespan\">#main</code> to set color to <strong>red</strong>", pattern: "#main\\s*\\{[^}]*color\\s*:\\s*red", flags: "i", linePattern: "color\\s*:\\s*red", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.text\\s*\\{[^}]*color\\s*:\\s*blue", flags: "i", msg: "Use <code class='w3-codespan'>p.text</code> (element + class) for higher specificity than just <code class='w3-codespan'>.text</code>." }
      ]
    }
  ]
};
