window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "strings_clean_up",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>trim()</code> to remove the spaces around <code class='w3-codespan'>text</code>. Store it in <code class='w3-codespan'>clean</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>toUpperCase()</code> to make <code class='w3-codespan'>clean</code> upper case. Store it in <code class='w3-codespan'>upper</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>indexOf()</code> to find <strong>\"fun\"</strong> in <code class='w3-codespan'>clean</code>. Store the position in <code class='w3-codespan'>pos</code></li>" +
        "<li style='margin-top:8px'>Display the result in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>JAVASCRIPT IS FUN - position 14</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>String Methods</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let text = \"  JavaScript is fun  \";\n" +
        "\n" +
        "// Step 1: remove the spaces at both ends\n" +
        "\n" +
        "// Step 2: convert to upper case\n" +
        "\n" +
        "// Step 3: find the position of the word\n" +
        "\n" +
        "// Step 4: show the result\n" +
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
        "<h2>String Methods</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let text = \"  JavaScript is fun  \";\n" +
        "\n" +
        "// Step 1: remove the spaces at both ends\n" +
        "let clean = text.trim();\n" +
        "\n" +
        "// Step 2: convert to upper case\n" +
        "let upper = clean.toUpperCase();\n" +
        "\n" +
        "// Step 3: find the position of the word\n" +
        "let pos = clean.indexOf(\"fun\");\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = `${upper} - position ${pos}`;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasTrim", label: "<code class=\"w3-codespan\">clean</code> with <code class=\"w3-codespan\">trim()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bclean\\s*=\\s*text\\s*\\.\\s*trim\\s*\\(\\s*\\)", flags: "m", linePattern: "\\bclean\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasUpper", label: "<code class=\"w3-codespan\">upper</code> with <code class=\"w3-codespan\">toUpperCase()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bupper\\s*=\\s*(?:clean|text\\s*\\.\\s*trim\\s*\\(\\s*\\))\\s*\\.\\s*toUpperCase\\s*\\(\\s*\\)", flags: "m", linePattern: "\\bupper\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasIndexOf", label: "<code class=\"w3-codespan\">pos</code> with <code class=\"w3-codespan\">indexOf()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bpos\\s*=\\s*(?:(?:clean|text\\s*\\.\\s*trim\\s*\\(\\s*\\))\\s*\\.\\s*(?:indexOf|search)\\s*\\(\\s*[\"'`]fun[\"'`]\\s*\\)|upper\\s*\\.\\s*(?:indexOf|search)\\s*\\(\\s*[\"'`]FUN[\"'`]\\s*\\))", flags: "m", linePattern: "\\bpos\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the result in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\.toUppercase\\b|\\.touppercase\\b", flags: "", msg: "JavaScript is case-sensitive. The method is <code class='w3-codespan'>toUpperCase()</code>, with a capital U and a capital C." },
        { pattern: "\\.indexof\\b", flags: "", msg: "JavaScript is case-sensitive. The method is <code class='w3-codespan'>indexOf()</code>, with a capital O." },
        { pattern: "\\btext\\s*\\.\\s*trim\\b(?!\\s*\\()", flags: "", msg: "Add parentheses to call the method: <code class='w3-codespan'>text.trim()</code>." },
        { pattern: "\\bpos\\s*=\\s*text\\s*\\.\\s*indexOf\\b", flags: "", msg: "Search in <code class='w3-codespan'>clean</code>, not in <code class='w3-codespan'>text</code>. The spaces at the start of <code class='w3-codespan'>text</code> make the position 2 too high." },
        { pattern: "\\.(?:innerHTML|textContent|innerText)\\s*=\\s*[\"'][^\"'\\n]*\\$\\{", flags: "", msg: "<code class='w3-codespan'>${...}</code> only works inside backticks (<code class='w3-codespan'>`</code>), not inside quotes." }
      ]
    }
  ]
};
