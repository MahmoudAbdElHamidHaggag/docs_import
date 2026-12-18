// c_variables_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "area",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare <code class='w3-codespan'>int</code> variables named <code class='w3-codespan'>length</code> and <code class='w3-codespan'>width</code>, and assign them values</li>" +
        "<li style='margin-top:8px'>Declare <code class='w3-codespan'>int area</code> and calculate it using <code class='w3-codespan'>length * width</code></li>" +
        "<li style='margin-top:8px'>Print the value of <code class='w3-codespan'>area</code> using <code class='w3-codespan'>printf</code> and use the correct format specifier</li>" +
        "</ol>" +
        "<p><b>Note:</b> Remember to end a statement with semicolon.",

      starter:
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  // Write length here\n" +
        "  // Write width here\n" +
        "  // Write area here (length * width)\n\n" +
        "  // Print area here\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  int length = 4;\n" +
        "  int width = 6;\n" +
        "  int area = length * width;\n\n" +
        "  printf(\"%d\", area);\n" +
        "  return 0;\n" +
        "}\n",

      requirements: [
        {
          type: "regex",
          id: "hasInclude",
          label: "Include stdio.h",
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

        // length declared (must be a declarator: followed by = , or ;)
        {
          type: "regex",
          id: "declLength",
          label: "Declare <code class='w3-codespan'>int length</code>",
          pattern:
            "\\bint\\b\\s+(?:[^;\\n]*,\\s*)*\\blength\\b\\s*(?:=|,|;)",
          flags: ""
        },

{
  type: "regex",
  id: "assignLength",
  label: "Assign a numeric value to <code class='w3-codespan'>length</code>",
  pattern:
    "(?:" +
      // initialization inside a declaration: int length = 4, ...; OR int length = 4;
      "\\bint\\b\\s+[^;\\n]*\\blength\\b\\s*=\\s*-?\\d+\\s*(?:,|;)" +
    "|" +
      // later assignment: length = 4;
      "\\blength\\s*=\\s*-?\\d+\\s*;" +
    ")",
  flags: ""
},        // width declared (must be a declarator: followed by = , or ;)
        {
          type: "regex",
          id: "declWidth",
          label: "Declare <code class='w3-codespan'>int width</code>",
          pattern:
            "\\bint\\b\\s+(?:[^;\\n]*,\\s*)*\\bwidth\\b\\s*(?:=|,|;)",
          flags: ""
        },

{
  type: "regex",
  id: "assignWidth",
  label: "Assign a numeric value to <code class='w3-codespan'>width</code>",
  pattern:
    "(?:" +
      "\\bint\\b\\s+[^;\\n]*\\bwidth\\b\\s*=\\s*-?\\d+\\s*(?:,|;)" +
    "|" +
      "\\bwidth\\s*=\\s*-?\\d+\\s*;" +
    ")",
  flags: ""
},
        // area declared (must be a declarator: followed by = , or ;)
        {
          type: "regex",
          id: "declArea",
          label: "Declare <code class='w3-codespan'>int area</code>",
          pattern:
            "\\bint\\b\\s+(?:[^;\\n]*,\\s*)*\\barea\\b\\s*(?:=|,|;)",
          flags: ""
        },

        {
          type: "regex",
          id: "assignArea",
          label: "Calculate <code class='w3-codespan'>area</code> using <code class='w3-codespan'>length * width</code>",
          pattern:
            "(?:" +
              "(?:\\bint\\s+area\\s*=\\s*)?\\(?\\s*(?:length\\s*\\*\\s*width|width\\s*\\*\\s*length)\\s*\\)?\\s*;" +
            "|" +
              "\\barea\\s*=\\s*\\(?\\s*(?:length\\s*\\*\\s*width|width\\s*\\*\\s*length)\\s*\\)?\\s*;" +
            "|" +
              "\\barea\\s*=\\s*length\\s*;[\\s\\S]*?\\barea\\s*=\\s*area\\s*\\*\\s*width\\s*;" +
            "|" +
              "\\barea\\s*=\\s*width\\s*;[\\s\\S]*?\\barea\\s*=\\s*area\\s*\\*\\s*length\\s*;" +
            "|" +
              "\\barea\\s*=\\s*length\\s*;[\\s\\S]*?\\barea\\s*\\*=\\s*width\\s*;" +
            "|" +
              "\\barea\\s*=\\s*width\\s*;[\\s\\S]*?\\barea\\s*\\*=\\s*length\\s*;" +
            ")",
          flags: ""
        },

        {
          type: "regex",
          id: "printsArea",
          label: "Print <code class='w3-codespan'>area</code> with <code class='w3-codespan'>printf</code> using <code class='w3-codespan'>%d</code> or <code class='w3-codespan'>%i</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*\\(*\\s*area\\s*\\)*\\s*\\)\\s*;",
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