// cpp_variables_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "area",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare <code class='w3-codespan'>int</code> variables named <code class='w3-codespan'>length</code> and <code class='w3-codespan'>width</code>, and assign them values</li>" +
        "<li style='margin-top:8px'>Declare <code class='w3-codespan'>int area</code> and calculate it using <code class='w3-codespan'>length * width</code></li>" +
        "<li style='margin-top:8px'>Print the value of <code class='w3-codespan'>area</code> using <code class='w3-codespan'>cout</code></li>" +
        "</ol>" +
        "<p><b>Note:</b> Remember to end a statement with semicolon.",

      starter:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  // Write length here\n" +
        "  // Write width here\n" +
        "  // Write area here (length * width)\n\n" +
        "  // Print area here\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  int length = 4;\n" +
        "  int width = 6;\n" +
        "  int area = length * width;\n\n" +
        "  cout << area;\n" +
        "  return 0;\n" +
        "}\n",

requirements: [
  // include
  {
    type: "regex",
    id: "hasInclude",
    label: "Include iostream",
    // allow extra whitespace/comments and allow other includes; just require iostream appears
    pattern: "^\\s*#\\s*include\\s*<\\s*iostream\\s*>",
    flags: "m"
  },

  // namespace usage: accept either using namespace std; OR using std::cout/endl; OR std::cout used directly
  {
    type: "regex",
    id: "hasStdAccess",
    label: "Access std (using namespace std, or std::cout)",
    pattern:
      "(?:" +
        "\\busing\\s+namespace\\s+std\\s*;"+                      // using namespace std;
      "|" +
        "\\busing\\s+std\\s*::\\s*cout\\s*;"+                     // using std::cout;
      "|" +
        "\\bstd\\s*::\\s*cout\\b"+                                // std::cout used somewhere
      "|" +
        "\\bcout\\b"+                                             // plain cout (starter includes using namespace std)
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

  // length declared (accept: int length; | int length = 4; | int length, width; | int width, length; etc.)
  {
    type: "regex",
    id: "declLength",
    label: "Declare int length",
    pattern:
      "\\bint\\s+" +
      "(?:" +
        "length\\b" +                                             // int length ...
      "|" +
        "[^;\\n]*\\blength\\b[^;\\n]*" +                          // int width, length ...
      ")" +
      "\\s*(?:[;=,])",
    flags: ""
  },

  // length assigned (accept init or later assignment)
  {
    type: "regex",
    id: "assignLength",
    label: "Assign a value to length",
    pattern:
      "(?:" +
        // initialization: int length = <expr>;
        "\\bint\\s+[^;\\n]*\\blength\\b\\s*=\\s*[^;\\n]+;" +
      "|" +
        // later assignment: length = <expr>;
        "\\blength\\s*=\\s*[^;\\n]+;" +
      ")",
    flags: ""
  },

  // width declared
  {
    type: "regex",
    id: "declWidth",
    label: "Declare int width",
    pattern:
      "\\bint\\s+" +
      "(?:" +
        "width\\b" +
      "|" +
        "[^;\\n]*\\bwidth\\b[^;\\n]*" +
      ")" +
      "\\s*(?:[;=,])",
    flags: ""
  },

  // width assigned
  {
    type: "regex",
    id: "assignWidth",
    label: "Assign a value to width",
    pattern:
      "(?:" +
        "\\bint\\s+[^;\\n]*\\bwidth\\b\\s*=\\s*[^;\\n]+;" +
      "|" +
        "\\bwidth\\s*=\\s*[^;\\n]+;" +
      ")",
    flags: ""
  },

  // area declared (accept: int area; | int area = ...; | int length, width, area; though uncommon)
  {
    type: "regex",
    id: "declArea",
    label: "Declare int area",
    pattern:
      "\\bint\\s+" +
      "(?:" +
        "area\\b" +
      "|" +
        "[^;\\n]*\\barea\\b[^;\\n]*" +
      ")" +
      "\\s*(?:[;=,])",
    flags: ""
  },

  // area calculated using length * width (robust, C-style)
  {
    type: "regex",
    id: "assignArea",
    label: "Calculate area using length * width",
    pattern:
      "(?:" +
        // direct multiply (with optional int area = ...; or area = ...;)
        "(?:\\bint\\s+area\\s*=\\s*)?\\(?\\s*(?:length\\s*\\*\\s*width|width\\s*\\*\\s*length)\\s*\\)?\\s*;" +
      "|" +
        "\\barea\\s*=\\s*\\(?\\s*(?:length\\s*\\*\\s*width|width\\s*\\*\\s*length)\\s*\\)?\\s*;" +
      "|" +
        // staged: area = length; area = area * width;
        "\\barea\\s*=\\s*length\\s*;[\\s\\S]*?\\barea\\s*=\\s*area\\s*\\*\\s*width\\s*;" +
      "|" +
        // staged: area = width; area = area * length;
        "\\barea\\s*=\\s*width\\s*;[\\s\\S]*?\\barea\\s*=\\s*area\\s*\\*\\s*length\\s*;" +
      "|" +
        // compound: area = length; area *= width;
        "\\barea\\s*=\\s*length\\s*;[\\s\\S]*?\\barea\\s*\\*=\\s*width\\s*;" +
      "|" +
        // compound: area = width; area *= length;
        "\\barea\\s*=\\s*width\\s*;[\\s\\S]*?\\barea\\s*\\*=\\s*length\\s*;" +
      ")",
    flags: ""
  },

  // print area with cout (single statement; accept std::cout or cout; allow extra streaming like << endl)
  {
    type: "regex",
    id: "printsArea",
    label: "Print area with cout",
    pattern:
      "(?:^|[;\\n\\r])\\s*" +                                      // start of statement-ish
      "(?:std\\s*::\\s*)?cout\\s*<<" +
      "[^;]*\\barea\\b[^;]*" +                                     // area appears in the same cout statement
      ";",
    flags: "m"
  },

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
