window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "elements_nesting",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Close the <code class='w3-codespan'>&lt;h1&gt;</code> element with the correct end tag</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;p&gt;</code> element with the text <strong>My first paragraph.</strong></li>" +
        "<li style='margin-top:8px'>Inside the paragraph, add a <code class='w3-codespan'>&lt;br&gt;</code> after the word <strong>first</strong></li>" +
        "<li style='margin-top:8px'>Close the <code class='w3-codespan'>&lt;body&gt;</code> element with the correct end tag</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My First Heading\n" +
        "\n" +
        "<!-- Add a paragraph here -->\n" +
        "\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My First Heading</h1>\n" +
        "\n" +
        "<p>My first<br> paragraph.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasH1Close", label: "Close the <code class=\"w3-codespan\">&lt;h1&gt;</code> element with <code class=\"w3-codespan\">&lt;/h1&gt;</code>", pattern: "<h1>\\s*My First Heading\\s*</h1>", flags: "i", linePattern: "</h1>", lineFlags: "i" },
        { type: "regex", id: "hasP", label: "Add a <code class=\"w3-codespan\">&lt;p&gt;</code> element with the text <strong>My first paragraph.</strong>", pattern: "<p>[\\s\\S]*My first[\\s\\S]*paragraph\\.[\\s\\S]*</p>", flags: "i", linePattern: "<p>", lineFlags: "i" },
        { type: "regex", id: "hasBr", label: "Add a <code class=\"w3-codespan\">&lt;br&gt;</code> after the word <strong>first</strong>", pattern: "first\\s*<br\\s*/?>", flags: "i", linePattern: "<br", lineFlags: "i" },
        { type: "regex", id: "hasBodyClose", label: "Close the <code class=\"w3-codespan\">&lt;body&gt;</code> element with <code class=\"w3-codespan\">&lt;/body&gt;</code>", pattern: "<body>[\\s\\S]*</body>", flags: "i", linePattern: "</body>", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<h1>My First Heading[^<]*<p>", flags: "i", msg: "Don't forget to close the <code class='w3-codespan'>&lt;h1&gt;</code> element with <code class='w3-codespan'>&lt;/h1&gt;</code> - never skip the end tag!" },
        { pattern: "</html>[\\s\\S]*</body>", flags: "i", msg: "The <code class='w3-codespan'>&lt;/body&gt;</code> end tag should come <strong>before</strong> <code class='w3-codespan'>&lt;/html&gt;</code>." }
      ]
    }
  ]
};
