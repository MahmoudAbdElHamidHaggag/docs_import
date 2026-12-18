qobjects = [
  {
    question: "What does <code>ngTemplateOutlet</code> do?",
    options: [
      "Renders a &lt;ng-template&gt; at a specific place",
      "Creates a new component dynamically",
      "Defines a pipe"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>&lt;ng-container<br>&nbsp;&nbsp;[ngTemplateOutlet]=\"tmpl\"<br>&nbsp;&nbsp;___=\"{ $implicit: item \"&gt;<br>&lt;/ng-container&gt;</code>",
    draganddropquestion: "Which input passes context to the template?",
    options: [
      "<code>[ngTemplateOutletContext]</code>",
      "<code>[context]</code>",
      "<code>[templateContext]</code>"
    ],
    correct: [0]
  }
]
