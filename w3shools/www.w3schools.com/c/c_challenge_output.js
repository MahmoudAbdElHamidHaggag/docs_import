window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "output",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use one <code class='w3-codespan'>printf</code> to print <strong>Hello World!</strong> followed by a new line</li>" +
        "<li style='margin-top:8px'>Use another <code class='w3-codespan'>printf</code> to print <strong>I am learning C.</strong></li>" +
        "</ol>" + 
        "<p><b>Note:</b> Remember to end a statement with semicolon.",
      starter:
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  // 1) Print \"Hello World!\" with a new line\n" +
        "  // 2) Print \"I am learning C.\"\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <stdio.h>\n\nint main() {\n" +
        "  printf(\"Hello World!\\n\");\n" +
        "  printf(\"I am learning C.\");\n\n" +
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
          id: "printHello",
          label: "Use <code class='w3-codespan'>printf</code> to output \"Hello World!\" with a new line (<code class='w3-codespan'>\\n</code>)",
          pattern:
            "printf\\s*\\(\\s*\"\\s*Hello\\s+World!?\\s*\\\\n\\s*\"\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printLearning",
          label: "Use another <code class='w3-codespan'>printf</code> to output \"I am learning C.\"",
          pattern:
            "printf\\s*\\(\\s*\"\\s*I\\s+am\\s+learning\\s+C\\.?\\s*(?:\\\\n\\s*)?\"\\s*\\)\\s*;",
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
},

      ]
    }
  ]
};
