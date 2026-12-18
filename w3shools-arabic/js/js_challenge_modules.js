window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "modules_import",
      intro:
        "The <code class='w3-codespan'>&lt;script type=\"importmap\"&gt;</code> maps the name <strong>\"math\"</strong> to a small module with the named exports <code class='w3-codespan'>PI</code>, <code class='w3-codespan'>add</code> and <code class='w3-codespan'>multiply</code>, and the default export <code class='w3-codespan'>square</code>.<br><br>" +
        "Inside the <code class='w3-codespan'>&lt;script type=\"module\"&gt;</code> element, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Import <code class='w3-codespan'>add</code> and <code class='w3-codespan'>PI</code> from <strong>\"math\"</strong></li>" +
        "<li style='margin-top:8px'>Import the default export as <code class='w3-codespan'>square</code></li>" +
        "<li style='margin-top:8px'>Import all exports into a namespace object named <code class='w3-codespan'>math</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The page should show: <strong>5 16 6.28</strong></p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>My First Module Imports</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script type=\"importmap\">\n" +
        "{\n" +
        "  \"imports\": {\n" +
        "    \"math\": \"data:text/javascript,export const PI = 3.14; export function add(a, b) { return a + b; } export function multiply(a, b) { return a * b; } export default function square(x) { return x * x; }\"\n" +
        "  }\n" +
        "}\n" +
        "</script>\n" +
        "\n" +
        "<script type=\"module\">\n" +
        "// Step 1: import add and PI\n" +
        "\n" +
        "// Step 2: import the default export as square\n" +
        "\n" +
        "// Step 3: import everything as math\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = add(2, 3) + \" \" + square(4) + \" \" + math.multiply(PI, 2);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h2>My First Module Imports</h2>\n" +
        "<p id=\"demo\"></p>\n" +
        "\n" +
        "<script type=\"importmap\">\n" +
        "{\n" +
        "  \"imports\": {\n" +
        "    \"math\": \"data:text/javascript,export const PI = 3.14; export function add(a, b) { return a + b; } export function multiply(a, b) { return a * b; } export default function square(x) { return x * x; }\"\n" +
        "  }\n" +
        "}\n" +
        "</script>\n" +
        "\n" +
        "<script type=\"module\">\n" +
        "// Step 1: import add and PI\n" +
        "import { add, PI } from \"math\";\n" +
        "\n" +
        "// Step 2: import the default export as square\n" +
        "import square from \"math\";\n" +
        "\n" +
        "// Step 3: import everything as math\n" +
        "import * as math from \"math\";\n" +
        "\n" +
        "document.getElementById(\"demo\").innerHTML = add(2, 3) + \" \" + square(4) + \" \" + math.multiply(PI, 2);\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasNamedImport", label: "Import <code class=\"w3-codespan\">add</code> and <code class=\"w3-codespan\">PI</code> from <strong>\"math\"</strong>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bimport\\s*(?:[\\w$]+\\s*,\\s*)?\\{(?=[^}]*\\badd\\b)(?=[^}]*\\bPI\\b)[^}]*\\}\\s*from\\s*([\"'])math\\1", flags: "m", linePattern: "\\bimport\\b[^\\n]*\\{|^\\s*(?:add|PI)\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasDefaultImport", label: "Import the default export as <code class=\"w3-codespan\">square</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bimport\\s*(?:square\\s*(?:,\\s*(?:\\{[^}]*\\}|\\*\\s*as\\s+[\\w$]+)\\s*)?|\\{[^}]*\\bdefault\\s+as\\s+square\\b[^}]*\\}\\s*)from\\s*([\"'])math\\1", flags: "m", linePattern: "\\bimport\\s+square\\b|\\bdefault\\s+as\\s+square\\b", lineFlags: "", noInline: true },
        { type: "regex", id: "hasNamespaceImport", label: "Import all exports as <code class=\"w3-codespan\">math</code>", pattern: "^(?:(?!\\/\\/)[^\\n])*\\bimport\\s*(?:[\\w$]+\\s*,\\s*)?\\*\\s*as\\s+math\\s+from\\s*([\"'])math\\1", flags: "m", linePattern: "\\*\\s*as\\s+math\\b", lineFlags: "", noInline: true }
      ],
      commonMistakes: [
        { pattern: "\\bimport\\s*\\{(?:(?!\\bdefault\\s+as\\b)[^}])*\\bsquare\\b[^}]*\\}", flags: "", msg: "<code class='w3-codespan'>square</code> is the default export, so import it without curly braces: <code class='w3-codespan'>import square from \"math\";</code>" },
        { pattern: "\\bfrom\\s*[\"'](?:\\.{1,2}\\/|\\/)?math\\.js[\"']|\\bfrom\\s*[\"']\\.{1,2}\\/math[\"']", flags: "", msg: "Use the bare name <code class='w3-codespan'>\"math\"</code> from the import map, not a file path like <code class='w3-codespan'>\"./math.js\"</code>." },
        { pattern: "\\bimport\\s*\\*\\s*(?:from\\b|math\\b)", flags: "", msg: "A namespace import needs <code class='w3-codespan'>as</code> and a name: <code class='w3-codespan'>import * as math from \"math\";</code>" },
        { pattern: "\\bfrom\\s+math\\b", flags: "", msg: "The module name is a string. Put it in quotes: <code class='w3-codespan'>from \"math\"</code>." }
      ]
    }
  ]
};
