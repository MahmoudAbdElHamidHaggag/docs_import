// java_conditions_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "conditions",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>age</code> and assign it a value</li>" +
        "<li style='margin-top:8px'>Use an <code class='w3-codespan'>if</code> statement with the <code class='w3-codespan'>&gt;=</code> operator to check if <code class='w3-codespan'>age</code> is 18 or older</li>" +
        "<li style='margin-top:8px'>If the condition is true, print <strong>Allowed</strong></li>" +
        "<li style='margin-top:8px'>Otherwise, print <strong>Not allowed</strong></li>" +
        "</ol>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Write age here\n" +
        "\n" +
        "    // Write an if statement that checks if age >= 18\n" +
        "    // If true, print \"Allowed\" inside the if block\n" +
        "    // Write an else statement\n" +
        "    // Inside the else block, print \"Not allowed\"\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int age = 20;\n" +
        "\n" +
        "    if (age >= 18) {\n" +
        "      System.out.println(\"Allowed\");\n" +
        "    } else {\n" +
        "      System.out.println(\"Not allowed\");\n" +
        "    }\n" +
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
          pattern: "\\bint\\s+age\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsAge",
          label: "Assign a value to <code class='w3-codespan'>age</code>",
          pattern:
            "(?:\\bint\\s+age\\s*=\\s*\\d+\\s*;)|(?:\\bage\\s*=\\s*\\d+\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "hasIfCondition",
          label: "Use <code class='w3-codespan'>if</code> with <code class='w3-codespan'>age &gt;= 18</code>",
          pattern: "\\bif\\s*\\(\\s*age\\s*>=\\s*18\\s*\\)",
          flags: ""
        },
        {
          type: "regex",
          id: "hasElse",
          label: "Use an <code class='w3-codespan'>else</code> statement",
          pattern: "^(?:(?!\\/\\/)[^\\n])*\\belse\\b",
          flags: "m"
        },
        {
          type: "regex",
          id: "printsAllowed",
          label: "Print <code class='w3-codespan'>\"Allowed\"</code>",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*[\\s\\S]*?\"Allowed[^\"]*\"[\\s\\S]*?\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printsNotAllowed",
          label: "Print <code class='w3-codespan'>\"Not allowed\"</code>",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*[\\s\\S]*?\"Not allowed[^\"]*\"[\\s\\S]*?\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "validIfElseStructure",
          label: "Write a valid <code class='w3-codespan'>if/else</code> statement",
          pattern:
            "(?:" +
            "\\bif\\s*\\(\\s*age\\s*>=\\s*18\\s*\\)\\s*\\{[\\s\\S]*?" +
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\([\\s\\S]*?\"Allowed[^\"]*\"[\\s\\S]*?\\)\\s*;[\\s\\S]*?" +
            "\\}\\s*else\\s*\\{[\\s\\S]*?" +
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\([\\s\\S]*?\"Not allowed[^\"]*\"[\\s\\S]*?\\)\\s*;[\\s\\S]*?" +
            "\\}" +
            "|" +
            "\\bif\\s*\\(\\s*age\\s*>=\\s*18\\s*\\)\\s*" +
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\([\\s\\S]*?\"Allowed[^\"]*\"[\\s\\S]*?\\)\\s*;[\\s\\S]*?" +
            "\\belse\\s*" +
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\([\\s\\S]*?\"Not allowed[^\"]*\"[\\s\\S]*?\\)\\s*;" +
            ")",
          flags: ""
        },
        {
          type: "regex",
          id: "closesMain",
          label: "Close the <code class='w3-codespan'>main()</code> method",
          pattern: "\\}\\s*(?=\\}\\s*(?:(?:\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)\\s*)*$)",
          flags: ""
        },
        {
          type: "regex",
          id: "closesClass",
          label: "End the program with <code class='w3-codespan'>}</code>",
          pattern: "\\}\\s*(?:(?:\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)\\s*)*$",
          flags: ""
        }
      ]
    }
  ]
};