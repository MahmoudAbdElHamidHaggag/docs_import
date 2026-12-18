window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "syntax_variables",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a constant named <code class='w3-codespan'>firstName</code> with the value <strong>\"John\"</strong></li>" +
        "<li style='margin-top:8px'>Create a variable named <code class='w3-codespan'>age</code> with <code class='w3-codespan'>let</code> and the value <strong>25</strong></li>" +
        "<li style='margin-top:8px'>Add <strong>1</strong> to <code class='w3-codespan'>age</code></li>" +
        "<li style='margin-top:8px'>Display the name and the age in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>John is 26</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>My First Variables</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: a constant for the name\n" +
        "\n" +
        "// Step 2: a variable for the age\n" +
        "\n" +
        "// Step 3: add one year\n" +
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
        "<h2>My First Variables</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "// Step 1: a constant for the name\n" +
        "const firstName = \"John\";\n" +
        "\n" +
        "// Step 2: a variable for the age\n" +
        "let age = 25;\n" +
        "\n" +
        "// Step 3: add one year\n" +
        "age = age + 1;\n" +
        "\n" +
        "// Step 4: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = firstName + \" is \" + age;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasConstName", label: "Constant <code class=\"w3-codespan\">firstName</code> is <strong>\"John\"</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bconst\\s+firstName\\s*=\\s*[\"'`]John[\"'`]", flags: "m", linePattern: "\\bconst\\s+firstName\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasLetAge", label: "<code class=\"w3-codespan\">let age</code> is <strong>25</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\blet\\s+age\\s*=\\s*25\\b", flags: "m", linePattern: "\\blet\\s+age\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAddOne", label: "Add 1 to <code class=\"w3-codespan\">age</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\bage\\s*(?:=\\s*age\\s*\\+\\s*1\\b|=\\s*1\\s*\\+\\s*age\\b|\\+=\\s*1\\b|\\+\\+)|\\+\\+\\s*age\\b)", flags: "m", linePattern: "\\bage\\s*(?:=\\s*(?:age|1)\\b|\\+=|\\+\\+)|\\+\\+\\s*age\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the result in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bconst\\s+age\\b", flags: "", msg: "<code class='w3-codespan'>age</code> changes in step 3, so declare it with <code class='w3-codespan'>let</code>, not <code class='w3-codespan'>const</code>." },
        { pattern: "\\bfirstname\\b|\\bFirstName\\b", flags: "", msg: "JavaScript is case-sensitive. The name is <code class='w3-codespan'>firstName</code> (small f, capital N)." },
        { pattern: "\\bage\\s*=\\+", flags: "", msg: "The operator is <code class='w3-codespan'>+=</code> (plus first, then equals). <code class='w3-codespan'>age =+ 1</code> sets age to 1." },
        { pattern: "\\.innerHtml\\b|\\.textcontent\\b", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>.innerHTML</code> or <code class='w3-codespan'>.textContent</code>." },
        { pattern: "getElementById\\s*\\(\\s*demo\\s*\\)", flags: "", msg: "The id must be in quotes: <code class='w3-codespan'>getElementById(\"demo\")</code>." }
      ]
    }
  ]
};
