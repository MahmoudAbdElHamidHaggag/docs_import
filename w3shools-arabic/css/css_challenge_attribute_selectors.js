window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "attr_selectors",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Style all links with a <code class='w3-codespan'>target</code> attribute: use <code class='w3-codespan'>a[target]</code> and set color to <strong>red</strong></li>" +
        "<li style='margin-top:8px'>Style links where target equals <code class='w3-codespan'>_blank</code>: use <code class='w3-codespan'>a[target=\"_blank\"]</code> and set background-color to <strong>yellow</strong></li>" +
        "<li style='margin-top:8px'>Style inputs of type text: use <code class='w3-codespan'>input[type=\"text\"]</code> and set border to <strong>2px solid blue</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "/* links with any target attribute */\n" +
        "\n" +
        "/* links where target is _blank */\n" +
        "\n" +
        "/* text inputs only */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<a href=\"#\">Normal link</a><br>\n" +
        "<a href=\"#\" target=\"_self\">Self target link</a><br>\n" +
        "<a href=\"#\" target=\"_blank\">Blank target link</a>\n" +
        "\n" +
        "<p>Name: <input type=\"text\"></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "a[target] {\n" +
        "  color: red;\n" +
        "}\n" +
        "\n" +
        "a[target=\"_blank\"] {\n" +
        "  background-color: yellow;\n" +
        "}\n" +
        "\n" +
        "input[type=\"text\"] {\n" +
        "  border: 2px solid blue;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<a href=\"#\">Normal link</a><br>\n" +
        "<a href=\"#\" target=\"_self\">Self target link</a><br>\n" +
        "<a href=\"#\" target=\"_blank\">Blank target link</a>\n" +
        "\n" +
        "<p>Name: <input type=\"text\"></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasAttr", label: "Style <code class=\"w3-codespan\">a[target]</code> with color <strong>red</strong>", pattern: "a\\[target\\]\\s*\\{[^}]*color\\s*:\\s*red", flags: "i", linePattern: "a\\[target\\]|color\\s*:\\s*red", lineFlags: "i" },
        { type: "regex", id: "hasAttrVal", label: "Style <code class=\"w3-codespan\">a[target=\"_blank\"]</code> with background <strong>yellow</strong>", pattern: "a\\[target\\s*=\\s*[\"']_blank[\"']\\]\\s*\\{[^}]*background-color\\s*:\\s*yellow", flags: "i", linePattern: "a\\[target.*_blank|background-color\\s*:\\s*yellow", lineFlags: "i" },
        { type: "regex", id: "hasInputType", label: "Style <code class=\"w3-codespan\">input[type=\"text\"]</code> with border <strong>2px solid blue</strong>", pattern: "input\\[type\\s*=\\s*[\"']text[\"']\\]\\s*\\{[^}]*border\\s*:\\s*2px\\s+solid\\s+blue", flags: "i", linePattern: "input\\[type.*text|border\\s*:\\s*2px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "a\\.target", flags: "i", msg: "Use square brackets for attribute selectors: <code class='w3-codespan'>a[target]</code>, not a dot (that's for classes)." }
      ]
    }
  ]
};
