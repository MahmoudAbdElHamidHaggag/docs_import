window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "window_browser_report",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Store <code class='w3-codespan'>window.innerWidth</code> in a variable named <code class='w3-codespan'>w</code></li>" +
        "<li style='margin-top:8px'>Display <code class='w3-codespan'>w &gt; 0</code> in the element with <code class='w3-codespan'>id=\"size\"</code></li>" +
        "<li style='margin-top:8px'>Display <code class='w3-codespan'>location.href</code> in the element with <code class='w3-codespan'>id=\"page\"</code></li>" +
        "<li style='margin-top:8px'>Display <code class='w3-codespan'>navigator.onLine</code> in the element with <code class='w3-codespan'>id=\"online\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>true</strong>, <strong>about:srcdoc</strong> (the address of the result page in this editor), and <strong>true</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Browser Report</h2>\n" +
        "<p>Window width is more than 0: <span id=\"size\"></span></p>\n" +
        "<p>Page address: <span id=\"page\"></span></p>\n" +
        "<p>Browser is online: <span id=\"online\"></span></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: get the inner width of the window\n" +
        "\n" +
        "// Step 2: show if the width is more than 0\n" +
        "\n" +
        "// Step 3: show the address of the page\n" +
        "\n" +
        "// Step 4: show if the browser is online\n" +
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
        "<h2>Browser Report</h2>\n" +
        "<p>Window width is more than 0: <span id=\"size\"></span></p>\n" +
        "<p>Page address: <span id=\"page\"></span></p>\n" +
        "<p>Browser is online: <span id=\"online\"></span></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: get the inner width of the window\n" +
        "let w = window.innerWidth;\n" +
        "\n" +
        "// Step 2: show if the width is more than 0\n" +
        "document.getElementById(\"size\").innerHTML = w > 0;\n" +
        "\n" +
        "// Step 3: show the address of the page\n" +
        "document.getElementById(\"page\").innerHTML = location.href;\n" +
        "\n" +
        "// Step 4: show if the browser is online\n" +
        "document.getElementById(\"online\").innerHTML = navigator.onLine;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasLetW", label: "Store <code class=\"w3-codespan\">window.innerWidth</code> in <code class=\"w3-codespan\">w</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:let|const|var)\\s+w\\s*=\\s*(?:window\\s*\\.\\s*)?innerWidth\\b", flags: "m", linePattern: "\\b(?:let|const|var)\\s+w\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasSize", label: "Display <code class=\"w3-codespan\">w &gt; 0</code> in <code class=\"w3-codespan\">size</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]size[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#size[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bw\\s*>\\s*0\\b)(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "[\"'`]#?size[\"'`]|\\bw\\s*>\\s*0\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasPage", label: "Display <code class=\"w3-codespan\">location.href</code> in <code class=\"w3-codespan\">page</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]page[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#page[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\blocation\\s*\\.\\s*href\\b)(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "[\"'`]#?page[\"'`]|\\blocation\\.href\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOnline", label: "Display <code class=\"w3-codespan\">navigator.onLine</code> in <code class=\"w3-codespan\">online</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]online[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#online[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bnavigator\\s*\\.\\s*onLine\\b)(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "[\"'`]#?online[\"'`]|\\bnavigator\\.onLine\\b", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bnavigator\\.online\\b", flags: "", msg: "JavaScript is case-sensitive. The property is <code class='w3-codespan'>onLine</code>, with a capital L." },
        { pattern: "\\blocation\\.(?:url|URL|Href|HREF)\\b|\\bdocument\\.URL\\b", flags: "", msg: "Use the <code class='w3-codespan'>location</code> object: the address of the page is in <code class='w3-codespan'>location.href</code>." },
        { pattern: "getElementById\\s*\\(\\s*(?:size|page|online)\\s*\\)", flags: "", msg: "The id must be in quotes, for example <code class='w3-codespan'>getElementById(\"size\")</code>." }
      ]
    }
  ]
};
