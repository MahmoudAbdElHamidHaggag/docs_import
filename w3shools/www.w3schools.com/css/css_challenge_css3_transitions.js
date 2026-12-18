window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "transitions_hover",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>transition</code> shorthand to the <code class='w3-codespan'>div</code>: <strong>width 0.5s, background-color 1s</strong></li>" +
        "<li style='margin-top:8px'>On hover (<code class='w3-codespan'>div:hover</code>), change the width to <strong>300px</strong></li>" +
        "<li style='margin-top:8px'>On hover, also change background-color to <strong>dodgerblue</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  width: 100px;\n" +
        "  height: 100px;\n" +
        "  background-color: red;\n" +
        "  color: white;\n" +
        "  text-align: center;\n" +
        "  line-height: 100px;\n" +
        "  /* transition shorthand */\n" +
        "}\n" +
        "\n" +
        "div:hover {\n" +
        "  /* width and background-color */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>Hover over the box to see the transition:</p>\n" +
        "<div>Hover me</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  width: 100px;\n" +
        "  height: 100px;\n" +
        "  background-color: red;\n" +
        "  color: white;\n" +
        "  text-align: center;\n" +
        "  line-height: 100px;\n" +
        "  transition: width 0.5s, background-color 1s;\n" +
        "}\n" +
        "\n" +
        "div:hover {\n" +
        "  width: 300px;\n" +
        "  background-color: dodgerblue;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>Hover over the box to see the transition:</p>\n" +
        "<div>Hover me</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasTransition", label: "Add transition shorthand for <strong>width</strong> and <strong>background-color</strong>", pattern: "div\\s*\\{[^}]*transition\\s*:[^}]*width\\s+0\\.5s", flags: "i", linePattern: "transition\\s*:.*width", lineFlags: "i" },
        { type: "regex", id: "hasTransBg", label: "Include <strong>background-color 1s</strong> in the transition", pattern: "div\\s*\\{[^}]*transition\\s*:[^}]*background-color\\s+1s", flags: "i", linePattern: "background-color\\s+1s", lineFlags: "i" },
        { type: "regex", id: "hasHoverWidth", label: "On hover, set width to <strong>300px</strong>", pattern: "div:hover\\s*\\{[^}]*width\\s*:\\s*300px", flags: "i", linePattern: "width\\s*:\\s*300px", lineFlags: "i" },
        { type: "regex", id: "hasHoverBg", label: "On hover, set background-color to <strong>dodgerblue</strong>", pattern: "div:hover\\s*\\{[^}]*background-color\\s*:\\s*dodgerblue", flags: "i", linePattern: "background-color\\s*:\\s*dodgerblue", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "div:hover\\s*\\{[^}]*transition", flags: "i", msg: "Place the <code class='w3-codespan'>transition</code> on the base <code class='w3-codespan'>div</code> rule, not on <code class='w3-codespan'>div:hover</code>. The transition needs to be defined before the change happens." }
      ]
    }
  ]
};
