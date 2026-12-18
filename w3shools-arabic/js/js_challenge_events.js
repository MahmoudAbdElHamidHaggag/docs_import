window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "events_click_counter",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a function named <code class='w3-codespan'>countClick</code> that adds 1 to <code class='w3-codespan'>count</code></li>" +
        "<li style='margin-top:8px'>In the function, display the count in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>addEventListener()</code> to run <code class='w3-codespan'>countClick</code> when the button is clicked</li>" +
        "<li style='margin-top:8px'>Stop listening when <code class='w3-codespan'>count</code> is 3, with <code class='w3-codespan'>removeEventListener()</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>After 5 clicks, the page should show: <strong>Clicks: 3</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Click Counter</h2>\n" +
        "<button id=\"btn\">Click me</button>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const btn = document.getElementById(\"btn\");\n" +
        "let count = 0;\n" +
        "\n" +
        "// Steps 1, 2 and 4: a function that counts the clicks\n" +
        "\n" +
        "// Step 3: listen for clicks on the button\n" +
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
        "<h2>Click Counter</h2>\n" +
        "<button id=\"btn\">Click me</button>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const btn = document.getElementById(\"btn\");\n" +
        "let count = 0;\n" +
        "\n" +
        "// Steps 1, 2 and 4: a function that counts the clicks\n" +
        "function countClick() {\n" +
        "  count = count + 1;\n" +
        "  document.getElementById(\"demo\").innerHTML = \"Clicks: \" + count;\n" +
        "  if (count === 3) {\n" +
        "    btn.removeEventListener(\"click\", countClick);\n" +
        "  }\n" +
        "}\n" +
        "\n" +
        "// Step 3: listen for clicks on the button\n" +
        "btn.addEventListener(\"click\", countClick);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "countFunction", label: "Write a function <code class=\"w3-codespan\">countClick</code> that adds 1 to <code class=\"w3-codespan\">count</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\bfunction\\s+countClick\\s*\\(|\\b(?:const|let)\\s+countClick\\s*=)[\\s\\S]*?(?:\\bcount\\s*=\\s*(?:count\\s*\\+\\s*1|1\\s*\\+\\s*count)\\b|\\bcount\\s*\\+=\\s*1\\b|\\bcount\\s*\\+\\+|\\+\\+\\s*count\\b)", flags: "m", linePattern: "\\bfunction\\s+countClick\\b|\\bcountClick\\s*=|\\bcount\\s*(?:=\\s*(?:count|1)\\b|\\+=|\\+\\+)|\\+\\+\\s*count\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "showCount", label: "Display the count in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "clickListener", label: "Run <code class=\"w3-codespan\">countClick</code> on <code class=\"w3-codespan\">\"click\"</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\baddEventListener\\s*\\(\\s*[\"'`]click[\"'`]\\s*,\\s*countClick\\s*[,)]", flags: "m", linePattern: "\\.addEventListener\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "removeListener", label: "Stop listening when <code class=\"w3-codespan\">count</code> is 3", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bremoveEventListener\\s*\\(\\s*[\"'`]click[\"'`]\\s*,\\s*countClick\\s*[,)])(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:\\bcount\\s*(?:===?|>=)\\s*3\\b|\\bcount\\s*>\\s*2\\b|\\b3\\s*(?:===?|<=)\\s*count\\b))", flags: "m", linePattern: "\\.removeEventListener\\s*\\(", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "addEventListener\\s*\\(\\s*[\"'`]on[a-zA-Z]+[\"'`]", flags: "", msg: "Do not use the \"on\" prefix in <code class='w3-codespan'>addEventListener()</code>. Use <code class='w3-codespan'>\"click\"</code>, not <code class='w3-codespan'>\"onclick\"</code>." },
        { pattern: "EventListener\\s*\\(\\s*[\"'`]click[\"'`]\\s*,\\s*countClick\\s*\\(\\s*\\)", flags: "", msg: "Pass the function name without parentheses: <code class='w3-codespan'>countClick</code>, not <code class='w3-codespan'>countClick()</code>." },
        { pattern: "removeEventListener\\s*\\(\\s*[\"'`]click[\"'`]\\s*,\\s*(?:function\\b|\\(?\\s*\\)?\\s*=>)", flags: "", msg: "To remove a listener, use the same named function you used to add it: <code class='w3-codespan'>countClick</code>." },
        { pattern: "<button[^>]*\\bonclick\\s*=", flags: "i", msg: "Leave the HTML as it is. Add the listener in the script with <code class='w3-codespan'>addEventListener()</code>." }
      ]
    }
  ]
};
