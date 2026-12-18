window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "blocks_div_span",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Wrap the London heading and paragraph in a <code class='w3-codespan'>&lt;div&gt;</code> element (block-level container)</li>" +
        "<li style='margin-top:8px'>Wrap the Oslo heading and paragraph in another <code class='w3-codespan'>&lt;div&gt;</code> element</li>" +
        "<li style='margin-top:8px'>In the London paragraph, wrap the word <strong>capital</strong> in a <code class='w3-codespan'>&lt;span&gt;</code> element (inline container)</li>" +
        "<li style='margin-top:8px'>In the Oslo paragraph, wrap the word <strong>capital</strong> in a <code class='w3-codespan'>&lt;span&gt;</code> element</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>London</h2>\n" +
        "<p>London is the capital of England.</p>\n" +
        "\n" +
        "<h2>Oslo</h2>\n" +
        "<p>Oslo is the capital of Norway.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<div>\n" +
        "<h2>London</h2>\n" +
        "<p>London is the <span>capital</span> of England.</p>\n" +
        "</div>\n" +
        "\n" +
        "<div>\n" +
        "<h2>Oslo</h2>\n" +
        "<p>Oslo is the <span>capital</span> of Norway.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasDivLondon", label: "Wrap the London section in a <code class=\"w3-codespan\">&lt;div&gt;</code> element", pattern: "<div>[\\s\\S]*?London[\\s\\S]*?England[\\s\\S]*?</div>", flags: "i", linePattern: "</?div>|London|England", lineFlags: "i" },
        { type: "regex", id: "hasDivOslo", label: "Wrap the Oslo section in a <code class=\"w3-codespan\">&lt;div&gt;</code> element", pattern: "<div>[\\s\\S]*?Oslo[\\s\\S]*?Norway[\\s\\S]*?</div>", flags: "i", linePattern: "</?div>|Oslo|Norway", lineFlags: "i" },
        { type: "regex", id: "hasSpanLondon", label: "Wrap <strong>capital</strong> in a <code class=\"w3-codespan\">&lt;span&gt;</code> in the London paragraph", pattern: "London[\\s\\S]*?<span>\\s*capital\\s*</span>", flags: "i", linePattern: "<span>\\s*capital", lineFlags: "i" },
        { type: "regex", id: "hasSpanOslo", label: "Wrap <strong>capital</strong> in a <code class=\"w3-codespan\">&lt;span&gt;</code> in the Oslo paragraph", pattern: "Oslo[\\s\\S]*?<span>\\s*capital\\s*</span>", flags: "i", linePattern: "<span>\\s*capital", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<span[^>]*>[\\s\\S]*<h2>", flags: "i", msg: "Use <code class='w3-codespan'>&lt;div&gt;</code> (block element) to group the heading and paragraph. <code class='w3-codespan'>&lt;span&gt;</code> is inline and should not contain block elements." },
        { pattern: "<div>[\\s\\S]*London[\\s\\S]*Oslo[\\s\\S]*</div>", flags: "i", msg: "Each city should be in its <strong>own</strong> <code class='w3-codespan'>&lt;div&gt;</code>, not both in one." }
      ]
    }
  ]
};
