// java_datatypes_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "datatypes",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> named <code class='w3-codespan'>studentID</code> and assign it a value</li>" +
        "<li style='margin-top:8px'>Declare a <code class='w3-codespan'>double</code> named <code class='w3-codespan'>score</code> and assign it a value (use a decimal)</li>" +
        "<li style='margin-top:8px'>Declare a <code class='w3-codespan'>char</code> named <code class='w3-codespan'>grade</code> and assign it a single character (in single quotes)</li>" +
        "<li style='margin-top:8px'>Print all three values</li>" +
        "</ol>" +
        "<p><b>Note:</b> Remember semicolons.</p>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Write studentID here\n" +
        "    // Write score here\n" +
        "    // Write grade here\n" +
        "\n" +
        "    // Print studentID\n" +
        "    // Print score\n" +
        "    // Print grade\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int studentID = 123;\n" +
        "    double score = 88.5;\n" +
        "    char grade = 'A';\n" +
        "\n" +
        "    System.out.println(studentID);\n" +
        "    System.out.println(score);\n" +
        "    System.out.println(grade);\n" +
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
          id: "declaresStudentID",
          label: "Declare <code class='w3-codespan'>int</code> <code class='w3-codespan'>studentID</code>",
          pattern: "\\bint\\b\\s+[^;]*\\bstudentID\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsStudentID",
          label: "Assign a valid value to <code class='w3-codespan'>studentID</code>",
          pattern:
            "(?:\\bint\\b\\s+[^;]*\\bstudentID\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*(?:,|;))|(?:\\bstudentID\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "declaresScore",
          label: "Declare <code class='w3-codespan'>double</code> <code class='w3-codespan'>score</code>",
          pattern: "\\bdouble\\b\\s+[^;]*\\bscore\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsScore",
          label: "Assign a decimal value to <code class='w3-codespan'>score</code>",
          pattern:
            "(?:\\bdouble\\b\\s+[^;]*\\bscore\\s*=\\s*(?:(?:-?(?:\\d[\\d_]*\\.[\\d_]*|\\.[\\d_]+)(?:[eE][+-]?\\d[\\d_]*)?(?:[dD])?)|(?:-?\\d[\\d_]*[eE][+-]?\\d[\\d_]*(?:[dD])?))\\s*(?:,|;))|(?:\\bscore\\s*=\\s*(?:(?:-?(?:\\d[\\d_]*\\.[\\d_]*|\\.[\\d_]+)(?:[eE][+-]?\\d[\\d_]*)?(?:[dD])?)|(?:-?\\d[\\d_]*[eE][+-]?\\d[\\d_]*(?:[dD])?))\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "declaresGrade",
          label: "Declare <code class='w3-codespan'>char</code> <code class='w3-codespan'>grade</code>",
          pattern: "\\bchar\\b\\s+[^;]*\\bgrade\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsGrade",
          label: "Assign a character to <code class='w3-codespan'>grade</code>",
          pattern:
            "(?:\\bchar\\b\\s+[^;]*\\bgrade\\s*=\\s*'(?:[^'\\\\\\r\\n]|\\\\[btnfr\"'\\\\])'\\s*(?:,|;))|(?:\\bgrade\\s*=\\s*'(?:[^'\\\\\\r\\n]|\\\\[btnfr\"'\\\\])'\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "printsStudentID",
          label: "Print <code class='w3-codespan'>studentID</code> (using <code class='w3-codespan'>println</code> or <code class='w3-codespan'>print</code>)",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?:" +
            "(?:studentID|\"(?:\\\\.|[^\"\\\\])*\"\\s*\\+\\s*studentID|studentID\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\")(?:\\s*\\+\\s*(?:\"(?:\\\\.|[^\"\\\\])*\"|studentID|score|grade))*" +
            "|" +
            "(?=[^;]*\\bstudentID\\b)(?=[^;]*\\bscore\\b)(?=[^;]*\\bgrade\\b)(?=[^;]*\"(?:\\\\.|[^\"\\\\])*\")[^;]*" +
            ")\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printsScore",
          label: "Print <code class='w3-codespan'>score</code> (using <code class='w3-codespan'>println</code> or <code class='w3-codespan'>print</code>)",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?:" +
            "(?:score|\"(?:\\\\.|[^\"\\\\])*\"\\s*\\+\\s*score|score\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\")(?:\\s*\\+\\s*(?:\"(?:\\\\.|[^\"\\\\])*\"|studentID|score|grade))*" +
            "|" +
            "(?=[^;]*\\bstudentID\\b)(?=[^;]*\\bscore\\b)(?=[^;]*\\bgrade\\b)(?=[^;]*\"(?:\\\\.|[^\"\\\\])*\")[^;]*" +
            ")\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printsGrade",
          label: "Print <code class='w3-codespan'>grade</code> (using <code class='w3-codespan'>println</code> or <code class='w3-codespan'>print</code>)",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?:" +
            "(?:grade|\"(?:\\\\.|[^\"\\\\])*\"\\s*\\+\\s*grade|grade\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\")(?:\\s*\\+\\s*(?:\"(?:\\\\.|[^\"\\\\])*\"|studentID|score|grade))*" +
            "|" +
            "(?=[^;]*\\bstudentID\\b)(?=[^;]*\\bscore\\b)(?=[^;]*\\bgrade\\b)(?=[^;]*\"(?:\\\\.|[^\"\\\\])*\")[^;]*" +
            ")\\s*\\)\\s*;",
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