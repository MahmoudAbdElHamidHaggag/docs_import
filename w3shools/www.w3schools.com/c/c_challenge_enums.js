// c_enums_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "enums",
      intro:
        "Complete the steps below (follow the order):" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Inside <code class='w3-codespan'>main()</code>, declare a variable of type <code class='w3-codespan'>enum Day</code> named <code class='w3-codespan'>today</code></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>today</code> to <code class='w3-codespan'>MON</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>today</code> using the correct format specifier</li>" +
        "</ol>",

      starter:
        "#include <stdio.h>\n\nenum Day { SUN, MON, TUE, WED, THU, FRI, SAT };\n\nint main() {\n  // 1) Declare the enum variable here\n  // 2) Set the value here\n  // 3) Print the value here\n\n  return 0;\n}\n",

      solution:
        "#include <stdio.h>\n\nenum Day { SUN, MON, TUE, WED, THU, FRI, SAT };\n\nint main() {\n  enum Day today;\n  today = MON;\n  printf(\"%d\", today);\n\n  return 0;\n}\n",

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
          id: "enumDayDefinition",
          label: "Define <code class='w3-codespan'>enum Day</code>",
          pattern:
            "\\benum\\s+Day\\s*\\{\\s*SUN\\s*\\,\\s*MON\\s*,\\s*TUE\\s*,\\s*WED\\s*,\\s*THU\\s*,\\s*FRI\\s*,\\s*SAT\\s*}\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "enumBeforeMain",
          label: "Define <code class='w3-codespan'>enum Day</code> before <code class='w3-codespan'>main()</code>",
          pattern:
            "\\benum\\s+Day\\s*\\{[\\s\\S]*?\\}\\s*;[\\s\\S]*?\\bint\\s+main\\s*\\(",
          flags: ""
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
          id: "declareEnumVar",
          label: "Declare <code class='w3-codespan'>enum Day today</code>",
          pattern:
            "\\benum\\s+Day\\s+today\\s*(?:;|=\\s*\\(*\\s*MON\\s*\\)*\\s*;)",
          flags: ""
        },

        {
          type: "regex",
          id: "assignEnum",
          label: "Set <code class='w3-codespan'>today</code> to <code class='w3-codespan'>MON</code>",
          pattern:
            "(?:\\btoday\\s*=\\s*\\(*\\s*MON\\s*\\)*\\s*;)",
          flags: ""
        },

        {
          type: "regex",
          id: "printEnum",
          label: "Print <code class='w3-codespan'>today</code> using <code class='w3-codespan'>%d</code> or <code class='w3-codespan'>%i</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*\\(*\\s*today\\s*\\)*\\s*\\)\\s*;",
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