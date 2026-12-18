window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "buttons_basic",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;button&gt;</code> element with the text <strong>Click Me</strong></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>onclick</code> attribute that runs <strong>alert('Hello!')</strong></li>" +
        "<li style='margin-top:8px'>Add a second <code class='w3-codespan'>&lt;button&gt;</code> with the text <strong>Disabled</strong></li>" +
        "<li style='margin-top:8px'>Add the <code class='w3-codespan'>disabled</code> attribute to the second button</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>HTML Buttons</h1>\n" +
        "\n" +
        "<!-- Add buttons here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>HTML Buttons</h1>\n" +
        "\n" +
        "<button onclick=\"alert('Hello!')\">Click Me</button>\n" +
        "<button disabled>Disabled</button>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasButton", label: "Add a <code class=\"w3-codespan\">&lt;button&gt;</code> with text <strong>Click Me</strong>", pattern: "<button[^>]*>\\s*Click Me\\s*</button>", flags: "i", linePattern: "Click Me", lineFlags: "i" },
        { type: "regex", id: "hasOnclick", label: "Add <code class=\"w3-codespan\">onclick</code> that runs <strong>alert('Hello!')</strong> to the <strong>Click Me</strong> button", pattern: "<button[^>]*onclick\\s*=\\s*[\"']alert\\s*\\([^>]*>\\s*Click Me\\s*</button>", flags: "i", linePattern: "onclick", lineFlags: "i" },
        { type: "regex", id: "hasDisabledBtn", label: "Add a second button with text <strong>Disabled</strong>", pattern: "<button[^>]*>\\s*Disabled\\s*</button>", flags: "i", linePattern: "Disabled", lineFlags: "i" },
        { type: "regex", id: "hasDisabled", label: "Add the <code class=\"w3-codespan\">disabled</code> attribute to the second button", pattern: "<button[^>]*\\sdisabled(?=[\\s>])[^>]*>\\s*Disabled\\s*</button>", flags: "i", linePattern: "disabled", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<button>[\\s\\S]*Click Me[\\s\\S]*</button>(?![\\s\\S]*onclick)", flags: "i", msg: "Add an <code class='w3-codespan'>onclick</code> attribute to the Click Me button." },
        { pattern: "disabled\\s*=\\s*[\"']disabled[\"']", flags: "i", msg: "The <code class='w3-codespan'>disabled</code> attribute doesn't need a value - just write <code class='w3-codespan'>disabled</code> by itself." }
      ]
    }
  ]
};
