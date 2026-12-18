qobjects = [
  {
    draganddroptext: "<code>// Using a string literal type<br>type Direction = <code>___</code>;</code>",
    draganddropquestion: "Drag and drop the correct literal type for compass directions.",
    options: ["<code>'north' | 'south' | 'east' | 'west'</code>", "<code>string</code>", "<code>enum</code>", "<code>'direction'</code>"],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_literal_types1.htm"
  },
  {
    question: "What is the primary benefit of using literal types in TypeScript?",
    options: [
      "They allow more precise type-checking by restricting values to specific literals",
      "They take up less memory than regular types",
      "They allow for dynamic typing at runtime",
      "They are faster to compile than regular types"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>function setAlignment(alignment: <code>___</code>) {<br>&nbsp;&nbsp;// ...<br>}</code>",
    draganddropquestion: "Drag and drop the correct literal type for text alignment.",
    options: ["<code>string</code>", "<code>AlignmentEnum</code>", "<code>'left' | 'center' | 'right'</code>", "<code>any</code>"],
    correct: [2]
  }
];
