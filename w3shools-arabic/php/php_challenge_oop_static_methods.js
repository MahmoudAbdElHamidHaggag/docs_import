window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "oop_static_methods",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class named <code class='w3-codespan'>Calc</code> with a <code class='w3-codespan'>public static</code> method <code class='w3-codespan'>add($a, $b)</code> that returns the sum</li>" +
        "<li style='margin-top:8px'>Without creating an object, call <code class='w3-codespan'>Calc::add(5, 7)</code> and <code class='w3-codespan'>Calc::add(10, 20)</code> and print each result on its own line</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>12</code><br><code class='w3-codespan'>30</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "class Calc {\n" +
        "  public static function add($a, $b) {\n" +
        "    return $a + $b;\n" +
        "  }\n" +
        "}\n" +
        "echo Calc::add(5, 7) . \"\\n\";\n" +
        "echo Calc::add(10, 20) . \"\\n\";\n" +
        "?>\n",
      expectedOutput: "12\n30",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "staticAdd",
          label: "Declare <strong>static</strong> method <strong>add()</strong> in class Calc",
          pattern: "^[^/#\\n]*\\bstatic\\s+(public\\s+)?function\\s+add\\s*\\(",
          flags: "im",
          linePattern: "\\bstatic\\b[^;{]*\\bfunction\\s+add\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "callStatic",
          label: "Call it with <strong>Calc::add()</strong> twice",
          pattern: "^[^/#\\n]*\\bCalc\\s*::\\s*add\\s*\\([\\s\\S]*?\\bCalc\\s*::\\s*add\\s*\\(",
          flags: "im",
          linePattern: "\\bCalc\\s*::\\s*add\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
