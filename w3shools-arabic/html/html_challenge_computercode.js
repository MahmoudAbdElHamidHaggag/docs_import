window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "computercode_elements",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Wrap <strong>Ctrl + S</strong> in a <code class='w3-codespan'>&lt;kbd&gt;</code> element (keyboard input)</li>" +
        "<li style='margin-top:8px'>Wrap the code block in <code class='w3-codespan'>&lt;pre&gt;&lt;code&gt;</code> to preserve formatting</li>" +
        "<li style='margin-top:8px'>Wrap the variables <strong>b</strong> and <strong>h</strong> in <code class='w3-codespan'>&lt;var&gt;</code> elements in the formula</li>" +
        "<li style='margin-top:8px'>Wrap <strong>Error 404</strong> in a <code class='w3-codespan'>&lt;samp&gt;</code> element (program output)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Technical Documentation</h1>\n" +
        "\n" +
        "<p>Save the file by pressing Ctrl + S on your keyboard.</p>\n" +
        "\n" +
        "<h2>Code Example</h2>\n" +
        "x = 5;\n" +
        "y = 6;\n" +
        "z = x + y;\n" +
        "\n" +
        "<h2>Formula</h2>\n" +
        "<p>Area of a triangle: 1/2 x b x h</p>\n" +
        "\n" +
        "<h2>Output</h2>\n" +
        "<p>The system returned: Error 404</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Technical Documentation</h1>\n" +
        "\n" +
        "<p>Save the file by pressing <kbd>Ctrl + S</kbd> on your keyboard.</p>\n" +
        "\n" +
        "<h2>Code Example</h2>\n" +
        "<pre><code>\n" +
        "x = 5;\n" +
        "y = 6;\n" +
        "z = x + y;\n" +
        "</code></pre>\n" +
        "\n" +
        "<h2>Formula</h2>\n" +
        "<p>Area of a triangle: 1/2 x <var>b</var> x <var>h</var></p>\n" +
        "\n" +
        "<h2>Output</h2>\n" +
        "<p>The system returned: <samp>Error 404</samp></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasKbd", label: "Wrap <strong>Ctrl + S</strong> in a <code class=\"w3-codespan\">&lt;kbd&gt;</code> element", pattern: "<kbd>\\s*Ctrl \\+ S\\s*</kbd>", flags: "i", linePattern: "<kbd>", lineFlags: "i" },
        { type: "regex", id: "hasPreCode", label: "Wrap the code block in <code class=\"w3-codespan\">&lt;pre&gt;&lt;code&gt;</code>", pattern: "<pre>\\s*<code>[\\s\\S]*x = 5;[\\s\\S]*z = x \\+ y;[\\s\\S]*</code>\\s*</pre>", flags: "i", linePattern: "</?pre>|</?code>|x = |y = |z = ", lineFlags: "i" },
        { type: "regex", id: "hasVar", label: "Wrap <strong>b</strong> and <strong>h</strong> in <code class=\"w3-codespan\">&lt;var&gt;</code> elements", pattern: "<var>\\s*b\\s*</var>[\\s\\S]*<var>\\s*h\\s*</var>", flags: "i", linePattern: "<var>", lineFlags: "i" },
        { type: "regex", id: "hasSamp", label: "Wrap <strong>Error 404</strong> in a <code class=\"w3-codespan\">&lt;samp&gt;</code> element", pattern: "<samp>\\s*Error 404\\s*</samp>", flags: "i", linePattern: "<samp>", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<code>[\\s\\S]*x = 5;[\\s\\S]*</code>(?![\\s\\S]*</pre>)", flags: "i", msg: "Wrap <code class='w3-codespan'>&lt;code&gt;</code> inside <code class='w3-codespan'>&lt;pre&gt;</code> to preserve line breaks and whitespace." },
        { pattern: "<code>\\s*Ctrl", flags: "i", msg: "Keyboard input should use <code class='w3-codespan'>&lt;kbd&gt;</code>, not <code class='w3-codespan'>&lt;code&gt;</code>. Each element has a specific purpose." }
      ]
    }
  ]
};
