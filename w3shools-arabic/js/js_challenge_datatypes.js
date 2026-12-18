window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "datatypes_convert_age",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use destructuring to unpack <code class='w3-codespan'>firstName</code> and <code class='w3-codespan'>age</code> from <code class='w3-codespan'>person</code></li>" +
        "<li style='margin-top:8px'>Convert <code class='w3-codespan'>age</code> (a string) to a number and add <strong>1</strong>. Store it in <code class='w3-codespan'>nextAge</code></li>" +
        "<li style='margin-top:8px'>Store the type of <code class='w3-codespan'>nextAge</code> in <code class='w3-codespan'>type</code>, using <code class='w3-codespan'>typeof</code></li>" +
        "<li style='margin-top:8px'>Add <strong>1</strong> to <code class='w3-codespan'>age</code> without converting it. Store it in <code class='w3-codespan'>wrong</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>John<br>51<br>number<br>501</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Data Types</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const person = {firstName: \"John\", age: \"50\"};\n" +
        "\n" +
        "// Step 1: unpack firstName and age\n" +
        "\n" +
        "// Step 2: convert age, then add 1\n" +
        "\n" +
        "// Step 3: find the type of nextAge\n" +
        "\n" +
        "// Step 4: add 1 without converting\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = firstName + \"<br>\" + nextAge + \"<br>\" + type + \"<br>\" + wrong;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>JavaScript Data Types</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const person = {firstName: \"John\", age: \"50\"};\n" +
        "\n" +
        "// Step 1: unpack firstName and age\n" +
        "let {firstName, age} = person;\n" +
        "\n" +
        "// Step 2: convert age, then add 1\n" +
        "let nextAge = Number(age) + 1;\n" +
        "\n" +
        "// Step 3: find the type of nextAge\n" +
        "let type = typeof nextAge;\n" +
        "\n" +
        "// Step 4: add 1 without converting\n" +
        "let wrong = age + 1;\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = firstName + \"<br>\" + nextAge + \"<br>\" + type + \"<br>\" + wrong;\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasDestructure", label: "Unpack <code class=\"w3-codespan\">firstName</code> and <code class=\"w3-codespan\">age</code> with destructuring", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:let|const)\\s*\\{\\s*(?:firstName\\s*,\\s*age|age\\s*,\\s*firstName)\\s*,?\\s*\\}\\s*=\\s*person\\b", flags: "m", linePattern: "\\b(?:let|const)\\s*\\{|\\}\\s*=\\s*person\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasNumber", label: "Convert <code class=\"w3-codespan\">age</code> and add 1 in <code class=\"w3-codespan\">nextAge</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:(?:let|const)\\s+(?:nextAge\\s*=\\s*(?:(?:(?:Number|parseInt|parseFloat)\\s*\\(\\s*age\\s*(?:,\\s*10\\s*)?\\)|\\+\\s*age\\b|\\(\\s*\\+\\s*age\\s*\\))\\s*\\+\\s*1\\b|1\\s*\\+\\s*(?:(?:Number|parseInt|parseFloat)\\s*\\(\\s*age\\s*(?:,\\s*10\\s*)?\\)|\\+\\s*age\\b|\\(\\s*\\+\\s*age\\s*\\)))|(?!nextAge\\b)([A-Za-z_$][\\w$]*)\\s*=\\s*(?:(?:Number|parseInt|parseFloat)\\s*\\(\\s*age\\s*(?:,\\s*10\\s*)?\\)|\\+\\s*age\\b)\\s*;?[ \\t]*(?:\\/\\/[^\\n]*)?$[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\b(?:let|const)\\s+nextAge\\s*=\\s*(?:\\1\\s*\\+\\s*1\\b|1\\s*\\+\\s*\\1\\b))|let\\s+nextAge\\s*=\\s*(?:(?:Number|parseInt|parseFloat)\\s*\\(\\s*age\\s*(?:,\\s*10\\s*)?\\)|\\+\\s*age\\b)\\s*;?[ \\t]*(?:\\/\\/[^\\n]*)?$[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*(?:\\bnextAge\\s*(?:\\+\\+|\\+=\\s*1\\b|=\\s*(?:nextAge\\s*\\+\\s*1\\b|1\\s*\\+\\s*nextAge\\b))|\\+\\+\\s*nextAge\\b))", flags: "m", linePattern: "\\bnextAge\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasTypeof", label: "Store <code class=\"w3-codespan\">typeof nextAge</code> in <code class=\"w3-codespan\">type</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:let|const)\\s+type\\s*=\\s*typeof(?:\\s+|\\s*\\(\\s*)nextAge\\b", flags: "m", linePattern: "\\btype\\s*=", lineFlags: "", noInline: true },
        { type: "regex", id: "hasCoercion", label: "Store <code class=\"w3-codespan\">age</code> plus 1 in <code class=\"w3-codespan\">wrong</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\b(?:(?:let|const)\\s+wrong\\s*=\\s*age\\s*\\+\\s*1\\b|let\\s+wrong\\s*=\\s*age\\s*;?[ \\t]*(?:\\/\\/[^\\n]*)?$[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bwrong\\s*(?:\\+=\\s*1\\b|=\\s*wrong\\s*\\+\\s*1\\b))", flags: "m", linePattern: "\\bwrong\\s*=", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bnextAge\\s*=\\s*age\\s*\\+", flags: "", msg: "<code class='w3-codespan'>age</code> is a string, so adding 1 gives <code class='w3-codespan'>\"501\"</code>. Convert it first, for example with <code class='w3-codespan'>Number()</code>." },
        { pattern: "(?:Number|parseInt|parseFloat)\\s*\\(\\s*[\"'`]age[\"'`]", flags: "", msg: "<code class='w3-codespan'>age</code> is a variable. Write it without quotes." },
        { pattern: "typeof\\s*\\(?\\s*[\"'`]nextAge", flags: "", msg: "Do not put quotes around the variable name. <code class='w3-codespan'>typeof \"nextAge\"</code> is always <code class='w3-codespan'>\"string\"</code>." },
        { pattern: "\\b(?:let|const|var)\\s*\\[\\s*(?:firstName|age)\\b", flags: "", msg: "Objects are unpacked with curly braces <code class='w3-codespan'>{ }</code>. Square brackets are for arrays." }
      ]
    }
  ]
};
