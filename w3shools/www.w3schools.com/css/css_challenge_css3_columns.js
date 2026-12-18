window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "columns_newspaper",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.newspaper</code> column-count to <strong>3</strong></li>" +
        "<li style='margin-top:8px'>Set the column-gap to <strong>40px</strong></li>" +
        "<li style='margin-top:8px'>Set the column-rule to <strong>1px solid lightgray</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".newspaper {\n" +
        "  /* column-count, column-gap, column-rule */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"newspaper\">\n" +
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla luctus aliquam dolor, eu lacinia lorem placerat vulputate. Duis felis orci, pulvinar id metus ut, rutrum luctus orci. Cras porttitor imperdiet nunc, at ultricies tellus laoreet sit amet. Sed auctor cursus massa at porta.\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".newspaper {\n" +
        "  column-count: 3;\n" +
        "  column-gap: 40px;\n" +
        "  column-rule: 1px solid lightgray;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"newspaper\">\n" +
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla luctus aliquam dolor, eu lacinia lorem placerat vulputate. Duis felis orci, pulvinar id metus ut, rutrum luctus orci. Cras porttitor imperdiet nunc, at ultricies tellus laoreet sit amet. Sed auctor cursus massa at porta.\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasCount", label: "Set column-count to <strong>3</strong>", pattern: "\\.newspaper\\s*\\{[^}]*column-count\\s*:\\s*3", flags: "i", linePattern: "column-count\\s*:\\s*3", lineFlags: "i" },
        { type: "regex", id: "hasGap", label: "Set column-gap to <strong>40px</strong>", pattern: "\\.newspaper\\s*\\{[^}]*column-gap\\s*:\\s*40px", flags: "i", linePattern: "column-gap\\s*:\\s*40px", lineFlags: "i" },
        { type: "regex", id: "hasRule", label: "Set column-rule to <strong>1px solid lightgray</strong>", pattern: "\\.newspaper\\s*\\{[^}]*column-rule\\s*:\\s*1px\\s+solid\\s+lightgray", flags: "i", linePattern: "column-rule\\s*:\\s*1px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "column-width\\s*:", flags: "i", msg: "Use <code class='w3-codespan'>column-count</code> to specify the number of columns. <code class='w3-codespan'>column-width</code> sets a suggested width instead." }
      ]
    }
  ]
};
