window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "conditions_greeting",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>if</code>, <code class='w3-codespan'>else if</code> and <code class='w3-codespan'>else</code> to set <code class='w3-codespan'>greeting</code>: <strong>\"Good morning\"</strong> if <code class='w3-codespan'>hour &lt; 12</code>, <strong>\"Good day\"</strong> if <code class='w3-codespan'>hour &lt; 18</code>, else <strong>\"Good evening\"</strong></li>" +
        "<li style='margin-top:8px'>Use the ternary operator to set <code class='w3-codespan'>dayType</code>: <strong>\"weekend\"</strong> if <code class='w3-codespan'>isWeekend</code> is true, otherwise <strong>\"workday\"</strong></li>" +
        "<li style='margin-top:8px'>Display the result in the element with <code class='w3-codespan'>id=\"demo\"</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Good day - workday</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Greeting</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let hour = 14;\n" +
        "let isWeekend = false;\n" +
        "let greeting = \"\";\n" +
        "\n" +
        "// Step 1: choose the greeting\n" +
        "\n" +
        "// Step 2: choose the day type\n" +
        "\n" +
        "// Step 3: show the result\n" +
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
        "<h2>Greeting</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "let hour = 14;\n" +
        "let isWeekend = false;\n" +
        "let greeting = \"\";\n" +
        "\n" +
        "// Step 1: choose the greeting\n" +
        "if (hour < 12) {\n" +
        "  greeting = \"Good morning\";\n" +
        "} else if (hour < 18) {\n" +
        "  greeting = \"Good day\";\n" +
        "} else {\n" +
        "  greeting = \"Good evening\";\n" +
        "}\n" +
        "\n" +
        "// Step 2: choose the day type\n" +
        "let dayType = isWeekend ? \"weekend\" : \"workday\";\n" +
        "\n" +
        "// Step 3: show the result\n" +
        "document.getElementById(\"demo\").innerHTML = greeting + \" - \" + dayType;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasIf", label: "<code class=\"w3-codespan\">if</code>: <strong>\"Good morning\"</strong> before 12", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bif\\s*\\([^)\\n]*(?:\\bhour\\s*<\\s*12|\\b12\\s*>\\s*hour\\b|\\bhour\\s*<=\\s*11)\\s*\\)\\s*\\{?\\s*greeting\\s*=\\s*[\"'`]Good morning[\"'`]", flags: "m", linePattern: "\\bif\\s*\\([^)]*\\b12\\b|\\bif\\s*\\([^)]*\\b11\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasElseIf", label: "<code class=\"w3-codespan\">else if</code>: <strong>\"Good day\"</strong> before 18", pattern: "^(?:(?!\\/\\/)[^\\n])*\\belse\\s+if\\s*\\([^)\\n]*(?:\\bhour\\s*<\\s*18|\\b18\\s*>\\s*hour\\b|\\bhour\\s*<=\\s*17)\\s*\\)\\s*\\{?\\s*greeting\\s*=\\s*[\"'`]Good day[\"'`]", flags: "m", linePattern: "\\belse\\s+if\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasElse", label: "<code class=\"w3-codespan\">else</code>: <strong>\"Good evening\"</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\belse\\s*\\{?\\s*greeting\\s*=\\s*[\"'`]Good evening[\"'`]", flags: "m", linePattern: "\\belse\\s*(?:\\{|greeting\\b|$)", lineFlags: "", noInline: true },
        { type: "regex", id: "hasTernary", label: "<code class=\"w3-codespan\">dayType</code> with the ternary operator", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bdayType\\s*=\\s*(?:\\(?\\s*isWeekend\\b[^?;]*\\?\\s*[\"'`]weekend[\"'`]\\s*:\\s*[\"'`]workday[\"'`]|\\(?\\s*!\\s*isWeekend\\b[^?;]*\\?\\s*[\"'`]workday[\"'`]\\s*:\\s*[\"'`]weekend[\"'`])", flags: "m", linePattern: "\\bdayType\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasOutput", label: "Display the result in <code class=\"w3-codespan\">demo</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:getElementById\\s*\\(\\s*[\"'`]demo[\"'`]\\s*\\)|querySelector\\s*\\(\\s*[\"'`]#demo[\"'`]\\s*\\)))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\.(?:innerHTML|textContent|innerText)\\s*\\+?=)", flags: "m", linePattern: "\\.(?:innerHTML|textContent|innerText)\\s*\\+?=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\b(?:If|IF)\\s*\\(", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>if</code> in lowercase letters." },
        { pattern: "\\belseif\\b|\\belif\\b", flags: "", msg: "Write <code class='w3-codespan'>else if</code> as two words." },
        { pattern: "\\bgreeting\\s*===?\\s*[\"'`]Good", flags: "", msg: "Use one <code class='w3-codespan'>=</code> to assign a value. <code class='w3-codespan'>==</code> and <code class='w3-codespan'>===</code> compare values." },
        { pattern: "(?:^|[^!\\s])\\s*\\bisWeekend\\s*\\)?\\s*\\?\\s*[\"'`]workday", flags: "", msg: "The value after <code class='w3-codespan'>?</code> is used when the condition is true. Put <strong>\"weekend\"</strong> first." }
      ]
    }
  ]
};
