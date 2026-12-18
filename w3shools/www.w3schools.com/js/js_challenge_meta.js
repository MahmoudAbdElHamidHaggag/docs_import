window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "meta_proxy_reflect",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Wrap <code class='w3-codespan'>user</code> in a <code class='w3-codespan'>new Proxy()</code> named <code class='w3-codespan'>proxy</code>, with a <code class='w3-codespan'>set</code> trap</li>" +
        "<li style='margin-top:8px'>In the trap, add the property, the value and a <code class='w3-codespan'>&lt;br&gt;</code> to <code class='w3-codespan'>text</code></li>" +
        "<li style='margin-top:8px'>Then return <code class='w3-codespan'>Reflect.set()</code> to save the change in <code class='w3-codespan'>user</code></li>" +
        "<li style='margin-top:8px'>Through the proxy, set name to <strong>\"John\"</strong> and age to <strong>41</strong></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show:<br><strong>name: John<br>age: 41<br>user.name is John</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Proxy and Reflect</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const user = {name: \"Jan\", age: 40};\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Steps 1-3: a Proxy with a set trap\n" +
        "\n" +
        "// Step 4: change two properties through the proxy\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = text + \"user.name is \" + Reflect.get(user, \"name\");\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Proxy and Reflect</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script>\n" +
        "const user = {name: \"Jan\", age: 40};\n" +
        "let text = \"\";\n" +
        "\n" +
        "// Steps 1-3: a Proxy with a set trap\n" +
        "const proxy = new Proxy(user, {\n" +
        "  set(target, property, value) {\n" +
        "    text += property + \": \" + value + \"<br>\";\n" +
        "    return Reflect.set(target, property, value);\n" +
        "  }\n" +
        "});\n" +
        "\n" +
        "// Step 4: change two properties through the proxy\n" +
        "proxy.name = \"John\";\n" +
        "proxy.age = 41;\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = text + \"user.name is \" + Reflect.get(user, \"name\");\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasProxy", label: "Create <code class=\"w3-codespan\">proxy</code> with <code class=\"w3-codespan\">new Proxy(user, ...)</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bproxy\\s*=\\s*new\\s+Proxy\\s*\\(\\s*user\\s*,", flags: "m", linePattern: "\\bnew\\s+Proxy\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasSetTrap", label: "Add a <code class=\"w3-codespan\">set</code> trap", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:^|[{,\\s])set\\s*(?::\\s*(?:function\\s*)?)?\\s*\\(\\s*[\\w$]+\\s*,\\s*[\\w$]+\\s*,\\s*[\\w$]+\\s*(?:,\\s*[\\w$]+\\s*)?\\)", flags: "m", linePattern: "(?:^|[{,\\s])set\\s*(?::|\\()", lineFlags: "", noInline: true },
        { type: "regex", id: "hasText", label: "Add the property, the value and a <code class=\"w3-codespan\">&lt;br&gt;</code> to <code class=\"w3-codespan\">text</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\btext\\s*(?:\\+=|=\\s*text\\s*\\+)[^;]*?<br\\s*\\/?>", flags: "m", linePattern: "\\btext\\s*(?:\\+=|=\\s*text\\b)", lineFlags: "", noInline: true },
        { type: "regex", id: "hasReflectSet", label: "Save the change with <code class=\"w3-codespan\">Reflect.set()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bReflect\\.set\\s*\\(\\s*(?:[\\w$]+\\s*,\\s*[\\w$]+\\s*,\\s*[\\w$]+\\s*(?:,\\s*[\\w$]+\\s*)?|\\.\\.\\.arguments\\s*)\\)", flags: "m", linePattern: "\\bReflect\\.set\\s*\\(", lineFlags: "", noInline: true },
        { type: "regex", id: "hasChanges", label: "Set name and age through the proxy", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bproxy(?:\\.name|\\[\\s*[\"'`]name[\"'`]\\s*\\])\\s*=\\s*[\"'`]John[\"'`])(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bproxy(?:\\.age|\\[\\s*[\"'`]age[\"'`]\\s*\\])\\s*=\\s*41\\b)", flags: "m", linePattern: "\\bproxy(?:\\.|\\[)", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "^(?![\\s\\S]*\\bReflect\\.set\\s*\\()[\\s\\S]*\\b(?:return\\s+target\\s*\\[|target\\s*\\[\\s*[\\w$]+\\s*\\]\\s*=(?!=))", flags: "", msg: "Use <code class='w3-codespan'>return Reflect.set(target, property, value)</code>. It saves the new value in <code class='w3-codespan'>user</code> and returns <code class='w3-codespan'>true</code>." },
        { pattern: "\\buser\\.(?:name|age)\\s*=(?!=)", flags: "", msg: "Change the properties through <code class='w3-codespan'>proxy</code>, not <code class='w3-codespan'>user</code>. Only changes made through the proxy run the set trap." },
        { pattern: "\\bnew\\s+proxy\\s*\\(|\\breflect\\.|\\bReflect\\.(?:Set|Get)\\s*\\(", flags: "", msg: "JavaScript is case-sensitive. Write <code class='w3-codespan'>new Proxy()</code>, <code class='w3-codespan'>Reflect.set()</code> and <code class='w3-codespan'>Reflect.get()</code>." },
        { pattern: "\\bReflect\\.set\\s*\\(\\s*[\\w$]+\\s*,\\s*[\\w$]+\\s*\\)", flags: "", msg: "Pass all three arguments: <code class='w3-codespan'>Reflect.set(target, property, value)</code>." }
      ]
    }
  ]
};
