window.CHALLENGE_DATA = {
challenges: [
{
id: "boolean",
intro:
"Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
"<ol style='margin:8px 0 0 18px;padding:0'>" +
"<li style='margin-top:8px'>Declare two <code class='w3-codespan'>int</code> variables named <code class='w3-codespan'>age</code> and <code class='w3-codespan'>minAge</code>, and assign them values</li>" +
"<li style='margin-top:8px'>Use <code class='w3-codespan'>printf</code> to print the result of this comparison: <code class='w3-codespan'>age >= minAge</code></li>" +
"</ol>",
  starter:
    "#include <stdio.h>\n\n" +
    "int main() {\n" +
    "  // Declare and assign age\n" +
    "  // Declare and assign minAge\n\n" +
    "  // Print the result of: age >= minAge\n\n" +
    "  return 0;\n" +
    "}\n",

  solution:
    "#include <stdio.h>\n\n" +
    "int main() {\n" +
    "  int age = 20;\n" +
    "  int minAge = 18;\n\n" +
    "  printf(\"%d\", age >= minAge);\n\n" +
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
      pattern: "\\bint\\b\\s+main\\s*\\(\\s*(?:void\\s*)?\\)\\s*\\{",
      flags: ""
    },

    {
      type: "regex",
      id: "declAge",
      label: "Declare <code class='w3-codespan'>int age</code>",
      pattern: "\\bint\\b\\s+[^;\\n]*\\bage\\b\\s*(?:=|,|;)",
      flags: ""
    },
    {
      type: "regex",
      id: "assignAge",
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
      id: "declMinAge",
      label: "Declare <code class='w3-codespan'>int minAge</code>",
      pattern: "\\bint\\b\\s+[^;\\n]*\\bminAge\\b\\s*(?:=|,|;)",
      flags: ""
    },
    {
      type: "regex",
      id: "assignMinAge",
      label: "Assign a value to <code class='w3-codespan'>minAge</code>",
      pattern:
        "(?:" +
          "\\bint\\b\\s+[^;\\n]*\\bminAge\\b\\s*=\\s*-?\\d+\\s*(?:,|;)" +
        "|" +
          "\\bminAge\\s*=\\s*-?\\d+\\s*;" +
        ")",
      flags: ""
    },

    {
      type: "regex",
      id: "printComparison",
      label: "Print <code class='w3-codespan'>age &gt;= minAge</code> with <code class='w3-codespan'>printf</code> and use <code class='w3-codespan'>%d</code> or <code class='w3-codespan'>%i</code>",
      pattern:
        "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*" +
        "\\(?\\s*(?:" +
          "age\\s*>=\\s*minAge" +
          "|" +
          "minAge\\s*<=\\s*age" +
        ")\\s*\\)?\\s*\\)\\s*;",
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
