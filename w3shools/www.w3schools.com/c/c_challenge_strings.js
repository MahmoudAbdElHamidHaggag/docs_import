// c_strings_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "strings",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare a variable named <code class='w3-codespan'>message</code> that should store a string</li>" +
        "<li style='margin-top:8px'>Store the text <code class='w3-codespan'>Hello</code> in the string</li>" +
        "<li style='margin-top:8px'>Print the string using the correct format specifier</li>" +
        "</ol>",

      starter:
        "#include <stdio.h>\n\nint main() {\n  // Write your code here\n\n  return 0;\n}\n",

      solution:
        "#include <stdio.h>\n\nint main() {\n  char message[] = \"Hello\";\n\n  printf(\"%s\", message);\n\n  return 0;\n}\n",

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
          id: "declString",
          label: "Create <code class='w3-codespan'>message</code> and store <code class='w3-codespan'>Hello</code> in it",
          pattern:
            "(?:" +
              "\\bchar\\s+message\\s*(?:\\[\\s*\\]|\\[\\s*\\d+\\s*\\])\\s*=\\s*\"Hello\"\\s*;" +
              "|" +
              "\\bchar\\s+message\\s*(?:\\[\\s*\\]|\\[\\s*\\d+\\s*\\])\\s*=\\s*\\{\\s*'H'\\s*,\\s*'e'\\s*,\\s*'l'\\s*,\\s*'l'\\s*,\\s*'o'\\s*,\\s*'\\\\0'\\s*\\}\\s*;" +
              "|" +
              "\\bchar\\s+message\\s*\\[\\s*\\d+\\s*\\]\\s*;[\\s\\S]*?\\b(?:strcpy|strncpy)\\s*\\(\\s*message\\s*,\\s*\"Hello\"" +
              "|" +
              "\\bchar\\s*\\*\\s*message\\s*=\\s*\"Hello\"\\s*;" +
            ")",
          flags: ""
        },

        {
          type: "regex",
          id: "printString",
          label: "Print <code class='w3-codespan'>message</code> using <code class='w3-codespan'>%s</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%s(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*message\\s*\\)\\s*;",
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