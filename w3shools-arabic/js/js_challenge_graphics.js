window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "graphics_canvas_plot",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the fill color to <strong>\"red\"</strong></li>" +
        "<li style='margin-top:8px'>Inside the loop, draw a dot at each point: <code class='w3-codespan'>beginPath()</code>, then <code class='w3-codespan'>ellipse()</code> with both radius values <strong>4</strong>, then <code class='w3-codespan'>fill()</code></li>" +
        "<li style='margin-top:8px'>Start a new path and draw a line from <strong>(0, 50)</strong> to <strong>(400, 370)</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The canvas should show: <strong>7 red dots and a black line</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Scatter Plot and Line</h2>\n" +
        "<canvas id=\"myCanvas\" width=\"400\" height=\"400\" style=\"border:1px solid grey\"></canvas>\n" +
        "\n" +
        "<script>\n" +
        "const canvas = document.getElementById(\"myCanvas\");\n" +
        "const ctx = canvas.getContext(\"2d\");\n" +
        "\n" +
        "const xArray = [50, 100, 150, 200, 250, 300, 350];\n" +
        "const yArray = [70, 140, 160, 200, 260, 280, 340];\n" +
        "\n" +
        "// Step 1: red fill color\n" +
        "\n" +
        "for (let i = 0; i < xArray.length; i++) {\n" +
        "  // Step 2: a dot at (xArray[i], yArray[i])\n" +
        "\n" +
        "}\n" +
        "\n" +
        "// Step 3: a line from (0, 50) to (400, 370)\n" +
        "\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Scatter Plot and Line</h2>\n" +
        "<canvas id=\"myCanvas\" width=\"400\" height=\"400\" style=\"border:1px solid grey\"></canvas>\n" +
        "\n" +
        "<script>\n" +
        "const canvas = document.getElementById(\"myCanvas\");\n" +
        "const ctx = canvas.getContext(\"2d\");\n" +
        "\n" +
        "const xArray = [50, 100, 150, 200, 250, 300, 350];\n" +
        "const yArray = [70, 140, 160, 200, 260, 280, 340];\n" +
        "\n" +
        "// Step 1: red fill color\n" +
        "ctx.fillStyle = \"red\";\n" +
        "\n" +
        "for (let i = 0; i < xArray.length; i++) {\n" +
        "  // Step 2: a dot at (xArray[i], yArray[i])\n" +
        "  ctx.beginPath();\n" +
        "  ctx.ellipse(xArray[i], yArray[i], 4, 4, 0, 0, Math.PI * 2);\n" +
        "  ctx.fill();\n" +
        "}\n" +
        "\n" +
        "// Step 3: a line from (0, 50) to (400, 370)\n" +
        "ctx.beginPath();\n" +
        "ctx.moveTo(0, 50);\n" +
        "ctx.lineTo(400, 370);\n" +
        "ctx.stroke();\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasFillStyle", label: "Set <code class=\"w3-codespan\">ctx.fillStyle</code> to <strong>\"red\"</strong> before you fill", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bctx\\.fillStyle\\s*=\\s*[\"'`](?:red|#[fF]{2}0000|#[fF]00|rgb\\(\\s*255\\s*,\\s*0\\s*,\\s*0\\s*\\))[\"'`][\\s\\S]*\\bctx\\.fill\\s*\\(\\s*\\)", flags: "m", linePattern: "\\.fillStyle\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasDots", label: "Draw a dot at each point, both radius values 4", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bctx\\.beginPath\\s*\\(\\s*\\)(?:(?:(?!\\/\\/)[^\\n])*?|(?:(?!ctx\\.beginPath)[\\s\\S])*?^(?:(?!\\/\\/)[^\\n])*?)\\bctx\\.(?:ellipse\\s*\\(\\s*[^,]+,\\s*[^,]+,\\s*4\\s*,\\s*4\\s*,\\s*0\\s*,\\s*0\\s*,|arc\\s*\\(\\s*[^,]+,\\s*[^,]+,\\s*4\\s*,\\s*0\\s*,)\\s*(?:Math\\.PI\\s*\\*\\s*2|2\\s*\\*\\s*Math\\.PI)\\s*\\)(?:(?:(?!\\/\\/)[^\\n])*?|(?:(?!ctx\\.beginPath)[\\s\\S])*?^(?:(?!\\/\\/)[^\\n])*?)\\bctx\\.fill\\s*\\(\\s*\\)", flags: "m", linePattern: "\\.(?:ellipse|arc)\\s*\\(|\\.fill\\s*\\(\\s*\\)", lineFlags: "", noInline: true },
        { type: "regex", id: "hasLine", label: "Draw the line in a new path", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bctx\\.beginPath\\s*\\(\\s*\\)(?:(?:(?!\\/\\/)[^\\n])*?|(?:(?!ctx\\.beginPath)[\\s\\S])*?^(?:(?!\\/\\/)[^\\n])*?)\\bctx\\.moveTo\\s*\\(\\s*0\\s*,\\s*50\\s*\\)(?:(?:(?!\\/\\/)[^\\n])*?|(?:(?!ctx\\.beginPath)[\\s\\S])*?^(?:(?!\\/\\/)[^\\n])*?)\\bctx\\.lineTo\\s*\\(\\s*400\\s*,\\s*370\\s*\\)(?:(?:(?!\\/\\/)[^\\n])*?|(?:(?!ctx\\.beginPath)[\\s\\S])*?^(?:(?!\\/\\/)[^\\n])*?)\\bctx\\.stroke\\s*\\(\\s*\\)", flags: "m", linePattern: "\\.(?:moveTo|lineTo)\\s*\\(|\\.stroke\\s*\\(\\s*\\)", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bctx\\.ellipse\\s*\\(\\s*[^,]+,\\s*[^,]+,\\s*[^,]+,\\s*[^,]+,\\s*[^,]+,\\s*[^,]+\\)", flags: "", msg: "<code class='w3-codespan'>ellipse()</code> takes 7 arguments: x, y, radiusX, radiusY, rotation, start angle and end angle, like <code class='w3-codespan'>ctx.ellipse(x, y, 4, 4, 0, 0, Math.PI * 2)</code>." },
        { pattern: "\\bctx\\.(?:fillColor|color)\\s*=", flags: "", msg: "Use <code class='w3-codespan'>ctx.fillStyle</code> to set the fill color." },
        { pattern: "\\bctx\\.lineTo\\s*\\(\\s*400\\s*,\\s*370\\s*\\)(?![\\s\\S]*\\bctx\\.stroke\\s*\\(\\s*\\))", flags: "", msg: "<code class='w3-codespan'>lineTo()</code> only adds the line to the path. Call <code class='w3-codespan'>ctx.stroke()</code> to draw it." },
        { pattern: "\\bctx\\.(?:moveto|lineto|beginpath|Moveto|Lineto|Beginpath|fillstyle)\\b", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>beginPath()</code>, <code class='w3-codespan'>moveTo()</code>, <code class='w3-codespan'>lineTo()</code> and <code class='w3-codespan'>fillStyle</code> with a capital letter in the middle." }
      ]
    }
  ]
};
