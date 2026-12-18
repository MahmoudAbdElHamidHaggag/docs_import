qobjects = [
  {
    question: "By default, how many different pixels make a screenshot test fail?",
    options: ["One","100","1% of all pixels","None, small differences are always allowed"],
    correct: 0
  },
  {
    fillintheblanks: "exercise_visual_options1.htm"
  },
  {
    draganddroptext: "<code>await expect(page).toHaveScreenshot({<br>&nbsp;&nbsp;___: [page.getByTestId('product')],<br>});</code>",
    draganddropquestion: "Complete the code to cover the products with a box before the comparison.",
    options: ["mask","hide","maxDiffPixels","maskColor"],
    correct: [0]
  },
  {
    question: "Why does a baseline made on Windows not match a screenshot taken on Linux in CI?",
    options: ["Linux cannot read PNG files","Each operating system draws fonts and edges a little differently","CI deletes the baselines before the run","Windows saves smaller screenshots"],
    correct: 1
  }
];
