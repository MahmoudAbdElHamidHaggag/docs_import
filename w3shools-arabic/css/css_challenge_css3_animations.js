window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "animations_keyframes",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a <code class='w3-codespan'>@keyframes</code> rule named <strong>slide</strong></li>" +
        "<li style='margin-top:8px'>At <strong>0%</strong>, set background-color to <strong>red</strong> and left to <strong>0px</strong></li>" +
        "<li style='margin-top:8px'>At <strong>100%</strong>, set background-color to <strong>blue</strong> and left to <strong>200px</strong></li>" +
        "<li style='margin-top:8px'>Apply the animation to the <code class='w3-codespan'>div</code> using the shorthand: <strong>slide 2s infinite</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "div {\n" +
        "  width: 100px;\n" +
        "  height: 100px;\n" +
        "  color: white;\n" +
        "  text-align: center;\n" +
        "  line-height: 100px;\n" +
        "  position: relative;\n" +
        "  /* animation shorthand */\n" +
        "}\n" +
        "\n" +
        "/* @keyframes slide { ... } */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>Slide!</div>\n" +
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
        "  color: white;\n" +
        "  text-align: center;\n" +
        "  line-height: 100px;\n" +
        "  position: relative;\n" +
        "  animation: slide 2s infinite;\n" +
        "}\n" +
        "\n" +
        "@keyframes slide {\n" +
        "  0% { background-color: red; left: 0px; }\n" +
        "  100% { background-color: blue; left: 200px; }\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div>Slide!</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasKeyframes", label: "Create <code class=\"w3-codespan\">@keyframes slide</code>", pattern: "^(?:[^/]|\\/(?!\\*)|\\/\\*[\\s\\S]*?\\*\\/)*?@keyframes\\s+slide\\s*\\{", flags: "i", linePattern: "^\\s*@keyframes\\s+slide", lineFlags: "i" },
        { type: "regex", id: "hasStart", label: "At <strong>0%</strong>, set background-color to <strong>red</strong>", pattern: "0%\\s*\\{[^}]*background-color\\s*:\\s*red", flags: "i", linePattern: "0%.*red|background-color\\s*:\\s*red", lineFlags: "i" },
        { type: "regex", id: "hasEnd", label: "At <strong>100%</strong>, set background-color to <strong>blue</strong> and left to <strong>200px</strong>", pattern: "100%\\s*\\{[^}]*background-color\\s*:\\s*blue", flags: "i", linePattern: "100%.*blue|background-color\\s*:\\s*blue", lineFlags: "i" },
        { type: "regex", id: "hasAnimation", label: "Apply <strong>animation: slide 2s infinite</strong> to the div", pattern: "div\\s*\\{[^}]*animation\\s*:[^}]*slide\\s+2s\\s+infinite", flags: "i", linePattern: "animation\\s*:.*slide", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "animation-name\\s*:\\s*slide[^}]*animation-duration\\s*:\\s*2s", flags: "i", msg: "You can use the shorthand <code class='w3-codespan'>animation: slide 2s infinite</code> instead of separate properties." },
        { pattern: "@keyframes\\s+slide\\s*\\{[^}]*from", flags: "i", msg: "Use percentage values (<code class='w3-codespan'>0%</code> and <code class='w3-codespan'>100%</code>) instead of <code class='w3-codespan'>from</code>/<code class='w3-codespan'>to</code> for this challenge." }
      ]
    }
  ]
};
