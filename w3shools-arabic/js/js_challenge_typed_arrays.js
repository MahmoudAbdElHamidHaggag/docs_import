window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "typed_arrays_views",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an <code class='w3-codespan'>ArrayBuffer</code> of <strong>8</strong> bytes named <code class='w3-codespan'>buffer</code></li>" +
        "<li style='margin-top:8px'>Create a <code class='w3-codespan'>Uint8Array</code> view on <code class='w3-codespan'>buffer</code>, named <code class='w3-codespan'>bytes</code></li>" +
        "<li style='margin-top:8px'>Create a <code class='w3-codespan'>DataView</code> on <code class='w3-codespan'>buffer</code>, named <code class='w3-codespan'>view</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>view.setUint16()</code> to write <strong>500</strong> at byte offset <strong>0</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show:<br><strong>Bytes: 1,244,0,0,0,0,0,0<br>Value: 500</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Typed Arrays and DataView</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: an 8-byte ArrayBuffer\n" +
        "\n" +
        "// Step 2: a Uint8Array view\n" +
        "\n" +
        "// Step 3: a DataView\n" +
        "\n" +
        "// Step 4: write 500 at byte offset 0\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = \"Bytes: \" + bytes + \"<br>Value: \" + view.getUint16(0);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Typed Arrays and DataView</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: an 8-byte ArrayBuffer\n" +
        "const buffer = new ArrayBuffer(8);\n" +
        "\n" +
        "// Step 2: a Uint8Array view\n" +
        "const bytes = new Uint8Array(buffer);\n" +
        "\n" +
        "// Step 3: a DataView\n" +
        "const view = new DataView(buffer);\n" +
        "\n" +
        "// Step 4: write 500 at byte offset 0\n" +
        "view.setUint16(0, 500);\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = \"Bytes: \" + bytes + \"<br>Value: \" + view.getUint16(0);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasBuffer", label: "Create <code class=\"w3-codespan\">buffer</code>, an 8-byte <code class=\"w3-codespan\">ArrayBuffer</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bbuffer\\s*=\\s*new\\s+ArrayBuffer\\s*\\(\\s*8\\s*\\)", flags: "m", linePattern: "\\bnew\\s+ArrayBuffer\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasBytes", label: "Create <code class=\"w3-codespan\">bytes</code>, a <code class=\"w3-codespan\">Uint8Array</code> on <code class=\"w3-codespan\">buffer</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bbytes\\s*=\\s*new\\s+Uint8Array\\s*\\(\\s*buffer\\s*(?:,\\s*0\\s*(?:,\\s*8\\s*)?)?\\)", flags: "m", linePattern: "\\bnew\\s+Uint8Array\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasView", label: "Create <code class=\"w3-codespan\">view</code>, a <code class=\"w3-codespan\">DataView</code> on <code class=\"w3-codespan\">buffer</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bview\\s*=\\s*new\\s+DataView\\s*\\(\\s*buffer\\s*(?:,\\s*0\\s*(?:,\\s*8\\s*)?)?\\)", flags: "m", linePattern: "\\bnew\\s+DataView\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasSetUint16", label: "Write <strong>500</strong> at byte offset <strong>0</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bview\\.set(?:Uint16|Int16)\\s*\\(\\s*0\\s*,\\s*500\\s*(?:,\\s*false\\s*)?\\)", flags: "m", linePattern: "\\.set(?:Uint16|Int16)\\s*\\(", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bset(?:Uint16|Int16)\\s*\\(\\s*500\\s*,\\s*0\\s*\\)", flags: "", msg: "The byte offset comes first: <code class='w3-codespan'>view.setUint16(0, 500)</code>." },
        { pattern: "\\bnew\\s+Uint8Array\\s*\\(\\s*8\\s*\\)", flags: "", msg: "Pass the buffer: <code class='w3-codespan'>new Uint8Array(buffer)</code>. With <code class='w3-codespan'>new Uint8Array(8)</code> the view gets its own memory and does not see what the DataView writes." },
        { pattern: "\\b[sg]etUInt16\\b|\\bUInt8Array\\b", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>Uint8Array</code> and <code class='w3-codespan'>setUint16()</code> with a small <strong>i</strong>." },
        { pattern: "\\bset(?:Uint16|Int16)\\s*\\([^)]*,\\s*true\\s*\\)", flags: "", msg: "Leave out the <code class='w3-codespan'>littleEndian</code> argument. Then the value is stored big-endian and the first two bytes are 1 and 244." }
      ]
    }
  ]
};
