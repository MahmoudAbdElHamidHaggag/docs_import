// java_while_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "while",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>i</code> and set it to <strong>1</strong></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>while</code> loop that runs as long as <code class='w3-codespan'>i &lt;= 5</code></li>" +
        "<li style='margin-top:8px'>Inside the loop, print the value of <code class='w3-codespan'>i</code></li>" +
        "<li style='margin-top:8px'>Increase <code class='w3-codespan'>i</code> by 1 in each loop</li>" +
        "</ol>" +
        "<p style='margin-bottom:0'><b>Note:</b> Remember to update the loop variable.</p>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Declare and assign i\n" +
        "\n" +
        "    // Write a while loop\n" +
        "    // Inside the loop, print i\n" +
        "    // Increase i by 1\n" +
        "  }\n" +
        "}",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int i = 1;\n" +
        "\n" +
        "    while (i <= 5) {\n" +
        "      System.out.println(i);\n" +
        "      i++;\n" +
        "    }\n" +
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
          id: "declaresI",
          label: "Declare <code class='w3-codespan'>int</code> <code class='w3-codespan'>i</code>",
          pattern: "\\bint\\s+i\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsI",
          label: "Set <code class='w3-codespan'>i</code> to <code class='w3-codespan'>1</code>",
          pattern:
            "(?:\\bint\\s+i\\s*=\\s*1\\s*;)|(?:\\bi\\s*=\\s*1\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "hasWhileLoop",
          label: "Use <code class='w3-codespan'>while</code> loop with <code class='w3-codespan'>i &lt;= 5</code>",
          pattern: "\\bwhile\\s*\\(\\s*i\\s*<=\\s*5\\s*\\)",
          flags: ""
        },
        {
          type: "regex",
          id: "printsI",
          label: "Print <code class='w3-codespan'>i</code> inside the loop",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*[^;]*\\bi\\b[^;]*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "incrementsI",
          label: "Increase <code class='w3-codespan'>i</code> by <code class='w3-codespan'>1</code>",
          pattern:
            "(?:" +
            "(?:\\bi\\s*\\+\\+\\s*;|\\+\\+\\s*i\\s*;|\\bi\\s*\\+=\\s*1\\s*;|\\bi\\s*=\\s*i\\s*\\+\\s*1\\s*;)" +
            "|" +
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*[^;]*?(?:\\bi\\s*\\+\\+|\\+\\+\\s*i)[^;]*?\\)\\s*;" +
            ")",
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