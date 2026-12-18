window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "div_container",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Wrap the heading and paragraph in a <code class='w3-codespan'>&lt;div&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>width</code> of the div to <strong>300px</strong></li>" +
        "<li style='margin-top:8px'>Center the div using <code class='w3-codespan'>margin:auto</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>London</h2>\n" +
        "<p>London is the capital of England.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<div style=\"width:300px;margin:auto;\">\n" +
        "<h2>London</h2>\n" +
        "<p>London is the capital of England.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasDiv", label: "Wrap the heading and paragraph in a <code class=\"w3-codespan\">&lt;div&gt;</code>", pattern: "<div[^>]*>[\\s\\S]*?<h2>[\\s\\S]*?London[\\s\\S]*?</h2>[\\s\\S]*?<p>[\\s\\S]*?</p>[\\s\\S]*?</div>", flags: "i", linePattern: "</?div|London|England", lineFlags: "i" },
        { type: "regex", id: "hasWidth", label: "Set the width to <strong>300px</strong>", pattern: "width\\s*:\\s*300px", flags: "i", linePattern: "width\\s*:\\s*300px", lineFlags: "i" },
        { type: "regex", id: "hasMargin", label: "Center the div with <code class=\"w3-codespan\">margin:auto</code>", pattern: "margin\\s*:\\s*auto", flags: "i", linePattern: "margin\\s*:\\s*auto", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "text-align\\s*:\\s*center", flags: "i", msg: "Use <code class='w3-codespan'>margin:auto</code> to center a <code class='w3-codespan'>&lt;div&gt;</code>, not <code class='w3-codespan'>text-align:center</code>. The text-align property centers text inside the element, not the element itself." }
      ]
    }
  ]
};
