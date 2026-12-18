window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "layout_structure",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;header&gt;</code> with an <code class='w3-codespan'>&lt;h1&gt;</code> containing <strong>My Website</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;nav&gt;</code> with links to <strong>#home</strong>, <strong>#about</strong>, and <strong>#contact</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;section&gt;</code> containing an <code class='w3-codespan'>&lt;article&gt;</code> with an <code class='w3-codespan'>&lt;h2&gt;</code> and a <code class='w3-codespan'>&lt;p&gt;</code></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;footer&gt;</code> with a paragraph containing <strong>Copyright 2026</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<!-- Build the layout here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<header>\n" +
        "  <h1>My Website</h1>\n" +
        "</header>\n" +
        "\n" +
        "<nav>\n" +
        "  <a href=\"#home\">Home</a>\n" +
        "  <a href=\"#about\">About</a>\n" +
        "  <a href=\"#contact\">Contact</a>\n" +
        "</nav>\n" +
        "\n" +
        "<section>\n" +
        "  <article>\n" +
        "    <h2>Welcome</h2>\n" +
        "    <p>This is my website.</p>\n" +
        "  </article>\n" +
        "</section>\n" +
        "\n" +
        "<footer>\n" +
        "  <p>Copyright 2026</p>\n" +
        "</footer>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasHeader", label: "Add a <code class=\"w3-codespan\">&lt;header&gt;</code> with <strong>My Website</strong>", pattern: "<header>[\\s\\S]*<h1>[\\s\\S]*My Website[\\s\\S]*</h1>[\\s\\S]*</header>", flags: "i", linePattern: "</?header>|<h1>", lineFlags: "i" },
        { type: "regex", id: "hasNav", label: "Add a <code class=\"w3-codespan\">&lt;nav&gt;</code> with three links", pattern: "<nav>[\\s\\S]*<a[^>]*href\\s*=\\s*[\"']#home[\"'][\\s\\S]*<a[^>]*href\\s*=\\s*[\"']#about[\"'][\\s\\S]*<a[^>]*href\\s*=\\s*[\"']#contact[\"'][\\s\\S]*</nav>", flags: "i", linePattern: "</?nav>|<a ", lineFlags: "i" },
        { type: "regex", id: "hasSection", label: "Add a <code class=\"w3-codespan\">&lt;section&gt;</code> containing an <code class=\"w3-codespan\">&lt;article&gt;</code>", pattern: "<section>[\\s\\S]*<article>[\\s\\S]*<h2>[\\s\\S]*</h2>[\\s\\S]*<p>[\\s\\S]*</p>[\\s\\S]*</article>[\\s\\S]*</section>", flags: "i", linePattern: "</?section>|</?article>|<h2>|<p>", lineFlags: "i" },
        { type: "regex", id: "hasFooter", label: "Add a <code class=\"w3-codespan\">&lt;footer&gt;</code> with <strong>Copyright 2026</strong>", pattern: "<footer>[\\s\\S]*Copyright 2026[\\s\\S]*</footer>", flags: "i", linePattern: "</?footer>|Copyright", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<div[^>]*>[\\s\\S]*My Website", flags: "i", msg: "Use semantic elements like <code class='w3-codespan'>&lt;header&gt;</code> instead of <code class='w3-codespan'>&lt;div&gt;</code> for page layout." },
        { pattern: "<article>[\\s\\S]*<section>", flags: "i", msg: "The <code class='w3-codespan'>&lt;article&gt;</code> should be <strong>inside</strong> the <code class='w3-codespan'>&lt;section&gt;</code>, not the other way around." }
      ]
    }
  ]
};
