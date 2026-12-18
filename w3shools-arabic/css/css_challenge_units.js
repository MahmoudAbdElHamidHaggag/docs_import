window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "units_rem_vw_vh",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>html</code> font-size to <strong>16px</strong> (base for rem units)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>h1</code> font-size to <strong>2rem</strong> (relative to root)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.hero</code> height to <strong>50vh</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "html {\n" +
        "  /* font-size: base size */\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  /* font-size in rem */\n" +
        "}\n" +
        "\n" +
        ".hero {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  display: flex;\n" +
        "  align-items: center;\n" +
        "  justify-content: center;\n" +
        "  /* height in vh */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"hero\">\n" +
        "  <h1>Hero Section</h1>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "html {\n" +
        "  font-size: 16px;\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  font-size: 2rem;\n" +
        "}\n" +
        "\n" +
        ".hero {\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  display: flex;\n" +
        "  align-items: center;\n" +
        "  justify-content: center;\n" +
        "  height: 50vh;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"hero\">\n" +
        "  <h1>Hero Section</h1>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBase", label: "Set <code class=\"w3-codespan\">html</code> font-size to <strong>16px</strong>", pattern: "html\\s*\\{[^}]*font-size\\s*:\\s*16px", flags: "i", linePattern: "font-size\\s*:\\s*16px", lineFlags: "i" },
        { type: "regex", id: "hasRem", label: "Set <code class=\"w3-codespan\">h1</code> font-size to <strong>2rem</strong>", pattern: "h1\\s*\\{[^}]*font-size\\s*:\\s*2rem", flags: "i", linePattern: "font-size\\s*:\\s*2rem", lineFlags: "i" },
        { type: "regex", id: "hasVh", label: "Set <code class=\"w3-codespan\">.hero</code> height to <strong>50vh</strong>", pattern: "\\.hero\\s*\\{[^}]*height\\s*:\\s*50vh", flags: "i", linePattern: "height\\s*:\\s*50vh", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "font-size\\s*:\\s*2em", flags: "i", msg: "Use <code class='w3-codespan'>rem</code> (root em) instead of <code class='w3-codespan'>em</code>. <code class='w3-codespan'>rem</code> is relative to the root html element, while <code class='w3-codespan'>em</code> is relative to the parent." }
      ]
    }
  ]
};
