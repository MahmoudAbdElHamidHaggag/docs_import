window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "background_color_image",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>body</code> selector, set <code class='w3-codespan'>background-color</code> to <strong>lightblue</strong></li>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>body</code> selector, set <code class='w3-codespan'>background-image</code> to <strong>url('img_tree.png')</strong></li>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>body</code> selector, set <code class='w3-codespan'>background-repeat</code> to <strong>no-repeat</strong></li>" +
        "<li style='margin-top:8px'>In the <code class='w3-codespan'>body</code> selector, set <code class='w3-codespan'>background-position</code> to <strong>right top</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {\n" +
        "  /* background-color */\n" +
        "  /* background-image */\n" +
        "  /* background-repeat */\n" +
        "  /* background-position */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>CSS Background</h1>\n" +
        "<p>A background color and a background image can be set together. The color shows where the image does not cover.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {\n" +
        "  background-color: lightblue;\n" +
        "  background-image: url('img_tree.png');\n" +
        "  background-repeat: no-repeat;\n" +
        "  background-position: right top;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>CSS Background</h1>\n" +
        "<p>A background color and a background image can be set together. The color shows where the image does not cover.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBgColor", label: "Set background-color to <strong>lightblue</strong>", pattern: "body\\s*\\{[^}]*background-color\\s*:\\s*lightblue", flags: "i", linePattern: "background-color\\s*:\\s*lightblue", lineFlags: "i" },
        { type: "regex", id: "hasBgImage", label: "Set background-image to <strong>url('img_tree.png')</strong>", pattern: "body\\s*\\{[^}]*background-image\\s*:\\s*url\\s*\\(['\"]?img_tree\\.png['\"]?\\)", flags: "i", linePattern: "background-image\\s*:\\s*url", lineFlags: "i" },
        { type: "regex", id: "hasNoRepeat", label: "Set background-repeat to <strong>no-repeat</strong>", pattern: "body\\s*\\{[^}]*background-repeat\\s*:\\s*no-repeat", flags: "i", linePattern: "background-repeat\\s*:\\s*no-repeat", lineFlags: "i" },
        { type: "regex", id: "hasPosition", label: "Set background-position to <strong>right top</strong>", pattern: "body\\s*\\{[^}]*background-position\\s*:\\s*right\\s+top", flags: "i", linePattern: "background-position\\s*:\\s*right\\s+top", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "background\\s*:\\s*url", flags: "i", msg: "Use the individual property <code class='w3-codespan'>background-image</code> for this challenge, not the shorthand <code class='w3-codespan'>background</code>." },
        { pattern: "background-image\\s*:\\s*img_tree", flags: "i", msg: "Wrap the image path in <code class='w3-codespan'>url()</code>: <code class='w3-codespan'>background-image: url('img_tree.png');</code>" }
      ]
    }
  ]
};
