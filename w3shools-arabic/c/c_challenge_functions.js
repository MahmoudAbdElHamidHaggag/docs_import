// c_functions_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "functions",
      intro:
        "Complete the steps below (follow the order):" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Above <code class='w3-codespan'>main()</code>, declare a function named <code class='w3-codespan'>add</code> that returns an <code class='w3-codespan'>int</code> and takes two <code class='w3-codespan'>int</code> parameters named <code class='w3-codespan'>x</code> and <code class='w3-codespan'>y</code></li>" +
        "<li style='margin-top:8px'>Inside <code class='w3-codespan'>main()</code>, create an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>result</code> and set it to <code class='w3-codespan'>add(5, 3)</code></li>" +
        "<li style='margin-top:8px'>Inside <code class='w3-codespan'>main()</code>, print <code class='w3-codespan'>result</code> using the correct format specifier</li>" +
        "<li style='margin-top:8px'>End <code class='w3-codespan'>main()</code> with <code class='w3-codespan'>return 0;</code></li>" +
        "<li style='margin-top:8px'>Below <code class='w3-codespan'>main()</code>, define the <code class='w3-codespan'>add</code> function using the same parameter names <code class='w3-codespan'>x</code> and <code class='w3-codespan'>y</code></li>" +
        "<li style='margin-top:8px'>Inside <code class='w3-codespan'>add</code>, return <code class='w3-codespan'>x + y</code></li>" +
        "<li style='margin-top:8px'>The result should be <code class='w3-codespan'>8</code>." +
        "<br></ol>",

      starter:
        "#include <stdio.h>\n\n// Write the function declaration here\n\nint main() {\n  // Call the function here\n  // Print the result here\n\n  // return 0;\n }\n\n// Write the function definition here\n",

      solution:
        "#include <stdio.h>\n\nint add(int x, int y);\n\nint main() {\n  int result = add(5, 3);\n  printf(\"%d\", result);\n\n  return 0;\n}\n\nint add(int x, int y) {\n  return x + y;\n}\n",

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
          id: "funcDeclXY",
          label: "Declare <code class='w3-codespan'>add(int x, int y)</code>",
          pattern:
            "\\bint\\s+add\\s*\\(\\s*int\\s+x\\s*,\\s*int\\s+y\\s*\\)\\s*;",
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
  id: "declResult",
  label: "Declare <code class='w3-codespan'>int result</code>",
  pattern:
    "\\bint\\b\\s+(?:[^;\\n]*,\\s*)*\\bresult\\b\\s*(?:=|,|;)",
  flags: ""
},

{
  type: "regex",
  id: "assignResult",
  label: "Set <code class='w3-codespan'>result</code> to <code class='w3-codespan'>add(5, 3)</code>",
  pattern:
    "(?:" +
      "\\bint\\b\\s+[^;\\n]*\\bresult\\b\\s*=\\s*add\\s*\\(\\s*5\\s*,\\s*3\\s*\\)\\s*(?:,|;)" +
    "|" +
      "\\bresult\\s*=\\s*add\\s*\\(\\s*5\\s*,\\s*3\\s*\\)\\s*;" +
    ")",
  flags: ""
},        {
          type: "regex",
          id: "printResult",
          label: "Print <code class='w3-codespan'>result</code> using <code class='w3-codespan'>%d</code> or <code class='w3-codespan'>%i</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*result\\s*\\)\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "return0",
          label: "End <code class='w3-codespan'>main()</code> with <code class='w3-codespan'>return 0;</code>",
          pattern: "^(?:(?!\\/\\/)[^\\n])*\\breturn\\s+0\\s*;",
          flags: "m"
        },

        {
          type: "regex",
          id: "closeMainBeforeFunction",
          label: "Close <code class='w3-codespan'>main()</code> before defining <code class='w3-codespan'>add()</code>",
          pattern:
            "\\bint\\s+main\\s*\\(\\s*\\)\\s*\\{[\\s\\S]*?\\}[\\s\\S]*?\\bint\\s+add\\s*\\(",
          flags: ""
        },

        {
          type: "regex",
          id: "funcDefXY",
          label: "Define <code class='w3-codespan'>add(int x, int y)</code>",
          pattern:
            "\\bint\\s+add\\s*\\(\\s*int\\s+x\\s*,\\s*int\\s+y\\s*\\)\\s*\\{",
          flags: ""
        },

        {
          type: "regex",
          id: "returnXY",
          label: "Return <code class='w3-codespan'>x + y</code>",
          pattern:
            "\\breturn\\s*\\(*\\s*(?:x\\s*\\+\\s*y|y\\s*\\+\\s*x)\\s*\\)*\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "endsWithBrace",
          label: "End with a closing <code class='w3-codespan'>}</code>",
          pattern: "\\}\\s*(?:\\/\\/[^\\n]*\\s*|\\/\\*[\\s\\S]*?\\*\\/\\s*)*$",
          flags: ""
        }
      ]
    }
  ]
};