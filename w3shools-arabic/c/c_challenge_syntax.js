window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "syntax",
      intro:
        "Use the editor to complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>main()</code> function</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>printf</code> to print <strong>Hello, C!</strong></li>" +
        "<li style='margin-top:8px'>End the program with <code class='w3-codespan'>return 0;</code></li>" +
        "</ol>" +
        "<p><b>Note:</b> Remember curly braces and semicolons.</p>",

      starter:
        "#include <stdio.h>\n\n" +
        "// 1) Write the main() function here\n" +
        "// 2) Use printf() to print \"Hello, C!\"\n" +
        "// 3) End the program with return 0;\n",
        
      solution:
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  printf(\"Hello, C!\");\n" +
        "  return 0;\n" +
        "}\n",

      requirements: [
        {
          type: "regex",
          id: "hasInclude",
          label: "Include <code class='w3-codespan'>stdio.h</code>",
          pattern: "^\\s*#\\s*include\\s*<\\s*stdio\\.h\\s*>",
          flags: "m",
          linePattern: "^\\s*#\\s*include\\s*<\\s*stdio\\.h\\s*>\\s*(?:(//.*)?)\\s*$",
          lineFlags: "m"
        },

        {
          type: "regex",
          id: "hasMain",
          label: "Have <code class='w3-codespan'>int main()</code>",
          pattern: "\\bint\\s+main\\s*\\(\\s*(?:void\\s*)?\\)\\s*\\{",
          flags: ""
        },

        {
          type: "regex",
          id: "hasPrintf",
          label: "Print \"Hello, C!\" using one <code class='w3-codespan'>printf</code> function",
          pattern:
            "\\bprintf\\s*\\(\\s*\"\\s*Hello,\\s*C!?\\s*(?:\\\\n\\s*)?\"\\s*\\)\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "hasReturn0",
          label: "End with <code class='w3-codespan'>return 0;</code>",
          pattern: "^(?:(?!\\/\\/)[^\\n])*\\breturn\\s+0\\s*;",
          flags: "m"
        },

        {
          type: "regex",
          id: "endsWithBrace",
          label: "End with a closing <code class='w3-codespan'>}</code>",
          pattern: "\\}\\s*(?:\\/\\/[^\\n]*\\s*|\\/\\*[\\s\\S]*?\\*\\/\\s*)*$",
          flags: ""
        }
      ]
    }
  ]
};
