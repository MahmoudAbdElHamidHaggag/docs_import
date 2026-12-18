window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "images_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>&lt;img&gt;</code> element after the heading</li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>src</code> to <strong>pic_trulli.jpg</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>alt</code> to <strong>Italian Trulli</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>width</code> to <strong>500</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>height</code> to <strong>333</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Italian Trulli</h1>\n" +
        "\n" +
        "<!-- Add an image here -->\n" +
        "\n" +
        "<p>Trulli are traditional stone huts found in southern Italy.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Italian Trulli</h1>\n" +
        "\n" +
        "<img src=\"pic_trulli.jpg\" alt=\"Italian Trulli\" width=\"500\" height=\"333\">\n" +
        "\n" +
        "<p>Trulli are traditional stone huts found in southern Italy.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasImg", label: "Add an <code class=\"w3-codespan\">&lt;img&gt;</code> element", pattern: "<img\\s", flags: "i", linePattern: "<img\\s", lineFlags: "i" },
        { type: "regex", id: "hasSrc", label: "Set <code class=\"w3-codespan\">src</code> to <strong>pic_trulli.jpg</strong>", pattern: "<img\\s[^>]*src\\s*=\\s*[\"']pic_trulli\\.jpg[\"']", flags: "i", linePattern: "<img\\s[^>]*src\\s*=", lineFlags: "i" },
        { type: "regex", id: "hasAlt", label: "Set <code class=\"w3-codespan\">alt</code> to <strong>Italian Trulli</strong>", pattern: "<img\\s[^>]*alt\\s*=\\s*[\"']Italian Trulli[\"']", flags: "i", linePattern: "<img\\s[^>]*alt\\s*=", lineFlags: "i" },
        { type: "regex", id: "hasWidth", label: "Set <code class=\"w3-codespan\">width</code> to <strong>500</strong>", pattern: "<img\\s[^>]*width\\s*=\\s*[\"']500[\"']", flags: "i", linePattern: "<img\\s[^>]*width\\s*=", lineFlags: "i" },
        { type: "regex", id: "hasHeight", label: "Set <code class=\"w3-codespan\">height</code> to <strong>333</strong>", pattern: "<img\\s[^>]*height\\s*=\\s*[\"']333[\"']", flags: "i", linePattern: "<img\\s[^>]*height\\s*=", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<img\\s[^>]*>[\\s\\S]*</img>", flags: "i", msg: "The <code class='w3-codespan'>&lt;img&gt;</code> tag is an empty element - it does not have a closing tag." },
        { pattern: "<img\\s(?![^>]*alt\\s*=)[^>]*>", flags: "i", msg: "Always include the <code class='w3-codespan'>alt</code> attribute - it is required for accessibility." }
      ]
    }
  ]
};
