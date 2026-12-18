window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "booleans",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare two <code class='w3-codespan'>int</code> variables: <code class='w3-codespan'>age</code> and <code class='w3-codespan'>minAge</code>, and assign them values</li>" +
        "<li style='margin-top:8px'>Print the result of the comparison <code class='w3-codespan'>age &gt;= minAge</code></li>" +
        "</ol>",
      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Declare and assign age\n" +
        "    // Declare and assign minAge\n" +
        "\n" +
        "    // Print the result of: age >= minAge\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int age = 20;\n" +
        "    int minAge = 18;\n" +
        "\n" +
        "    System.out.println(age >= minAge);\n" +
        "  }\n" +
        "}\n",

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
          id: "declaresAge",
          label: "Declare <code class='w3-codespan'>int</code> <code class='w3-codespan'>age</code>",
          pattern: "\\bint\\b\\s+[^;]*\\bage\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsAge",
          label: "Assign a value to <code class='w3-codespan'>age</code>",
          pattern:
            "(?:\\bint\\b\\s+[^;]*\\bage\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*(?:,|;))|(?:\\bage\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "declaresMinAge",
          label: "Declare <code class='w3-codespan'>int</code> <code class='w3-codespan'>minAge</code>",
          pattern: "\\bint\\b\\s+[^;]*\\bminAge\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsMinAge",
          label: "Assign a value to <code class='w3-codespan'>minAge</code>",
          pattern:
            "(?:\\bint\\b\\s+[^;]*\\bminAge\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*(?:,|;))|(?:\\bminAge\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "printsComparison",
          label: "Print the result of <code class='w3-codespan'>age &gt;= minAge</code>",
          pattern:
            "(?:System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*\\(?\\s*age\\s*>=\\s*minAge\\s*\\)?\\s*\\)\\s*;)|(?:\\bboolean\\s+([A-Za-z_]\\w*)\\s*=\\s*age\\s*>=\\s*minAge\\s*;[\\s\\S]*?System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*\\1\\s*\\)\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "closesMain",
          label: "Close the <code class='w3-codespan'>main()</code> method",
          pattern:
            "(?:(?:public|static)\\s+){2}void\\s+main[\\s\\S]*\\}[\\s\\S]*\\}",
          flags: ""
        },
        {
          type: "regex",
          id: "closesClass",
          label: "End the program with <code class='w3-codespan'>}</code>",
          pattern: "\\}\\s*$",
          flags: ""
        }
      ]
    }
  ]
};