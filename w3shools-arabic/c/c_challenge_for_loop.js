// c_for_loop_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "for_loop",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare <code class='w3-codespan'>int i</code> (either before the loop or inside the <code class='w3-codespan'>for</code>)</li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>for</code> loop, and:</li>" +
        "<ul style='margin-top:8px;margin-left:-20px!important'>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>i = 1</code></li>" +
        "<li style='margin-top:8px'>Run the loop while <code class='w3-codespan'>i <= 5</code></li>" +
        "<li style='margin-top:8px'>Increase <code class='w3-codespan'>i</code> using <code class='w3-codespan'>i++</code></li>" +
        "<li style='margin-top:8px'>Inside the loop, print <code class='w3-codespan'>i</code> using the correct format specifier</li>" +
        "</ul></ol><br>",

      starter:
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  // Write the for loop here\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  int i;\n\n" +
        "  for (i = 1; i <= 5; i++) {\n" +
        "    printf(\"%d\\n\", i);\n" +
        "  }\n\n" +
        "  return 0;\n" +
        "}\n",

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
          id: "hasI",
          label: "Declare <code class='w3-codespan'>int i</code> (before the loop or inside the <code class='w3-codespan'>for</code> loop)",
          pattern:
            "(?:\\bint\\s+i\\s*(?:=\\s*[-]?\\d+\\s*)?;)" +
            "|" +
            "(?:\\bfor\\s*\\(\\s*int\\s+i\\s*=\\s*1\\s*;)",
          flags: ""
        },

        {
          type: "regex",
          id: "forLoop",
          label: "Use: <code class='w3-codespan'>for (int i = 1; i <= 5; i++)</code>",
          pattern:
            "\\bfor\\s*\\(\\s*(?:int\\s+)?i\\s*=\\s*1\\s*;\\s*i\\s*<=\\s*5\\s*;\\s*i\\s*\\+\\+\\s*\\)\\s*(?:\\{|\\S)",
          flags: ""
        },

        {
          type: "regex",
          id: "printI",
          label: "Print <code class='w3-codespan'>i</code> using <code class='w3-codespan'>printf</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*\\(*\\s*i\\s*\\)*\\s*\\)\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "closeForBlock",
          label: "Place the loop before <code class='w3-codespan'>return 0;</code>",
          pattern:
            "\\bfor\\s*\\([\\s\\S]*?\\)[\\s\\S]*?\\bprintf\\s*\\([\\s\\S]*?\\)\\s*;[\\s\\S]*?\\breturn\\s+0\\s*;",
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