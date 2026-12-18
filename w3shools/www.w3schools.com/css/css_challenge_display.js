window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "display_types",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make the <code class='w3-codespan'>li</code> elements display <strong>inline</strong> (horizontal navigation)</li>" +
        "<li style='margin-top:8px'>Make the <code class='w3-codespan'>span</code> elements display as <strong>block</strong></li>" +
        "<li style='margin-top:8px'>Hide the element with class <code class='w3-codespan'>.hidden</code> using <strong>display: none</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "li {\n" +
        "  /* make horizontal */\n" +
        "}\n" +
        "\n" +
        "span {\n" +
        "  background-color: yellow;\n" +
        "  /* make block */\n" +
        "}\n" +
        "\n" +
        ".hidden {\n" +
        "  /* hide completely */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<ul>\n" +
        "  <li>Home</li>\n" +
        "  <li>About</li>\n" +
        "  <li>Contact</li>\n" +
        "</ul>\n" +
        "\n" +
        "<p>These spans are <span>now</span> <span>block</span> elements.</p>\n" +
        "\n" +
        "<p class=\"hidden\">This paragraph is hidden.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "li {\n" +
        "  display: inline;\n" +
        "}\n" +
        "\n" +
        "span {\n" +
        "  background-color: yellow;\n" +
        "  display: block;\n" +
        "}\n" +
        "\n" +
        ".hidden {\n" +
        "  display: none;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<ul>\n" +
        "  <li>Home</li>\n" +
        "  <li>About</li>\n" +
        "  <li>Contact</li>\n" +
        "</ul>\n" +
        "\n" +
        "<p>These spans are <span>now</span> <span>block</span> elements.</p>\n" +
        "\n" +
        "<p class=\"hidden\">This paragraph is hidden.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasInline", label: "Make <code class=\"w3-codespan\">li</code> display <strong>inline</strong>", pattern: "li\\s*\\{[^}]*display\\s*:\\s*inline", flags: "i", linePattern: "display\\s*:\\s*inline", lineFlags: "i" },
        { type: "regex", id: "hasBlock", label: "Make <code class=\"w3-codespan\">span</code> display as <strong>block</strong>", pattern: "span\\s*\\{[^}]*display\\s*:\\s*block", flags: "i", linePattern: "display\\s*:\\s*block", lineFlags: "i" },
        { type: "regex", id: "hasNone", label: "Hide <code class=\"w3-codespan\">.hidden</code> with <strong>display: none</strong>", pattern: "\\.hidden\\s*\\{[^}]*display\\s*:\\s*none", flags: "i", linePattern: "display\\s*:\\s*none", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "visibility\\s*:\\s*hidden", flags: "i", msg: "Use <code class='w3-codespan'>display: none</code> to remove the element completely. <code class='w3-codespan'>visibility: hidden</code> hides it but still takes up space." }
      ]
    }
  ]
};
