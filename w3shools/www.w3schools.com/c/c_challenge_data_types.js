// c_data_types_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "types",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> named <code class='w3-codespan'>studentID</code> and assign it a value</li>" +
        "<li style='margin-top:8px'>Declare a <code class='w3-codespan'>float</code> named <code class='w3-codespan'>score</code> and assign it a value (with decimals)</li>" +
        "<li style='margin-top:8px'>Declare a <code class='w3-codespan'>char</code> named <code class='w3-codespan'>grade</code> and assign it a single letter (in single quotes)</li>" +
        "<li style='margin-top:8px'>Print all three values using <code class='w3-codespan'>printf</code> (use the correct format specifiers).</li>" +
        "</ol>",

      starter:
        "#include <stdio.h>\n\n" +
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
        "#include <stdio.h>\n\n" +
        "int main() {\n" +
        "  int studentID = 1001;\n" +
        "  float score = 92.5;\n" +
        "  char grade = 'A';\n\n" +
        "  printf(\"%d\\n\", studentID);\n" +
        "  printf(\"%f\\n\", score);\n" +
        "  printf(\"%c\\n\", grade);\n\n" +
        "  return 0;\n" +
        "}\n",

      requirements: [
        {
          type: "regex",
          id: "hasInclude",
          label: "Include <code class='w3-codespan'>stdio.h</code>",
          pattern: "^\\s*#\\s*include\\s*<\\s*stdio\\.h\\s*>",
          flags: "m",
          linePattern: "^\\s*#\\s*include\\s*<\\s*stdio\\.h\\s*>\\s*(?:(//.*)?)\\s*$",
          lineFlags: "m"
        },

        {
          type: "regex",
          id: "hasMain",
          label: "Have <code class='w3-codespan'>int main()</code>",
          pattern: "\\bint\\s+main\\s*\\(\\s*(?:void\\s*)?\\)\\s*\\{",
          flags: ""
        },

        // --------------------
        // studentID (int)
        // --------------------
        {
          type: "regex",
          id: "declStudentID",
          label: "Declare <code class='w3-codespan'>int studentID</code>",
          pattern: "\\bint\\b\\s+[^;\\n]*\\bstudentID\\b\\s*(?:=|,|;)",
          flags: ""
        },
        {
          type: "regex",
          id: "assignStudentID",
          label: "Assign an integer value to <code class='w3-codespan'>studentID</code>",
          pattern:
            "(?:" +
              "\\bint\\b\\s+[^;\\n]*\\bstudentID\\b\\s*=\\s*-?\\d+\\s*(?:,|;)" +
            "|" +
              "\\bstudentID\\s*=\\s*-?\\d+\\s*;" +
            ")",
          flags: ""
        },

        // --------------------
        // score (float, must include a decimal point)
        // --------------------
        {
          type: "regex",
          id: "declScore",
          label: "Declare <code class='w3-codespan'>float score</code>",
          pattern: "\\bfloat\\b\\s+[^;\\n]*\\bscore\\b\\s*(?:=|,|;)",
          flags: ""
        },
        {
          type: "regex",
          id: "assignScore",
          label: "Assign a decimal value to <code class='w3-codespan'>score</code>",
          pattern:
            "(?:" +
              "\\bfloat\\b\\s+[^;\\n]*\\bscore\\b\\s*=\\s*" +
              "-?(?:(?:\\d+\\.\\d+)|(?:\\d+\\.)|(?:\\.\\d+))\\s*(?:[fF])?\\s*(?:,|;)" +
            "|" +
              "\\bscore\\s*=\\s*" +
              "-?(?:(?:\\d+\\.\\d+)|(?:\\d+\\.)|(?:\\.\\d+))\\s*(?:[fF])?\\s*;" +
            ")",
          flags: ""
        },

        // --------------------
        // grade (char, single quotes; LETTER only)
        // --------------------
        {
          type: "regex",
          id: "declGrade",
          label: "Declare <code class='w3-codespan'>char grade</code>",
          pattern: "\\bchar\\b\\s+[^;\\n]*\\bgrade\\b\\s*(?:=|,|;)",
          flags: ""
        },
        {
          type: "regex",
          id: "assignGrade",
          label: "Assign a letter to <code class='w3-codespan'>grade</code>",
          pattern:
            "(?:" +
              "\\bchar\\b\\s+[^;\\n]*\\bgrade\\b\\s*=\\s*'[A-Za-z]'\\s*(?:,|;)" +
            "|" +
              "\\bgrade\\s*=\\s*'[A-Za-z]'\\s*;" +
            ")",
          flags: ""
        },

        // --------------------
        // printing with printf
        // --------------------
        {
          type: "regex",
          id: "printStudentID",
          label: "Print <code class='w3-codespan'>studentID</code> with <code class='w3-codespan'>%d</code> or <code class='w3-codespan'>%i</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*[^)]*\\(*\\s*\\bstudentID\\b\\s*\\)*[^)]*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printScore",
          label: "Print <code class='w3-codespan'>score</code> with <code class='w3-codespan'>%f</code> or <code class='w3-codespan'>%F</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%(?:\\.\\d+)?[fF](?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*[^)]*\\(*\\s*\\bscore\\b\\s*\\)*[^)]*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printGrade",
          label: "Print <code class='w3-codespan'>grade</code> with <code class='w3-codespan'>%c</code>",
          pattern:
            "printf\\s*\\(\\s*\"[^\"]*%c(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*[^)]*\\(*\\s*\\bgrade\\b\\s*\\)*[^)]*\\)\\s*;",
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