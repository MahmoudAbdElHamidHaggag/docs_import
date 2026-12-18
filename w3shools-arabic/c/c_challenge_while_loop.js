window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "while_loop",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>i</code> and set it to <code class='w3-codespan'>1</code></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>while</code> loop to run as long as <code class='w3-codespan'>i</code> is less than or equal to <code class='w3-codespan'>5</code></li>" +
        "<li style='margin-top:8px'>Inside the loop, print the value of <code class='w3-codespan'>i</code> using the correct format specifier</li>" +
        "<li style='margin-top:8px'>Increase <code class='w3-codespan'>i</code> by <code class='w3-codespan'>1</code> in each loop</li>" +
        "</ol>",

      starter:
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  // 1) Write int i \n\n" +
        "  // 2) Write while here\n" +
        "  // 3) Print i inside the loop\n" +
        "  // 4) Increase i\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  int i = 1;\n\n" +
        "  while (i <= 5) {\n" +
        "    printf(\"%d\\n\", i);\n" +
        "    i++;\n" +
        "  }\n\n" +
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
          id: "declareI",
          label: "Declare <code class='w3-codespan'>int i</code>",
          pattern: "\\bint\\b\\s+[^;\\n]*\\bi\\b\\s*(?:=|,|;)",
          flags: ""
        },

        {
          type: "regex",
          id: "assignI",
          label: "Set <code class='w3-codespan'>i</code> to <code class='w3-codespan'>1</code>",
          pattern:
            "(?:" +
              "\\bint\\b\\s+[^;\\n]*\\bi\\b\\s*=\\s*1\\s*(?:,|;)" +
            "|" +
              "\\bi\\s*=\\s*1\\s*;" +
            ")",
          flags: ""
        },

        {
          type: "regex",
          id: "whileCondition",
          label: "Use <code class='w3-codespan'>while</code> with <code class='w3-codespan'>i <= 5</code>",
          pattern:
            "\\bwhile\\s*\\(\\s*(?:" +
              "i\\s*<=\\s*5" +
            "|" +
              "i\\s*<\\s*6" +
            "|" +
              "5\\s*>=\\s*i" +
            "|" +
              "6\\s*>\\s*i" +
            ")\\s*\\)\\s*(?:\\{|\\S)",
          flags: "",

          linePattern:
            "^\\s*while\\s*\\(\\s*(?:" +
              "i\\s*<=\\s*5" +
            "|" +
              "i\\s*<\\s*6" +
            "|" +
              "5\\s*>=\\s*i" +
            "|" +
              "6\\s*>\\s*i" +
            ")\\s*\\)\\s*(?:\\{\\s*)?(?:(//.*)?)\\s*$",
          lineFlags: "m"
        },

        {
          type: "regex",
          id: "printI",
          label: "Print <code class='w3-codespan'>i</code> using <code class='w3-codespan'>printf</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*" +
            "\\(*\\s*(?:\\bi\\b|\\bi\\s*\\+\\+|\\+\\+\\s*i)\\s*\\)*\\s*" +
            "\\)\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "incrementI",
          label: "Increase <code class='w3-codespan'>i</code> by <code class='w3-codespan'>1</code>",
          pattern:
            "(?:" +
              "\\(*\\s*(?:\\bi\\s*\\+\\+|\\+\\+\\s*i)\\s*\\)*\\s*;" +
            "|" +
              "\\bi\\s*\\+=\\s*1\\s*;" +
            "|" +
              "\\bi\\s*=\\s*i\\s*\\+\\s*1\\s*;" +
            "|" +
              "printf\\s*\\([\\s\\S]*?\\,\\s*\\(*\\s*(?:\\bi\\s*\\+\\+|\\+\\+\\s*i)\\s*\\)*\\s*\\)\\s*;" +
            ")",
          flags: ""
        },

        {
          type: "regex",
          id: "whileBeforeReturn",
          label: "Place the loop before <code class='w3-codespan'>return 0;</code>",
          pattern: "\\bwhile\\b[\\s\\S]*?\\breturn\\s+0\\s*;",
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