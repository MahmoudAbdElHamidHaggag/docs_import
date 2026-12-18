window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "fonts_fontface_usage",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>@font-face</code> rule, set font-family to <strong>myFirstFont</strong></li>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>@font-face</code> rule, set src to <strong>url(sansation_light.woff)</strong></li>" +
        "<li style='margin-top:8px'>Apply the custom font to the <code class='w3-codespan'>h1</code> using <strong>font-family: myFirstFont</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "@font-face {\n" +
        "  /* font-family and src */\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  /* use the custom font */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Custom Web Font</h1>\n" +
        "<p>This paragraph uses the default font.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "@font-face {\n" +
        "  font-family: myFirstFont;\n" +
        "  src: url(sansation_light.woff);\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  font-family: myFirstFont;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Custom Web Font</h1>\n" +
        "<p>This paragraph uses the default font.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasFontFamily", label: "Set @font-face font-family to <strong>myFirstFont</strong>", pattern: "@font-face\\s*\\{[^}]*font-family\\s*:\\s*myFirstFont", flags: "i", linePattern: "font-family\\s*:\\s*myFirstFont", lineFlags: "i" },
        { type: "regex", id: "hasSrc", label: "Set @font-face src to <strong>url(sansation_light.woff)</strong>", pattern: "@font-face\\s*\\{[^}]*src\\s*:\\s*url\\s*\\(\\s*sansation_light\\.woff\\s*\\)", flags: "i", linePattern: "src\\s*:\\s*url", lineFlags: "i" },
        { type: "regex", id: "hasH1Font", label: "Apply <strong>myFirstFont</strong> to the <code class=\"w3-codespan\">h1</code>", pattern: "h1\\s*\\{[^}]*font-family\\s*:\\s*myFirstFont", flags: "i", linePattern: "font-family\\s*:\\s*myFirstFont", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "h1\\s*\\{[^}]*font-family\\s*:\\s*sansation", flags: "i", msg: "Use the name you defined in <code class='w3-codespan'>@font-face</code> (<strong>myFirstFont</strong>), not the file name." }
      ]
    }
  ]
};
