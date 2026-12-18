window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "formatting_tags",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Wrap the word <strong>important</strong> in a <code class='w3-codespan'>&lt;strong&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Wrap the word <strong>carefully</strong> in an <code class='w3-codespan'>&lt;em&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Wrap the word <strong>milk</strong> in a <code class='w3-codespan'>&lt;mark&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Wrap the <strong>2</strong> in H2O with a <code class='w3-codespan'>&lt;sub&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Wrap the word <strong>blue</strong> in a <code class='w3-codespan'>&lt;del&gt;</code> element</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Formatting Text</h1>\n" +
        "\n" +
        "<p>This is an important message.</p>\n" +
        "<p>Please read carefully.</p>\n" +
        "<p>Do not forget to buy milk today.</p>\n" +
        "<p>The chemical formula for water is: H2O</p>\n" +
        "<p>My favorite color is blue red.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Formatting Text</h1>\n" +
        "\n" +
        "<p>This is an <strong>important</strong> message.</p>\n" +
        "<p>Please read <em>carefully</em>.</p>\n" +
        "<p>Do not forget to buy <mark>milk</mark> today.</p>\n" +
        "<p>The chemical formula for water is: H<sub>2</sub>O</p>\n" +
        "<p>My favorite color is <del>blue</del> red.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStrong", label: "Wrap <strong>important</strong> in a <code class=\"w3-codespan\">&lt;strong&gt;</code> element", pattern: "<strong>\\s*important\\s*</strong>", flags: "i", linePattern: "<strong>\\s*important", lineFlags: "i" },
        { type: "regex", id: "hasEm", label: "Wrap <strong>carefully</strong> in an <code class=\"w3-codespan\">&lt;em&gt;</code> element", pattern: "<em>\\s*carefully\\s*</em>", flags: "i", linePattern: "<em>\\s*carefully", lineFlags: "i" },
        { type: "regex", id: "hasMark", label: "Wrap <strong>milk</strong> in a <code class=\"w3-codespan\">&lt;mark&gt;</code> element", pattern: "<mark>\\s*milk\\s*</mark>", flags: "i", linePattern: "<mark>\\s*milk", lineFlags: "i" },
        { type: "regex", id: "hasSub", label: "Wrap the <strong>2</strong> in H2O with a <code class=\"w3-codespan\">&lt;sub&gt;</code> element", pattern: "H\\s*<sub>\\s*2\\s*</sub>\\s*O", flags: "", linePattern: "<sub>\\s*2", lineFlags: "" },
        { type: "regex", id: "hasDel", label: "Wrap <strong>blue</strong> in a <code class=\"w3-codespan\">&lt;del&gt;</code> element", pattern: "<del>\\s*blue\\s*</del>", flags: "i", linePattern: "<del>\\s*blue", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<b>\\s*important\\s*</b>", flags: "i", msg: "Use <code class='w3-codespan'>&lt;strong&gt;</code> instead of <code class='w3-codespan'>&lt;b&gt;</code> - it carries semantic meaning." },
        { pattern: "<i>\\s*carefully\\s*</i>", flags: "i", msg: "Use <code class='w3-codespan'>&lt;em&gt;</code> instead of <code class='w3-codespan'>&lt;i&gt;</code> - it carries semantic meaning." },
        { pattern: "H<sup>2</sup>O", flags: "", msg: "Chemical formulas use <code class='w3-codespan'>&lt;sub&gt;</code> (subscript), not <code class='w3-codespan'>&lt;sup&gt;</code> (superscript)." }
      ]
    }
  ]
};
