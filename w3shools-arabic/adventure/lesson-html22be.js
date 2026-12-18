window.questLesson = {
  language: "html",
  title: "What is an Element",
  steps: [
    {
      type: "learn",
      diagram: [["<p>", "Opening tag"], ["Hello World!", "Content"], ["</p>", "Closing tag"]],
      speech:
        "<p>An HTML element is content wrapped in tags.</p>" +
        "<p>It has three parts: an opening tag, the content, and a closing tag.</p>" +
        "<p>Think of it like a sandwich. The tags are the bread. The content is the filling.</p>"
    },
    {
      type: "choice",
      speech: "<p>What are the three parts of an HTML element?</p>",
      options: ["Tag, class, id", "Header, body, footer", "Open, save, close", "Opening tag, content, closing tag"],
      correct: 3,
      whyCorrect: "An HTML element usually has an opening tag, some content, and a closing tag, like `<p>Hello</p>`.",
      whyWrong:
        "Think about how an HTML element is written: it starts with an opening tag, contains the content, and ends with a closing tag. Things like classes and IDs can be added, but they are not the three basic parts."
    },
    {
      type: "learn",
      speech:
        "<p>Every HTML element starts with an opening tag.</p>" +
        "<p>Here's an example: <code>&lt;p&gt;</code></p>" +
        "<p>The letter between <code>&lt;</code> and <code>&gt;</code> is called the tag name.</p>" +
        "<p>Let's see it in action on the next page!</p>"
    },
    {
      type: "learn",
      speech:
        "<p>The tag name <code>p</code> creates a paragraph.</p>" +
        "<p>Below, you can see the HTML code and how it is displayed in the browser:</p>",
      code: "<p>Hello World!</p>"
    },
    {
      type: "learn",
      speech:
        "<p>The closing tag tells the browser where the element ends.</p>" +
        "<p>It looks almost the same as the opening tag, but it has a forward slash <code>/</code> before the tag name: <code>&lt;/p&gt;</code></p>" +
        "<p>Without the slash, it would be another opening tag.</p>"
    },
    {
      type: "fill",
      code: false,
      speech: "<p>Complete the sentence:</p>",
      text: "Closing tags use a [blank] symbol.",
      tiles: ["*", "/", "!", "#"],
      answer: ["/"],
      whyCorrect: "Closing tags use a forward slash `/` before the tag name, like `</p>`.",
      whyWrong: "Look at the difference between `<p>` and `</p>`. The `/` tells the browser that this is the closing tag."
    },
    {
      type: "fill",
      code: true,
      speech: "<p>Create a paragraph that says \"Hello World!\"</p>",
      text: "[blank][blank][blank]",
      tiles: ["</p>", "Hello World!", "<p>"],
      answer: ["<p>", "Hello World!", "</p>"],
      whyCorrect: "The `<p>` tag creates a paragraph, and \"Hello World!\" is the content inside it.",
      whyWrong: "Remember, a paragraph starts with `<p>` and ends with `</p>`. Put the text you want to display between the two tags."
    },
    {
      type: "output",
      speech: "<p>What will this HTML code show on the page:</p>",
      speechCode: "<h1>Hello!</h1>\n<p>HTML is easy!</p>",
      options: [
        "<p>Hello!</p><h1>HTML is easy!</h1>",
        "<h1>Hello!</h1><p>HTML is easy!</p>",
        "<p>&lt;h1&gt;Hello!&lt;/h1&gt;</p><p>&lt;p&gt;HTML is easy!&lt;/p&gt;</p>",
        "<p>Hello!</p><p>HTML is easy!</p>"
      ],
      correct: 1,
      whyCorrect: "The `<h1>` element shows Hello! as a big heading. The `<p>` element shows HTML is easy! as a normal paragraph below it.",
      whyWrong:
        "The browser does not show the tags. It shows the `<h1>` content as a big heading and the `<p>` content as a normal paragraph, in the same order as the code."
    },
    {
      type: "error",
      speech: "<p>One of the lines below has an error. Tap the line that is wrong.</p>",
      lines: ["<p>Thank you!</p>", "<p>Thank you!", "<p>Thanks!</p>"],
      correct: 1,
      whyCorrect: "The paragraph is missing its closing `</p>` tag. A complete paragraph should have both an opening and a closing tag.",
      whyWrong: "Look for the line that starts a paragraph with `<p>` but does not close it with `</p>`. The other paragraphs have both tags."
    }
  ]
};
