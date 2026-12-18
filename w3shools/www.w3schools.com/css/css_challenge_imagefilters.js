window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "imagefilters_combined",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.grayscale</code> filter to <strong>grayscale(100%)</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.blur</code> filter to <strong>blur(3px)</strong></li>" +
        "<li style='margin-top:8px'>On hover, remove the filter: set <code class='w3-codespan'>img:hover</code> filter to <strong>none</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  width: 200px;\n" +
        "  cursor: pointer;\n" +
        "  transition: filter 0.3s;\n" +
        "}\n" +
        "\n" +
        ".grayscale {\n" +
        "  /* filter: grayscale */\n" +
        "}\n" +
        "\n" +
        ".blur {\n" +
        "  /* filter: blur */\n" +
        "}\n" +
        "\n" +
        "img:hover {\n" +
        "  /* filter: remove on hover */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<img class=\"grayscale\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "<img class=\"blur\" src=\"https://www.w3schools.com/css/img_forest.jpg\" alt=\"Forest\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  width: 200px;\n" +
        "  cursor: pointer;\n" +
        "  transition: filter 0.3s;\n" +
        "}\n" +
        "\n" +
        ".grayscale {\n" +
        "  filter: grayscale(100%);\n" +
        "}\n" +
        "\n" +
        ".blur {\n" +
        "  filter: blur(3px);\n" +
        "}\n" +
        "\n" +
        "img:hover {\n" +
        "  filter: none;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<img class=\"grayscale\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "<img class=\"blur\" src=\"https://www.w3schools.com/css/img_forest.jpg\" alt=\"Forest\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasGray", label: "Set <code class=\"w3-codespan\">.grayscale</code> filter to <strong>grayscale(100%)</strong>", pattern: "\\.grayscale\\s*\\{[^}]*filter\\s*:\\s*grayscale\\(\\s*100%\\s*\\)", flags: "i", linePattern: "filter\\s*:\\s*grayscale\\(", lineFlags: "i" },
        { type: "regex", id: "hasBlur", label: "Set <code class=\"w3-codespan\">.blur</code> filter to <strong>blur(3px)</strong>", pattern: "\\.blur\\s*\\{[^}]*filter\\s*:\\s*blur\\(\\s*3px\\s*\\)", flags: "i", linePattern: "filter\\s*:\\s*blur\\(", lineFlags: "i" },
        { type: "regex", id: "hasHover", label: "Set <code class=\"w3-codespan\">img:hover</code> filter to <strong>none</strong>", pattern: "img:hover\\s*\\{[^}]*filter\\s*:\\s*none", flags: "i", linePattern: "filter\\s*:\\s*none", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "filter\\s*:\\s*blur\\(\\s*3\\s*\\)", flags: "i", msg: "Include the unit: <code class='w3-codespan'>blur(3px)</code>. The blur() function requires a pixel value." }
      ]
    }
  ]
};
