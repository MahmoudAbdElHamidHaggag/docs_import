window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "entities_reserved",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Insert a copyright symbol (<code class='w3-codespan'>&amp;copy;</code>) at the beginning of the paragraph</li>" +
        "<li style='margin-top:8px'>Add one non-breaking space (<code class='w3-codespan'>&amp;nbsp;</code>) between <strong>2026</strong> and <strong>W3Schools</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>HTML Entities</h1>\n" +
        "\n" +
        "<p>2026 W3Schools</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>HTML Entities</h1>\n" +
        "\n" +
        "<p>&copy;2026&nbsp;W3Schools</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        {
          type: "regex",
          id: "hasCopy",
          label: "Display the copyright symbol using <code class=\"w3-codespan\">&amp;copy;</code>",
          pattern: "&copy;",
          flags: "",
          linePattern: "&copy;",
          lineFlags: ""
        },
        {
          type: "regex",
          id: "hasNbsp",
          label: "Add one non-breaking space between <strong>2026</strong> and <strong>W3Schools</strong>",
          pattern: "2026&nbsp;W3Schools",
          flags: "",
          linePattern: "&nbsp;",
          lineFlags: ""
        }
      ],
      commonMistakes: [
        {
          pattern: "&amp;copy;",
          flags: "",
          msg: "Use <code class='w3-codespan'>&amp;copy;</code> directly in your HTML — don't double-escape it."
        }
      ]
    }
  ]
};
