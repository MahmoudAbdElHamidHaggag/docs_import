// java_output_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "output",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>print()</code> or <code class='w3-codespan'>println()</code> to print your <b>name</b></li>" +
        "<li style='margin-top:8px'>Use another <code class='w3-codespan'>print()</code> or <code class='w3-codespan'>println()</code> to print your <b>age</b></li>" +
        "</ol>" +
        "<p style='margin-bottom:0'><b>Note:</b> End each statement with a semicolon (<code class='w3-codespan'>;</code>).</p>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Print name here\n" +
        "    // Print age here\n" +
        "  }\n" +
        "}",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    System.out.println(\"John\");\n" +
        "    System.out.println(25);\n" +
        "  }\n" +
        "}",

      requirements: [
        {
          type: "regex",
          id: "hasMainClass",
          label: "Create class <code class='w3-codespan'>Main</code>",
          pattern: "(?:public\\s+)?class\\s+Main\\s*\\{",
          flags: ""
        },
        {
          type: "regex",
          id: "hasMainMethod",
          label: "Have <code class='w3-codespan'>main</code> method",
          pattern:
            "(?:(?:public|static)\\s+){2}void\\s+main\\s*\\(\\s*String\\s*(?:\\[\\s*\\]\\s*\\w+|\\w+\\s*\\[\\s*\\]|\\.\\.\\.\\s*\\w+)\\s*\\)\\s*\\{",
          flags: ""
        },
        {
          type: "regex",
          id: "printsName",
          label: "Print a name (using <code class='w3-codespan'>println</code> or <code class='w3-codespan'>print</code>)",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*\"[^\"\\n]+\"\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printsAge",
          label: "Print a valid age (0-125, using <code class='w3-codespan'>println</code> or <code class='w3-codespan'>print</code>)",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?:\\d|[1-9]\\d|1[01]\\d|12[0-5])\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "closesMain",
          label: "Close the <code class='w3-codespan'>main()</code> method",
          pattern:
            "\\}\\s*(?=\\}\\s*(?:(?:\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)\\s*)*$)",
          flags: ""
        },
        {
          type: "regex",
          id: "closesClass",
          label: "End the program with <code class='w3-codespan'>}</code>",
          pattern:
            "\\}\\s*(?:(?:\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)\\s*)*$",
          flags: ""
        }
      ]
    }
  ]
};