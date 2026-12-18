window.CHALLENGE_DATA = {
challenges: [
{
id: "conditions",
intro:
"Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
"<ol style='margin:8px 0 0 18px;padding:0'>" +
"<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>age</code> and assign it a value</li>" +
"<li style='margin-top:8px'>Use an <code class='w3-codespan'>if</code> statement with the <code class='w3-codespan'>>=</code> operator to check if <code class='w3-codespan'>age</code> is 18 or older</li>" +
"<li style='margin-top:8px'>If the condition is true, print <code class='w3-codespan'>Allowed</code></li>" +
"<li style='margin-top:8px'>Otherwise, print <code class='w3-codespan'>Not allowed</code></li>" +
"</ol>",
  starter:
    "#include <stdio.h>\n\n" +
    "int main() {\n" +
    "  // Write age here\n\n" +
    "  // Write an if statement that checks if age >= 18\n" +
    "  // If true, print \"Allowed\" inside the if block\n" +
    "  // Write an else statement\n" +
    "  // Inside the else block, print \"Not allowed\"\n\n" +
    "  return 0;\n" +
    "}\n",

  solution:
    "#include <stdio.h>\n\n" +
    "int main() {\n" +
    "  int age = 20;\n\n" +
    "  if (age >= 18) {\n" +
    "    printf(\"Allowed\");\n" +
    "  } else {\n" +
    "    printf(\"Not allowed\");\n" +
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
      id: "declaresAge",
      label: "Declare <code class='w3-codespan'>int age</code>",
      pattern: "\\bint\\b\\s+[^;\\n]*\\bage\\b\\s*(?:=|,|;)",
      flags: ""
    },

    {
      type: "regex",
      id: "assignsAge",
      label: "Assign a value to <code class='w3-codespan'>age</code>",
      pattern:
        "(?:" +
          "\\bint\\b\\s+[^;\\n]*\\bage\\b\\s*=\\s*-?\\d+\\s*(?:,|;)" +
        "|" +
          "\\bage\\s*=\\s*-?\\d+\\s*;" +
        ")",
      flags: ""
    },

    {
      type: "regex",
      id: "hasIfCondition",
      label: "Use <code class='w3-codespan'>if</code> with <code class='w3-codespan'>age >= 18</code>",
      pattern:
        "\\bif\\s*\\(\\s*\\(?\\s*(?:" +
          "age\\s*>=\\s*18" +
        "|" +
          "18\\s*<=\\s*age" +
        ")\\s*\\)?\\s*\\)",
      flags: ""
    },

    {
      type: "regex",
      id: "validIfElseStructure",
      label: "Write a valid <code class='w3-codespan'>if</code>/<code class='w3-codespan'>else</code> statement",
      pattern:
        "\\bif\\b[\\s\\S]*?\\bprintf\\s*\\(\\s*\"\\s*Allowed\\s*(?:\\\\n)?\\s*\"\\s*\\)\\s*;" +
        "(?:[^/]|\\/(?!\\/)|\\/\\/[^\\n]*(?=\\n|$))*?\\belse\\b[\\s\\S]*?\\bprintf\\s*\\(\\s*\"\\s*Not allowed\\s*(?:\\\\n)?\\s*\"\\s*\\)\\s*;",
      flags: ""
    },

    {
      type: "regex",
      id: "hasElse",
      label: "Use <code class='w3-codespan'>else</code>",
      pattern: "^(?:(?!\\/\\/)[^\\n])*\\belse\\b",
      flags: "m",
      linePattern: "^\\s*\\}\\s*else\\s*\\{|^\\s*else\\b",
      lineFlags: "m"
    },

    {
      type: "regex",
      id: "printsAllowed",
      label: "Print <code class='w3-codespan'>\"Allowed\"</code>",
      pattern: "printf\\s*\\(\\s*\"\\s*Allowed\\s*(?:\\\\n)?\\s*\"\\s*\\)\\s*;",
      flags: ""
    },

    {
      type: "regex",
      id: "printsNotAllowed",
      label: "Print <code class='w3-codespan'>\"Not allowed\"</code>",
      pattern: "printf\\s*\\(\\s*\"\\s*Not allowed\\s*(?:\\\\n)?\\s*\"\\s*\\)\\s*;",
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
