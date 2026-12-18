window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "tables_basic",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add the first table row (<code class='w3-codespan'>&lt;tr&gt;</code>) with two <code class='w3-codespan'>&lt;th&gt;</code> cells: <strong>Name</strong> and <strong>Country</strong></li>" +
        "<li style='margin-top:8px'>Add a second row with two <code class='w3-codespan'>&lt;td&gt;</code> cells: <strong>Maria Anders</strong> and <strong>Germany</strong></li>" +
        "<li style='margin-top:8px'>Add a third row with two <code class='w3-codespan'>&lt;td&gt;</code> cells: <strong>Francisco Chang</strong> and <strong>Mexico</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +        
        "table, th, td {\n" +        
        "border: 1px solid black;\n" +
        "}\n" +
        "</style>\n" +        
        "</head>\n" +        
        "<body>\n" +
        "\n" +
        "<h1>Contacts</h1>\n" +
        "\n" +
        "<table>\n" +
        "  <!-- Add rows here -->\n" +
        "</table>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +        
        "table, th, td {\n" +        
        "border: 1px solid black;\n" +
        "}\n" +
        "</style>\n" +        
        "</head>\n" +        
        "<body>\n" +
        "\n" +
        "<h1>Contacts</h1>\n" +
        "\n" +
        "<table>\n" +
        "  <tr>\n" +
        "    <th>Name</th>\n" +
        "    <th>Country</th>\n" +
        "  </tr>\n" +
        "  <tr>\n" +
        "    <td>Maria Anders</td>\n" +
        "    <td>Germany</td>\n" +
        "  </tr>\n" +
        "  <tr>\n" +
        "    <td>Francisco Chang</td>\n" +
        "    <td>Mexico</td>\n" +
        "  </tr>\n" +
        "</table>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasHeaderRow", label: "Add the first row with <code class=\"w3-codespan\">&lt;th&gt;</code> cells: <strong>Name</strong> and <strong>Country</strong>", pattern: "<table>(?:(?!<tr[\\s>])[\\s\\S])*<tr>(?:(?!</tr>)[\\s\\S])*?<th>(?:(?!</tr>)[\\s\\S])*?Name(?:(?!</tr>)[\\s\\S])*?</th>(?:(?!</tr>)[\\s\\S])*?<th>(?:(?!</tr>)[\\s\\S])*?Country(?:(?!</tr>)[\\s\\S])*?</th>(?:(?!</tr>)[\\s\\S])*?</tr>", flags: "i", linePattern: "</?tr>|</?th>", lineFlags: "i" },
        { type: "regex", id: "hasRow1", label: "Add a second row with <strong>Maria Anders</strong> and <strong>Germany</strong>", pattern: "<table>(?:(?!<tr[\\s>])[\\s\\S])*<tr[\\s>](?:(?!<tr[\\s>])[\\s\\S])*<tr>(?:(?!</tr>)[\\s\\S])*?<td>(?:(?!</tr>)[\\s\\S])*?Maria Anders(?:(?!</tr>)[\\s\\S])*?</td>(?:(?!</tr>)[\\s\\S])*?<td>(?:(?!</tr>)[\\s\\S])*?Germany(?:(?!</tr>)[\\s\\S])*?</td>(?:(?!</tr>)[\\s\\S])*?</tr>", flags: "i", linePattern: "</?tr>|</?td>|Maria Anders|Germany", lineFlags: "i" },
        { type: "regex", id: "hasRow2", label: "Add a third row with <strong>Francisco Chang</strong> and <strong>Mexico</strong>", pattern: "<table>(?:(?!<tr[\\s>])[\\s\\S])*<tr[\\s>](?:(?!<tr[\\s>])[\\s\\S])*<tr[\\s>](?:(?!<tr[\\s>])[\\s\\S])*<tr>(?:(?!</tr>)[\\s\\S])*?<td>(?:(?!</tr>)[\\s\\S])*?Francisco Chang(?:(?!</tr>)[\\s\\S])*?</td>(?:(?!</tr>)[\\s\\S])*?<td>(?:(?!</tr>)[\\s\\S])*?Mexico(?:(?!</tr>)[\\s\\S])*?</td>(?:(?!</tr>)[\\s\\S])*?</tr>", flags: "i", linePattern: "</?tr>|</?td>|Francisco Chang|Mexico", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<td>\\s*Name\\s*</td>", flags: "i", msg: "Use <code class='w3-codespan'>&lt;th&gt;</code> for header cells, not <code class='w3-codespan'>&lt;td&gt;</code>." },
        { pattern: "<th>\\s*(?:Maria Anders|Germany|Francisco Chang|Mexico)", flags: "i", msg: "Data cells should use <code class='w3-codespan'>&lt;td&gt;</code>, not <code class='w3-codespan'>&lt;th&gt;</code>. Reserve <code class='w3-codespan'>&lt;th&gt;</code> for headers." },
        { pattern: "Francisco Chang[\\s\\S]*Maria Anders", flags: "i", msg: "<strong>Maria Anders</strong> goes in the second row and <strong>Francisco Chang</strong> in the third." }
      ]
    }
  ]
};
