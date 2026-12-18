window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "regexp_phone_numbers",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a pattern <code class='w3-codespan'>phone</code> for 3 digits, a dash and 4 digits (<code class='w3-codespan'>g</code> flag)</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>match()</code> to store the phone numbers in <code class='w3-codespan'>numbers</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>test()</code> to check if <code class='w3-codespan'>text</code> starts with <strong>\"call\"</strong> (any case). Store the result in <code class='w3-codespan'>startsWithCall</code></li>" +
        "<li style='margin-top:8px'>Store in <code class='w3-codespan'>hidden</code> the text with each digit replaced by <strong>\"#\"</strong>, using <code class='w3-codespan'>replace()</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>555-1234,555-9876<br>true<br>Call ###-#### or ###-#### today.</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Find the Phone Numbers</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const text = \"Call 555-1234 or 555-9876 today.\";\n" +
        "\n" +
        "// Step 1: a global pattern for phone numbers\n" +
        "\n" +
        "// Step 2: find all phone numbers\n" +
        "\n" +
        "// Step 3: does the text start with \"call\"?\n" +
        "\n" +
        "// Step 4: hide the digits\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = numbers + \"<br>\" + startsWithCall + \"<br>\" + hidden;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Find the Phone Numbers</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const text = \"Call 555-1234 or 555-9876 today.\";\n" +
        "\n" +
        "// Step 1: a global pattern for phone numbers\n" +
        "const phone = /\\d{3}-\\d{4}/g;\n" +
        "\n" +
        "// Step 2: find all phone numbers\n" +
        "let numbers = text.match(phone);\n" +
        "\n" +
        "// Step 3: does the text start with \"call\"?\n" +
        "let startsWithCall = /^call/i.test(text);\n" +
        "\n" +
        "// Step 4: hide the digits\n" +
        "let hidden = text.replace(/\\d/g, \"#\");\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = numbers + \"<br>\" + startsWithCall + \"<br>\" + hidden;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasPhone", label: "Create the pattern <code class=\"w3-codespan\">phone</code> with the <code class=\"w3-codespan\">g</code> flag", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+phone\\s*=\\s*(?:\\/(?:\\\\b)?(?:(?:\\\\d|\\[0-9\\]|\\[\\\\d\\])\\{3\\}|(?:\\\\d|\\[0-9\\]|\\[\\\\d\\]){3})\\\\?-(?:(?:\\\\d|\\[0-9\\]|\\[\\\\d\\])\\{4\\}|(?:\\\\d|\\[0-9\\]|\\[\\\\d\\]){4})(?:\\\\b)?\\/[a-z]*g|new\\s+RegExp\\s*\\(\\s*([\"'`])(?:\\\\\\\\b)?(?:(?:\\\\\\\\d|\\[0-9\\])\\{3\\}|(?:\\\\\\\\d|\\[0-9\\]){3})-(?:(?:\\\\\\\\d|\\[0-9\\])\\{4\\}|(?:\\\\\\\\d|\\[0-9\\]){4})(?:\\\\\\\\b)?\\1\\s*,\\s*([\"'`])[a-z]*g[a-z]*\\2\\s*\\))", flags: "m", linePattern: "\\b(?:const|let)\\s+phone\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasMatch", label: "Store the matches in <code class=\"w3-codespan\">numbers</code> with <code class=\"w3-codespan\">match()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+numbers\\s*=\\s*text\\.match\\s*\\(\\s*phone\\s*\\)", flags: "m", linePattern: "\\bnumbers\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasTest", label: "Store the <code class=\"w3-codespan\">test()</code> result in <code class=\"w3-codespan\">startsWithCall</code>", pattern: "^(?=[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*(?:\\/\\^(?:call|Call|CALL)\\/[a-z]*i[a-z]*|new\\s+RegExp\\s*\\(\\s*(?:[\"'`])\\^call[\"'`]\\s*,\\s*[\"'`][a-z]*i[a-z]*[\"'`]\\s*\\)))[\\s\\S]*\\n(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+startsWithCall\\s*=\\s*(?:\\/\\^(?:call|Call|CALL)\\/[a-z]*i[a-z]*|new\\s+RegExp\\s*\\(\\s*(?:[\"'`])\\^call[\"'`]\\s*,\\s*[\"'`][a-z]*i[a-z]*[\"'`]\\s*\\)|[A-Za-z_$][\\w$]*)\\.test\\s*\\(\\s*text\\s*\\)", flags: "", linePattern: "\\bstartsWithCall\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasReplace", label: "Store the text with <strong>#</strong> for each digit in <code class=\"w3-codespan\">hidden</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+(?:hidden\\s*=\\s*text\\.replace(?:All)?\\s*\\(\\s*(?:\\/(?:\\\\d|\\[0-9\\]|\\[\\\\d\\])\\/[a-z]*g[a-z]*|new\\s+RegExp\\s*\\(\\s*([\"'`])(?:\\\\\\\\d|\\[0-9\\])\\1\\s*,\\s*([\"'`])[a-z]*g[a-z]*\\2\\s*\\))\\s*,\\s*([\"'`])#\\3\\s*\\)|(?!hidden\\b)([A-Za-z_$][\\w$]*)\\s*=\\s*(?:\\/(?:\\\\d|\\[0-9\\]|\\[\\\\d\\])\\/[a-z]*g[a-z]*|new\\s+RegExp\\s*\\(\\s*([\"'`])(?:\\\\\\\\d|\\[0-9\\])\\5\\s*,\\s*([\"'`])[a-z]*g[a-z]*\\6\\s*\\))[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\b(?:const|let)\\s+hidden\\s*=\\s*text\\.replace(?:All)?\\s*\\(\\s*\\4\\s*,\\s*([\"'`])#\\7\\s*\\))", flags: "m", linePattern: "\\bhidden\\s*=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\btext\\.test\\s*\\(", flags: "", msg: "<code class='w3-codespan'>test()</code> is a RegExp method, not a string method. Write the pattern first, then <code class='w3-codespan'>.test(text)</code>." },
        { pattern: "(?:=|\\()\\s*[\"'`]\\/[^\\n]*\\/[a-z]*[\"'`]", flags: "", msg: "A regular expression is written between slashes, without quotes. Write <code class='w3-codespan'>/\\d/g</code>, not <code class='w3-codespan'>\"/\\d/g\"</code>." },
        { pattern: "\\bphone\\s*=\\s*\\/[^\\n]*\\/(?![a-z]*g)[a-z]*\\s*(?:;|$)", flags: "m", msg: "Add the <code class='w3-codespan'>g</code> flag after the last slash. Without it, <code class='w3-codespan'>match()</code> finds only the first phone number." },
        { pattern: "\\/\\^?[Cc]all\\/(?![a-z]*i)[a-z]*\\.test\\s*\\(", flags: "", msg: "Add the <code class='w3-codespan'>i</code> flag after the last slash, so the test ignores upper and lower case." }
      ]
    }
  ]
};
