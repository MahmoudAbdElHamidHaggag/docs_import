window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "paragraphs_linebreak",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Wrap the first two lines in a <code class='w3-codespan'>&lt;p&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;br&gt;</code> after the phrase <strong>little star,</strong></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>&lt;hr&gt;</code> after the paragraph to separate the sections</li>" +
        "<li style='margin-top:8px'>Wrap the last two lines in a <code class='w3-codespan'>&lt;pre&gt;</code> element to preserve the formatting</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>A Short Poem</h1>\n" +
        "\n" +
        "Twinkle twinkle little star,\n" +
        "How I wonder what you are.\n" +
        "\n" +
        "Up above the world so high,\n" +
        "Like a diamond in the sky.\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>A Short Poem</h1>\n" +
        "\n" +
        "<p>Twinkle twinkle little star,<br>\n" +
        "How I wonder what you are.</p>\n" +
        "<hr>\n" +
        "<pre>\n" +
        "Up above the world so high,\n" +
        "Like a diamond in the sky.\n" +
        "</pre>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasP", label: "Wrap the first two lines in a <code class=\"w3-codespan\">&lt;p&gt;</code> element", pattern: "<p>[\\s\\S]*Twinkle[\\s\\S]*what you are\\.[\\s\\S]*</p>", flags: "i", linePattern: "<p>", lineFlags: "i" },
        { type: "regex", id: "hasBr", label: "Add a <code class=\"w3-codespan\">&lt;br&gt;</code> between the two lines", pattern: "star,\\s*<br\\s*/?>", flags: "i", linePattern: "<br", lineFlags: "i" },
        { type: "regex", id: "hasHr", label: "Add an <code class=\"w3-codespan\">&lt;hr&gt;</code> after the paragraph", pattern: "</p>[\\s\\S]*<hr\\s*/?>", flags: "i", linePattern: "<hr", lineFlags: "i" },
        { type: "regex", id: "hasPre", label: "Wrap the last two lines in a <code class=\"w3-codespan\">&lt;pre&gt;</code> element", pattern: "<pre>[\\s\\S]*Up above[\\s\\S]*in the sky\\.[\\s\\S]*</pre>", flags: "i", linePattern: "</?pre>", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<p>[\\s\\S]*Up above", flags: "i", msg: "Use <code class='w3-codespan'>&lt;pre&gt;</code> for the last two lines - it preserves spaces and line breaks, solving the \"poem problem\"." },
        { pattern: "star,[\\s]*How", flags: "i", msg: "Add a <code class='w3-codespan'>&lt;br&gt;</code> after <strong>star,</strong> to create a line break inside the paragraph." }
      ]
    }
  ]
};
