window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "svg_shapes",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>&lt;svg&gt;</code> element with <code class='w3-codespan'>width=\"200\"</code> and <code class='w3-codespan'>height=\"200\"</code></li>" +
        "<li style='margin-top:8px'>Draw a circle: <code class='w3-codespan'>cx=\"100\"</code> <code class='w3-codespan'>cy=\"80\"</code> <code class='w3-codespan'>r=\"50\"</code> <code class='w3-codespan'>fill=\"red\"</code></li>" +
        "<li style='margin-top:8px'>Draw a rectangle: <code class='w3-codespan'>x=\"50\"</code> <code class='w3-codespan'>y=\"140\"</code> <code class='w3-codespan'>width=\"100\"</code> <code class='w3-codespan'>height=\"40\"</code> <code class='w3-codespan'>fill=\"blue\"</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>SVG Shapes</h1>\n" +
        "\n" +
        "<!-- Add SVG here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>SVG Shapes</h1>\n" +
        "\n" +
        "<svg width=\"200\" height=\"200\">\n" +
        "  <circle cx=\"100\" cy=\"80\" r=\"50\" fill=\"red\" />\n" +
        "  <rect x=\"50\" y=\"140\" width=\"100\" height=\"40\" fill=\"blue\" />\n" +
        "</svg>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasSvg", label: "Add an <code class=\"w3-codespan\">&lt;svg&gt;</code> with <strong>width=\"200\"</strong> and <strong>height=\"200\"</strong>", pattern: "<svg[^>]*width\\s*=\\s*[\"']200[\"'][^>]*height\\s*=\\s*[\"']200[\"']", flags: "i", linePattern: "</?svg", lineFlags: "i" },
        { type: "regex", id: "hasCircle", label: "Draw a <code class=\"w3-codespan\">&lt;circle&gt;</code> with the specified attributes", pattern: "<svg[\\s\\S]*<circle[^>]*cx\\s*=\\s*[\"']100[\"'][^>]*cy\\s*=\\s*[\"']80[\"'][^>]*r\\s*=\\s*[\"']50[\"'][^>]*fill\\s*=\\s*[\"']red[\"'][\\s\\S]*</svg>", flags: "i", linePattern: "<circle", lineFlags: "i" },
        { type: "regex", id: "hasRect", label: "Draw a <code class=\"w3-codespan\">&lt;rect&gt;</code> with the specified attributes", pattern: "<svg[\\s\\S]*<rect[^>]*x\\s*=\\s*[\"']50[\"'][^>]*y\\s*=\\s*[\"']140[\"'][^>]*width\\s*=\\s*[\"']100[\"'][^>]*height\\s*=\\s*[\"']40[\"'][^>]*fill\\s*=\\s*[\"']blue[\"'][\\s\\S]*</svg>", flags: "i", linePattern: "<rect", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<canvas[^>]*>", flags: "i", msg: "Use <code class='w3-codespan'>&lt;svg&gt;</code> for vector shapes, not <code class='w3-codespan'>&lt;canvas&gt;</code>. Canvas requires JavaScript to draw." },
        { pattern: "<div[^>]*style[^>]*border-radius", flags: "i", msg: "Use SVG elements like <code class='w3-codespan'>&lt;circle&gt;</code> and <code class='w3-codespan'>&lt;rect&gt;</code> to draw shapes." }
      ]
    }
  ]
};
