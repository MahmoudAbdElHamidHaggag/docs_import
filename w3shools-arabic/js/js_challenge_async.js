window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "async_kitchen",
      intro:
        "Inside the <code class='w3-codespan'>&lt;script&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Inside the Promise, use <code class='w3-codespan'>setTimeout()</code> to call <code class='w3-codespan'>resolve(food + \" is ready\")</code> after <code class='w3-codespan'>ms</code> milliseconds</li>" +
        "<li style='margin-top:8px'>Make <code class='w3-codespan'>serve()</code> an <code class='w3-codespan'>async</code> function</li>" +
        "<li style='margin-top:8px'>In <code class='w3-codespan'>serve()</code>, cook <strong>\"Pizza\"</strong> (300 ms) and <strong>\"Salad\"</strong> (100 ms) with <code class='w3-codespan'>await Promise.all()</code>. Store the result in <code class='w3-codespan'>dishes</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>Pizza is ready, Salad is ready</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Async Kitchen</h2>\n" +
        "<p id=\"demo\">Cooking...</p>\n" +
        "\n" +
        "<script>\n" +
        "function cook(food, ms) {\n" +
        "  return new Promise(function(resolve) {\n" +
        "    // Step 1: resolve after ms milliseconds\n" +
        "\n" +
        "  });\n" +
        "}\n" +
        "\n" +
        "// Step 2: make serve() async\n" +
        "function serve() {\n" +
        "  // Step 3: cook both dishes at the same time\n" +
        "\n" +
        "  document.getElementById(\"demo\").innerHTML = dishes.join(\", \");\n" +
        "}\n" +
        "\n" +
        "serve();\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Async Kitchen</h2>\n" +
        "<p id=\"demo\">Cooking...</p>\n" +
        "\n" +
        "<script>\n" +
        "function cook(food, ms) {\n" +
        "  return new Promise(function(resolve) {\n" +
        "    // Step 1: resolve after ms milliseconds\n" +
        "    setTimeout(function() {\n" +
        "      resolve(food + \" is ready\");\n" +
        "    }, ms);\n" +
        "  });\n" +
        "}\n" +
        "\n" +
        "// Step 2: make serve() async\n" +
        "async function serve() {\n" +
        "  // Step 3: cook both dishes at the same time\n" +
        "  const dishes = await Promise.all([cook(\"Pizza\", 300), cook(\"Salad\", 100)]);\n" +
        "  document.getElementById(\"demo\").innerHTML = dishes.join(\", \");\n" +
        "}\n" +
        "\n" +
        "serve();\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasTimeoutResolve", label: "Resolve after <code class=\"w3-codespan\">ms</code> with <code class=\"w3-codespan\">setTimeout()</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bsetTimeout\\s*\\(\\s*(?:resolve\\s*,\\s*ms\\s*,\\s*(?:food\\s*\\+\\s*[\"'`] is ready[\"'`]|`\\$\\{\\s*food\\s*\\} is ready`)\\s*\\)|(?:function\\s*\\(\\s*\\)\\s*\\{|\\(\\s*\\)\\s*=>\\s*\\{?)\\s*resolve\\s*\\(\\s*(?:food\\s*\\+\\s*[\"'`] is ready[\"'`]|`\\$\\{\\s*food\\s*\\} is ready`)\\s*\\)\\s*;?\\s*\\}?\\s*,\\s*ms\\s*\\))", flags: "m", linePattern: "\\bsetTimeout\\s*\\(|\\bresolve\\s*\\(|,\\s*ms\\s*\\)", lineFlags: "", noInline: true },
        { type: "regex", id: "hasAsync", label: "Make <code class=\"w3-codespan\">serve()</code> an <code class=\"w3-codespan\">async</code> function", pattern: "^(?:(?!\\/\\/)[^\\n])*(?:\\basync\\s+function\\s+serve\\s*\\(|\\bserve\\s*=\\s*async\\b)", flags: "m", linePattern: "\\basync\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasPromiseAll", label: "Cook both dishes with <code class=\"w3-codespan\">await Promise.all()</code>", pattern: "^(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bawait\\s+Promise\\.all\\s*\\(\\s*\\[)(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bcook\\s*\\(\\s*[\"'`]Pizza[\"'`]\\s*,\\s*300\\s*\\))(?=[\\s\\S]*^(?:(?!\\/\\/)[^\\n])*\\bcook\\s*\\(\\s*[\"'`]Salad[\"'`]\\s*,\\s*100\\s*\\))", flags: "m", linePattern: "\\bawait\\s+Promise\\.all\\b|\\bcook\\s*\\(", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bPromise\\.all\\s*\\(\\s*cook\\s*\\(", flags: "", msg: "<code class='w3-codespan'>Promise.all()</code> takes an array. Put the two <code class='w3-codespan'>cook()</code> calls inside <code class='w3-codespan'>[ ]</code>." },
        { pattern: "=\\s*Promise\\.all\\b", flags: "", msg: "Add <code class='w3-codespan'>await</code> before <code class='w3-codespan'>Promise.all()</code>. Without it, you get a Promise, not the results." },
        { pattern: "\\bsetTimeout\\s*\\(\\s*resolve\\s*\\(", flags: "", msg: "This calls <code class='w3-codespan'>resolve()</code> right away. Pass a function to <code class='w3-codespan'>setTimeout()</code>: <code class='w3-codespan'>setTimeout(function() { resolve(...); }, ms)</code>." },
        { pattern: "^(?:(?!async)[^\\n])*\\bfunction\\s+serve\\s*\\([\\s\\S]*\\bawait\\b", flags: "m", msg: "<code class='w3-codespan'>await</code> only works inside an async function. Write <code class='w3-codespan'>async function serve()</code>." }
      ]
    }
  ]
};
