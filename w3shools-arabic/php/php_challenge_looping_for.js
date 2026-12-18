window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "looping_for",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>for</code> loop with a counter <code class='w3-codespan'>$x</code> that starts at <strong>2</strong>, runs as long as <code class='w3-codespan'>$x</code> is less than or equal to <strong>10</strong>, and goes up by <strong>2</strong> each time</li>" +
        "<li style='margin-top:8px'>Inside the loop, print <code class='w3-codespan'>$x</code> followed by a new line (<code class='w3-codespan'>\"\\n\"</code>)</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print the even numbers on separate lines:<br><code class='w3-codespan'>2</code> <code class='w3-codespan'>4</code> <code class='w3-codespan'>6</code> <code class='w3-codespan'>8</code> <code class='w3-codespan'>10</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "for ($x = 2; $x <= 10; $x += 2) {\n" +
        "  echo $x . \"\\n\";\n" +
        "}\n" +
        "?>\n",
      expectedOutput: "2\n4\n6\n8\n10",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "forLoop",
          label: "Use a <strong>for</strong> loop with a counter",
          pattern: "^[^/#\\n]*\\bfor\\s*\\([^;)]*\\$\\w+[^;)]*;[^;)]*\\$\\w+[^;)]*;[^)]*\\$\\w+[^)]*\\)",
          flags: "im",
          linePattern: "\\bfor\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "printInLoop",
          label: "Print the counter <strong>inside the loop</strong>",
          pattern: "^[^/#\\n]*\\bfor\\s*\\([^)]*\\)[\\s\\S]*\\b(echo|print|printf)\\b[^;]*\\$\\w+",
          flags: "im",
          linePattern: "\\b(echo|print)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
