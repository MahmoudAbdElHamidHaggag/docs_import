window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "styles_inline",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the background color of the <code class='w3-codespan'>&lt;body&gt;</code> to <strong>powderblue</strong></li>" +
        "<li style='margin-top:8px'>Set the text color of the <code class='w3-codespan'>&lt;h1&gt;</code> to <strong>blue</strong></li>" +
        "<li style='margin-top:8px'>Set the font-family of the <code class='w3-codespan'>&lt;h1&gt;</code> to <strong>verdana</strong></li>" +
        "<li style='margin-top:8px'>Set the text-align of the <code class='w3-codespan'>&lt;p&gt;</code> to <strong>center</strong></li>" +
        "<li style='margin-top:8px'>Set the font-size of the <code class='w3-codespan'>&lt;p&gt;</code> to <strong>20px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Welcome to My Page</h1>\n" +
        "<p>This is a styled paragraph.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body style=\"background-color:powderblue;\">\n" +
        "\n" +
        "<h1 style=\"color:blue;font-family:verdana;\">Welcome to My Page</h1>\n" +
        "<p style=\"text-align:center;font-size:20px;\">This is a styled paragraph.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasBgColor", label: "Set the background color of <code class=\"w3-codespan\">&lt;body&gt;</code> to <strong>powderblue</strong>", pattern: "<body\\s[^>]*style\\s*=\\s*[\"'][^\"']*background-color\\s*:\\s*powderblue", flags: "i", linePattern: "background-color\\s*:\\s*powderblue", lineFlags: "i" },
        { type: "regex", id: "hasColor", label: "Set the text color of <code class=\"w3-codespan\">&lt;h1&gt;</code> to <strong>blue</strong>", pattern: "<h1\\s[^>]*style\\s*=\\s*[\"'][^\"']*color\\s*:\\s*blue", flags: "i", linePattern: "color\\s*:\\s*blue", lineFlags: "i" },
        { type: "regex", id: "hasFont", label: "Set the font-family of <code class=\"w3-codespan\">&lt;h1&gt;</code> to <strong>verdana</strong>", pattern: "<h1\\s[^>]*style\\s*=\\s*[\"'][^\"']*font-family\\s*:\\s*verdana", flags: "i", linePattern: "font-family\\s*:\\s*verdana", lineFlags: "i" },
        { type: "regex", id: "hasAlign", label: "Set the text-align of <code class=\"w3-codespan\">&lt;p&gt;</code> to <strong>center</strong>", pattern: "<p\\s[^>]*style\\s*=\\s*[\"'][^\"']*text-align\\s*:\\s*center", flags: "i", linePattern: "text-align\\s*:\\s*center", lineFlags: "i" },
        { type: "regex", id: "hasFontSize", label: "Set the font-size of <code class=\"w3-codespan\">&lt;p&gt;</code> to <strong>20px</strong>", pattern: "<p\\s[^>]*style\\s*=\\s*[\"'][^\"']*font-size\\s*:\\s*20px", flags: "i", linePattern: "font-size\\s*:\\s*20px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "color\\s*=\\s*[\"']?blue", flags: "i", msg: "Use the <code class='w3-codespan'>style</code> attribute with CSS syntax: <code class='w3-codespan'>style=\"color:blue;\"</code>." },
        { pattern: "background-color\\s*=\\s*[\"']?powder", flags: "i", msg: "Use the <code class='w3-codespan'>style</code> attribute: <code class='w3-codespan'>style=\"background-color:powderblue;\"</code>." },
        { pattern: "font-size\\s*=\\s*[\"']?20", flags: "i", msg: "CSS properties go inside the <code class='w3-codespan'>style</code> attribute: <code class='w3-codespan'>style=\"font-size:20px;\"</code>." }
      ]
    }
  ]
};
