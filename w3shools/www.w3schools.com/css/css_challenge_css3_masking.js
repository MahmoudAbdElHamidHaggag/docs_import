window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "mask_gradient",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>On the <code class='w3-codespan'>.masked</code> image, set <code class='w3-codespan'>-webkit-mask-image</code> to <strong>linear-gradient(black, transparent)</strong></li>" +
        "<li style='margin-top:8px'>Also set the standard <code class='w3-codespan'>mask-image</code> to the same gradient value</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".masked {\n" +
        "  /* -webkit-mask-image and mask-image */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>CSS Masking</h2>\n" +
        "<p>The image fades from visible to transparent:</p>\n" +
        "<img class=\"masked\" src=\"img_5terre.jpg\" width=\"300\" height=\"200\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".masked {\n" +
        "  -webkit-mask-image: linear-gradient(black, transparent);\n" +
        "  mask-image: linear-gradient(black, transparent);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>CSS Masking</h2>\n" +
        "<p>The image fades from visible to transparent:</p>\n" +
        "<img class=\"masked\" src=\"img_5terre.jpg\" width=\"300\" height=\"200\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasWebkitMask", label: "Set <code class=\"w3-codespan\">-webkit-mask-image</code> to a linear-gradient", pattern: "\\.masked\\s*\\{[^}]*-webkit-mask-image\\s*:\\s*linear-gradient\\s*\\(\\s*black\\s*,\\s*transparent\\s*\\)", flags: "i", linePattern: "-webkit-mask-image\\s*:\\s*linear-gradient", lineFlags: "i" },
        { type: "regex", id: "hasMask", label: "Set <code class=\"w3-codespan\">mask-image</code> to the same gradient", pattern: "\\.masked\\s*\\{[^}]*[^-]mask-image\\s*:\\s*linear-gradient\\s*\\(\\s*black\\s*,\\s*transparent\\s*\\)", flags: "i", linePattern: "^\\s*mask-image\\s*:\\s*linear-gradient", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.masked\\s*\\{[^}]*mask-image[^}]*(?!-webkit-mask-image)", flags: "i", msg: "Always include the <code class='w3-codespan'>-webkit-mask-image</code> prefix alongside <code class='w3-codespan'>mask-image</code> for browser compatibility." }
      ]
    }
  ]
};
