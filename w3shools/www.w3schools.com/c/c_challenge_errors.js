// c_errors_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "errors_fix",
      intro:
        "The code in the editor has several errors and will not run." +
        "<br><br>Fix it by completing these steps:<br>" +
        "<ol style='margin:12px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add the missing semicolon after the variable declaration</li>" +
        "<li style='margin-top:8px'>Fix the <code class='w3-codespan'>printf()</code> line so it prints the value of <code class='w3-codespan'>myNum</code> instead of <code class='w3-codespan'>x</code></li>" +
        "<li style='margin-top:8px'>Make sure <code class='w3-codespan'>main()</code> ends with <code class='w3-codespan'>return 0;</code></li>" +
        "<li style='margin-top:8px'>Make sure the program ends with a closing <code class='w3-codespan'>}</code></li><br>" +
        "</ol>",

      starter:
        "#include <stdio.h>\n\nint main() {\n  int myNum = 5\n  printf(\"%d\", x);\n\n",

      solution:
        "#include <stdio.h>\n\nint main() {\n  int myNum = 5;\n  printf(\"%d\", myNum);\n\n  return 0;\n}\n",

      requirements: [
        {
          type: "regex",
          id: "hasInclude",
          label: "Include <code class='w3-codespan'>stdio.h</code>",
          pattern: "^\\s*#\\s*include\\s*<\\s*stdio\\.h\\s*>",
          flags: "m"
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
          id: "fixSemicolon",
          label: "Fix missing semicolon <code class='w3-codespan'>;</code>",
          pattern: "\\bint\\s+myNum\\s*=\\s*5\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "fixPrintfVar",
          label: "Print <code class='w3-codespan'>myNum</code> using <code class='w3-codespan'>%d</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%d(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*myNum\\s*\\)\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "return0",
          label: "End with <code class='w3-codespan'>return 0;</code>",
          pattern: "\\breturn\\s+0\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "endsWithBrace",
          label: "End with a closing <code class='w3-codespan'>}</code>",
          pattern: "\\}\\s*$",
          flags: ""
        }
      ]
    }
  ]
};