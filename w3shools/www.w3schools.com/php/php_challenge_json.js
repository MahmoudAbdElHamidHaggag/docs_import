window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "json",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an associative array with <code class='w3-codespan'>name</code> = <strong>Ann</strong> and <code class='w3-codespan'>age</code> = <strong>25</strong> and print it as JSON with <code class='w3-codespan'>json_encode()</code></li>" +
        "<li style='margin-top:8px'>Decode the string <code class='w3-codespan'>'{\"city\":\"Oslo\",\"country\":\"Norway\"}'</code> into an array with <code class='w3-codespan'>json_decode()</code> (second parameter <code class='w3-codespan'>true</code>) and print the city and the country, one per line</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>{\"name\":\"Ann\",\"age\":25}</code><br><code class='w3-codespan'>Oslo</code><br><code class='w3-codespan'>Norway</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$person = array(\"name\" => \"Ann\", \"age\" => 25);\n" +
        "echo json_encode($person) . \"\\n\";\n" +
        "$json = '{\"city\":\"Oslo\",\"country\":\"Norway\"}';\n" +
        "$data = json_decode($json, true);\n" +
        "echo $data[\"city\"] . \"\\n\";\n" +
        "echo $data[\"country\"] . \"\\n\";\n" +
        "?>\n",
      expectedOutput: "{\"name\":\"Ann\",\"age\":25}\nOslo\nNorway",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "jsonEncode",
          label: "Print the array with <strong>json_encode()</strong>",
          pattern: "^[^/#\\n]*\\bjson_encode\\s*\\(",
          flags: "im",
          linePattern: "\\bjson_encode\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "jsonDecode",
          label: "Decode the string with <strong>json_decode()</strong> into an array",
          pattern: "^[^/#\\n]*\\bjson_decode\\s*\\([^;]*(\\btrue\\b|\\b1\\b|JSON_OBJECT_AS_ARRAY)",
          flags: "im",
          linePattern: "\\bjson_decode\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
