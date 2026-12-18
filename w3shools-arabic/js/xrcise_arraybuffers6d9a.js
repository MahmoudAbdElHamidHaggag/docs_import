qobjects = [
  {
    question: "How do you read and write the data in an ArrayBuffer?",
    options: [
      "With the ArrayBuffer's own <code>get()</code> and <code>set()</code> methods",
      "With <code>push()</code> and <code>pop()</code>",
      "With a view, like a typed array or a DataView"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_arraybuffers1.htm"
  },
  {
    question: "How many Int32 values fit in this buffer?<br><code class='codeblock'>const myBuf = new ArrayBuffer(12);<br>const view = new Int32Array(myBuf);</code>",
    options: [
      "<code>12</code>",
      "<code>3</code>",
      "<code>4</code>",
      "<code>48</code>"
    ],
    correct: 1
  },
  {
    question: "What does <code class='w3-codespan'>myBuf.slice(2, 5)</code> return?",
    options: [
      "A new ArrayBuffer with a copy of bytes 2, 3 and 4",
      "A view that shares memory with <code>myBuf</code>",
      "A new ArrayBuffer with a copy of bytes 2, 3, 4 and 5"
    ],
    correct: 0
  }
]
