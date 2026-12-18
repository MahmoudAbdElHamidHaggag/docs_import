// c_pointers_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "pointers",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>x</code> and store <code class='w3-codespan'>10</code> in it</li>" +
        "<li style='margin-top:8px'>Declare a pointer named <code class='w3-codespan'>ptr</code> that points to <code class='w3-codespan'>x</code></li>" +
        "<li style='margin-top:8px'>Print the value of <code class='w3-codespan'>x</code> by dereferencing <code class='w3-codespan'>ptr</code></li>" +
        "</ol>",

      starter:
        "#include <stdio.h>\n\nint main() {\n  // Write your code here\n\n  return 0;\n}\n",

      solution:
        "#include <stdio.h>\n\nint main() {\n  int x = 10;\n  int* ptr = &x;\n\n  printf(\"%d\", *ptr);\n\n  return 0;\n}\n",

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
          id: "declX",
          label: "Declare <code class='w3-codespan'>int x</code>",
          pattern: "\\bint\\s+x\\s*(?:;|=)",
          flags: ""
        },
        {
          type: "regex",
          id: "assignX",
          label: "Store <code class='w3-codespan'>10</code> in <code class='w3-codespan'>x</code>",
          pattern: "\\bx\\s*=\\s*10\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "declPtr",
          label: "Declare pointer <code class='w3-codespan'>ptr</code>",
          pattern: "\\bint\\s*\\*\\s*ptr\\s*(?:;|=)",
          flags: ""
        },
        {
          type: "regex",
          id: "assignPtr",
          label: "Make <code class='w3-codespan'>ptr</code> point to <code class='w3-codespan'>x</code>",
          pattern: "\\bptr\\s*=\\s*&\\s*x\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "printDeref",
          label: "Print <code class='w3-codespan'>*ptr</code> using <code class='w3-codespan'>%d</code> or <code class='w3-codespan'>%i</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*\\*\\s*ptr\\s*\\)\\s*;",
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