// cpp_data_types_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "types",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> named <code class='w3-codespan'>studentID</code> and assign it a value</li>" +
        "<li style='margin-top:8px'>Declare a <code class='w3-codespan'>float</code> (or <code class='w3-codespan'>double</code>) named <code class='w3-codespan'>score</code> and assign it a value (use a decimal)</li>" +
        "<li style='margin-top:8px'>Declare a <code class='w3-codespan'>char</code> named <code class='w3-codespan'>grade</code> and assign it a single character (in single quotes)</li>" +
        "<li style='margin-top:8px'>Print all three values using <code class='w3-codespan'>cout</code></li>" +
        "</ol>",

      starter:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  // Write studentID here\n" +
        "  // Write score here\n" +
        "  // Write grade here\n\n" +
        "  // Print studentID\n" +
        "  // Print score\n" +
        "  // Print grade\n\n" +
        "  return 0;\n" +
        "}\n",

solution:
  "#include <iostream>\nusing namespace std;\n\n" +
  "int main() {\n" +
  "  int studentID = 1001;\n" +
  "  float score = 92.5;\n" +
  "  char grade = 'A';\n\n" +
  "  cout << studentID << \"\\n\";\n" +
  "  cout << score << \"\\n\";\n" +
  "  cout << grade << \"\\n\";\n\n" +
  "  return 0;\n" +
  "}\n",

requirements: [
  // include
  {
    type: "regex",
    id: "hasInclude",
    label: "Include iostream",
    pattern: "^\\s*#\\s*include\\s*<\\s*iostream\\s*>",
    flags: "m"
  },

{
  type: "regex",
  id: "hasStdAccess",
  label: "Use namespace std or use std::cout",
  pattern:
    "(?:" +
      "\\busing\\s+namespace\\s+std\\s*;" +
    "|" +
      "\\bstd\\s*::\\s*cout\\b" +
    ")",
  flags: ""
},

  // main
  {
    type: "regex",
    id: "hasMain",
    label: "Have int main()",
    pattern: "\\bint\\s+main\\s*\\(\\s*\\)\\s*\\{",
    flags: ""
  },

  // --------------------
  // studentID (int)
  // --------------------
  {
    type: "regex",
    id: "declStudentID",
    label: "Declare int studentID",
    // int studentID; OR int studentID = ...; OR int x, studentID, y;
    pattern:
      "\\bint\\s+[^;\\n]*\\bstudentID\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
{
  type: "regex",
  id: "assignStudentID",
  label: "Assign an integer value to studentID",
  pattern:
    "(?:" +
      "\\bint\\s+[^;\\n]*\\bstudentID\\b\\s*=\\s*-?\\d+\\s*;" +
    "|" +
      "\\bstudentID\\s*=\\s*-?\\d+\\s*;" +
    ")",
  flags: ""
},

  // --------------------
  // score (float or double, must be decimal)
  // --------------------
  {
    type: "regex",
    id: "declScore",
    label: "Declare score (float or double)",
    pattern:
      "\\b(?:float|double)\\s+[^;\\n]*\\bscore\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignScore",
    label: "Assign a decimal value to score",
    pattern:
      "(?:" +
        // initialization: float score = 92.5; / double score = .5; / 5.; / 92.5f;
        "\\b(?:float|double)\\s+[^;\\n]*\\bscore\\b\\s*=\\s*" +
        "[-]?(?:" +
          "(?:\\d+\\.\\d+)" +        // 92.5
        "|" +
          "(?:\\d+\\.)" +            // 5.
        "|" +
          "(?:\\.\\d+)" +            // .5
        ")" +
        "\\s*[fF]?\\s*;" +
      "|" +
        // later assignment: score = 92.5;
        "\\bscore\\s*=\\s*" +
        "[-]?(?:" +
          "(?:\\d+\\.\\d+)" +
        "|" +
          "(?:\\d+\\.)" +
        "|" +
          "(?:\\.\\d+)" +
        ")" +
        "\\s*[fF]?\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // grade (char, single quotes)
  // --------------------
  {
    type: "regex",
    id: "declGrade",
    label: "Declare char grade",
    pattern:
      "\\bchar\\s+[^;\\n]*\\bgrade\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignGrade",
    label: "Assign a single character to grade",
    pattern:
      "(?:" +
        // initialization in the declaration
        "\\bchar\\s+[^;\\n]*\\bgrade\\b\\s*=\\s*'(?:\\\\.|[^\\\\'])'\\s*;" +
      "|" +
        // later assignment
        "\\bgrade\\s*=\\s*'(?:\\\\.|[^\\\\'])'\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // printing with cout
  // Allow either separate cout statements or one chained statement,
  // but each variable must appear in some cout statement.
  // --------------------
  {
    type: "regex",
    id: "printStudentID",
    label: "Print studentID with cout",
    pattern:
      "(?:^|[;\\n\\r])\\s*(?:std\\s*::\\s*)?cout\\s*<<[^;]*\\bstudentID\\b[^;]*;",
    flags: "m"
  },
  {
    type: "regex",
    id: "printScore",
    label: "Print score with cout",
    pattern:
      "(?:^|[;\\n\\r])\\s*(?:std\\s*::\\s*)?cout\\s*<<[^;]*\\bscore\\b[^;]*;",
    flags: "m"
  },
  {
    type: "regex",
    id: "printGrade",
    label: "Print grade with cout",
    pattern:
      "(?:^|[;\\n\\r])\\s*(?:std\\s*::\\s*)?cout\\s*<<[^;]*\\bgrade\\b[^;]*;",
    flags: "m"
  },

  // return + brace
  {
    type: "regex",
    id: "return0",
    label: "End with return 0;",
    pattern: "\\breturn\\s+0\\s*;",
    flags: ""
  },
  {
    type: "regex",
    id: "endsWithBrace",
    label: "End with a closing }",
    pattern: "\\}\\s*$",
    flags: ""
  }

      ]
    }
  ]
};
