window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "css_internal",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;style&gt;</code> element inside the <code class='w3-codespan'>&lt;head&gt;</code></li>" +
        "<li style='margin-top:8px'>Set the background-color of <code class='w3-codespan'>body</code> to <strong>powderblue</strong></li>" +
        "<li style='margin-top:8px'>Set the color of <code class='w3-codespan'>h1</code> to <strong>blue</strong></li>" +
        "<li style='margin-top:8px'>Set the color of <code class='w3-codespan'>p</code> to <strong>red</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<!-- Add a style element here -->\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>This is a heading</h1>\n" +
        "<p>This is a paragraph.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {background-color: powderblue;}\n" +
        "h1 {color: blue;}\n" +
        "p {color: red;}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>This is a heading</h1>\n" +
        "<p>This is a paragraph.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyle", label: "Add a <code class=\"w3-codespan\">&lt;style&gt;</code> element inside <code class=\"w3-codespan\">&lt;head&gt;</code>", pattern: "<head>[\\s\\S]*<style>[\\s\\S]*</style>[\\s\\S]*</head>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBgColor", label: "Set the body background-color to <strong>powderblue</strong>", pattern: "body\\s*\\{[^}]*background-color\\s*:\\s*powderblue", flags: "i", linePattern: "background-color\\s*:\\s*powderblue", lineFlags: "i" },
        { type: "regex", id: "hasH1Color", label: "Set the color of <code class=\"w3-codespan\">h1</code> to <strong>blue</strong>", pattern: "h1\\s*\\{[^}]*color\\s*:\\s*blue", flags: "i", linePattern: "color\\s*:\\s*blue", lineFlags: "i" },
        { type: "regex", id: "hasPColor", label: "Set the color of <code class=\"w3-codespan\">p</code> to <strong>red</strong>", pattern: "p\\s*\\{[^}]*color\\s*:\\s*red", flags: "i", linePattern: "color\\s*:\\s*red", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<style>[\\s\\S]*</style>[\\s\\S]*<head>", flags: "i", msg: "The <code class='w3-codespan'>&lt;style&gt;</code> element should be placed <strong>inside</strong> the <code class='w3-codespan'>&lt;head&gt;</code> section." },
        { pattern: "<p\\s[^>]*style\\s*=", flags: "i", msg: "Use an <strong>internal</strong> style sheet (<code class='w3-codespan'>&lt;style&gt;</code> in <code class='w3-codespan'>&lt;head&gt;</code>), not inline styles." }
      ]
    }
  ]
};
