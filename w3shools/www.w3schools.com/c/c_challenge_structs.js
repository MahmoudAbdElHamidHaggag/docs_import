// c_structs_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "structures",
      intro:
        "Complete the steps below (follow the order):" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Above <code class='w3-codespan'>main()</code>, define a structure named <code class='w3-codespan'>Person</code></li>" +
        "<li style='margin-top:8px'>The structure must contain an <code class='w3-codespan'>int</code> member named <code class='w3-codespan'>age</code></li>" +
        "<li style='margin-top:8px'>Inside <code class='w3-codespan'>main()</code>, declare a variable of type <code class='w3-codespan'>struct Person</code> named <code class='w3-codespan'>p</code></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>p.age</code> to <code class='w3-codespan'>25</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>p.age</code> using the correct format specifier</li>" +
        "</ol>",

      starter:
        "#include <stdio.h>\n\n" +
        "// Define the structure here\n\n" +
        "int main() {\n" +
        "  // Declare the struct variable here\n" +
        "  // Set the age here\n" +
        "  // Print the age here\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <stdio.h>\n\n" +
        "struct Person {\n" +
        "  int age;\n" +
        "};\n\n" +
        "int main() {\n" +
        "  struct Person p;\n" +
        "  p.age = 25;\n" +
        "  printf(\"%d\", p.age);\n\n" +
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
          id: "structStart",
          label: "Start <code class='w3-codespan'>struct Person</code>",
          pattern: "\\bstruct\\s+Person\\s*\\{",
          flags: ""
        },

        {
          type: "regex",
          id: "structMemberAge",
          label: "Add <code class='w3-codespan'>int age;</code>",
          pattern: "\\bint\\s+age\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "structEnd",
          label: "End struct with <code class='w3-codespan'>};</code>",
          pattern: "\\}\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "structBeforeMain",
          label: "Define <code class='w3-codespan'>struct Person</code> above <code class='w3-codespan'>main()</code>",
          pattern:
            "\\bstruct\\s+Person\\s*\\{[\\s\\S]*?\\}\\s*;[\\s\\S]*?\\bint\\s+main\\s*\\(",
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
          id: "declareStructVar",
          label: "Declare <code class='w3-codespan'>struct Person p</code>",
          pattern:
            "\\bstruct\\s+Person\\s+p\\s*(?:;|=\\s*\\{[\\s\\S]*?\\}\\s*;)",
          flags: ""
        },

        {
          type: "regex",
          id: "assignAge",
          label: "Set <code class='w3-codespan'>p.age</code> to <code class='w3-codespan'>25</code>",
          pattern:
            "(?:" +
              "\\bp\\.age\\s*=\\s*25\\s*;" +
            "|" +
              "\\bstruct\\s+Person\\s+p\\s*=\\s*\\{\\s*25\\s*\\}\\s*;" +
            "|" +
              "\\bstruct\\s+Person\\s+p\\s*=\\s*\\{\\s*\\.age\\s*=\\s*25\\s*\\}\\s*;" +
            ")",
          flags: ""
        },

        {
          type: "regex",
          id: "printAge",
          label: "Print <code class='w3-codespan'>p.age</code> using <code class='w3-codespan'>%d</code> or <code class='w3-codespan'>%i</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*p\\.age\\s*\\)\\s*;",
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