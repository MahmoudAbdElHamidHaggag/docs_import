(function () {
  "use strict";

  var SVGNS = "http://www.w3.org/2000/svg";
  var LANE_CLASS = ["ga-l0", "ga-l1", "ga-l2"];

  var SCENES = {
    staging: {
      type: "areas",
      label: "How changes go from the working folder to the staging area and into the repository",
      intro: "You have changed index.html and style.css. The changes are only in your working folder. Click the steps to see what each command does.",
      start: { files: { "index.html": { work: "mod" }, "style.css": { work: "mod" } }, commits: [] },
      steps: [
        { cmd: "git add index.html", text: "git add puts a copy of index.html in the staging area. The file is still in your working folder.", files: { "index.html": { work: "mod", stage: "mod" } } },
        { cmd: "git add style.css", text: "style.css is staged too. Both changes will go into the next commit.", files: { "style.css": { work: "mod", stage: "mod" } } },
        { cmd: "git commit -m \"Update page\"", text: "git commit saves what is staged as a new commit in the repository. Your files now match the last commit.", files: { "index.html": { work: "ok", repo: "ok" }, "style.css": { work: "ok", repo: "ok" } }, commit: "Commit: Update page" }
      ]
    },
    branch: {
      type: "graph",
      label: "Creating a branch, switching to it and committing on it",
      intro: "Click the steps to see what each command does to the history.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"]], refs: { main: "C2" }, head: "main" },
      steps: [
        { cmd: "git branch hello", text: "A branch is just a label on a commit. The new label hello points at the same commit as main.", refs: { hello: "C2" } },
        { cmd: "git switch hello", text: "HEAD moves to hello. New commits will now go on the hello branch.", head: "hello" },
        { cmd: "git commit", text: "The new commit C3 is added to hello. main still points at C2.", add: [["C3", 2, 1, "C2"]], refs: { hello: "C3" } },
        { cmd: "git switch main", text: "Back on main: your files look like C2 again. The work on hello is safe.", head: "main" },
        { cmd: "git commit", text: "A commit on main (C4) makes the two branches go different ways.", add: [["C4", 3, 0, "C2"]], refs: { main: "C4" } }
      ]
    },
    fastforward: {
      type: "graph",
      label: "A fast-forward merge: the main label moves forward to the hotfix commit",
      intro: "hotfix has one new commit (C3). main has nothing new since hotfix was created. Click the step to merge.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 0, "C2"]], refs: { main: "C2", hotfix: "C3" }, head: "main" },
      steps: [
        { cmd: "git merge hotfix", text: "main has no commits of its own, so Git just moves the main label forward to C3. This is called a fast-forward. No new commit is needed.", refs: { main: "C3" } }
      ]
    },
    merge: {
      type: "graph",
      label: "A merge commit that joins two branches",
      intro: "Both main and feature have new commits since they split at C2. Click the steps to merge them.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 1, "C2"], ["C4", 2, 0, "C2"]], refs: { main: "C4", feature: "C3" }, head: "feature" },
      steps: [
        { cmd: "git switch main", text: "First go to the branch you want to merge into: main.", head: "main" },
        { cmd: "git merge feature", text: "Git makes a merge commit (M) with two parents, C4 and C3. main moves to M. feature still points at C3.", add: [["M", 3, 0, "C4", "C3"]], refs: { main: "M" } }
      ]
    },
    rebase: {
      type: "graph",
      label: "Rebasing a branch onto main",
      intro: "feature (C3, C4) was started from C2. Since then, main got a new commit C5. Click the steps to see how rebase moves your commits.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 1, "C2"], ["C4", 3, 1, "C3"], ["C5", 2, 0, "C2"]], refs: { main: "C5", feature: "C4" }, head: "feature" },
      steps: [
        { cmd: "git rebase main", text: "Rebase copies C3 and C4 on top of C5. The copies (C3' and C4') are new commits.", add: [["C3'", 3, 0, "C5"], ["C4'", 4, 0, "C3'"]], refs: { feature: "C4'" }, ghost: ["C3", "C4"] },
        { cmd: "the old commits are gone", text: "The old C3 and C4 are no longer on any branch. The history is now one straight line.", remove: ["C3", "C4"] }
      ]
    },
    stash: {
      type: "areas",
      areas: ["work", "stash"],
      areaNames: { work: "Working folder", stash: "Stash" },
      label: "git stash puts your unfinished changes aside, and git stash pop brings them back",
      intro: "You are halfway through changing index.html and style.css when an urgent bug comes in. Click the steps.",
      start: { files: { "index.html": { work: "mod" }, "style.css": { work: "mod" } }, commits: [] },
      steps: [
        { cmd: "git stash", text: "Your changes are saved in the stash. The working folder is clean again, like the last commit.", files: { "index.html": { work: "ok", stash: "mod" }, "style.css": { work: "ok", stash: "mod" } } },
        { cmd: "fix the bug and commit", text: "With a clean folder you can switch branches, fix the bug and commit, without mixing in your unfinished work.", files: {} },
        { cmd: "git stash pop", text: "git stash pop puts the changes back in your working folder and removes them from the stash.", files: { "index.html": { work: "mod" }, "style.css": { work: "mod" } } }
      ]
    },
    tagging: {
      type: "graph",
      label: "A tag is a fixed label on one commit",
      intro: "You are about to release version 1.0. Click the steps.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 0, "C2"]], refs: { main: "C3" }, head: "main" },
      steps: [
        { cmd: "git tag v1.0", text: "The tag v1.0 is put on the current commit, C3.", refs: { "tag:v1.0": "C3" } },
        { cmd: "git commit", text: "main moves on to C4, but the tag stays on C3. A tag never moves, so v1.0 always means this exact version.", add: [["C4", 3, 0, "C3"]], refs: { main: "C4" } }
      ]
    },
    amend: {
      type: "graph",
      label: "git commit --amend replaces the last commit with a new one",
      intro: "You just made commit C3, then noticed a typo in the message. Click the step.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 0, "C2"]], refs: { main: "C3" }, head: "main" },
      steps: [
        { cmd: "git commit --amend", text: "Git makes a new commit, C3', with the fixed message (and any newly staged changes). main moves to it.", add: [["C3'", 2, 1, "C2"]], refs: { main: "C3'" }, ghost: ["C3"] },
        { cmd: "the old commit is gone", text: "The old C3 is no longer on any branch. Only amend commits you have not pushed yet.", remove: ["C3"], move: { "C3'": [2, 0] } }
      ]
    },
    revert: {
      type: "graph",
      label: "git revert adds a new commit that undoes an earlier one",
      intro: "Commit C3 added a bug. Click the step to undo it safely.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 0, "C2"]], refs: { main: "C3" }, head: "main" },
      steps: [
        { cmd: "git revert C3", text: "Git adds a new commit, R, that does the opposite of C3. C3 is still in the history, so nothing is rewritten. This is safe on shared branches.", add: [["R", 3, 0, "C3"]], refs: { main: "R" }, marks: { C3: "bad" } }
      ]
    },
    cherrypick: {
      type: "graph",
      label: "git cherry-pick copies one commit to another branch",
      intro: "C3 on feature is a small fix that main needs now, without the rest of feature. Click the steps.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 1, "C2"], ["C5", 3, 1, "C3"], ["C4", 2, 0, "C2"]], refs: { main: "C4", feature: "C5" }, head: "feature" },
      steps: [
        { cmd: "git switch main", text: "Go to the branch that should get the commit.", head: "main" },
        { cmd: "git cherry-pick C3", text: "Git copies the changes of C3 into a new commit, C3', on main. C5 is not copied.", add: [["C3'", 3, 0, "C4"]], refs: { main: "C3'" } }
      ]
    },
    push: {
      type: "graph",
      label: "git push sends your new commits to the remote and moves origin/main",
      intro: "origin/main shows where main was on the remote the last time you talked to it. Click the steps.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"]], refs: { main: "C2", "origin/main": "C2" }, head: "main" },
      steps: [
        { cmd: "git commit", text: "Your new commit C3 is only on your computer. origin/main still points at C2.", add: [["C3", 2, 0, "C2"]], refs: { main: "C3" } },
        { cmd: "git push", text: "git push sends C3 to the remote. Now the remote main is at C3 too, and so is origin/main.", refs: { "origin/main": "C3" } }
      ]
    },
    pull: {
      type: "graph",
      label: "git pull is git fetch followed by git merge",
      intro: "Someone else has pushed a new commit to the remote. Your computer does not know about it yet. Click the steps.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"]], refs: { main: "C2", "origin/main": "C2" }, head: "main" },
      steps: [
        { cmd: "git fetch", text: "git fetch downloads the new commit C3 and moves origin/main to it. Your main and your files do not change yet.", add: [["C3", 2, 0, "C2"]], refs: { "origin/main": "C3" } },
        { cmd: "git merge origin/main", text: "Merging moves main forward to C3, and your files are updated. git pull does both steps in one command.", refs: { main: "C3" } }
      ]
    },
    commit: {
      type: "graph",
      label: "Each commit points back to the commit before it",
      intro: "Your project has one commit, C1. Click the steps to add more.",
      start: { add: [["C1", 0, 0]], refs: { main: "C1" }, head: "main" },
      steps: [
        { cmd: "git commit", text: "A new commit, C2, is a snapshot of your staged files. It points back to its parent, C1. main and HEAD move to C2.", add: [["C2", 1, 0, "C1"]], refs: { main: "C2" } },
        { cmd: "git commit", text: "C3 points back to C2. Following the arrows backwards gives you the whole history of the project.", add: [["C3", 2, 0, "C2"]], refs: { main: "C3" } }
      ]
    },
    reset: {
      type: "graph",
      label: "git reset moves the branch back to an earlier commit",
      intro: "You want to undo your last commit, C3. Click the step.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 0, "C2"]], refs: { main: "C3" }, head: "main" },
      steps: [
        { cmd: "git reset HEAD~1", text: "main moves back to C2, and C3 is no longer on the branch. With --soft its changes stay staged, by default they stay in your files, and with --hard they are thrown away.", refs: { main: "C2" }, ghost: ["C3"] }
      ]
    },
    resetlog: {
      type: "graph",
      label: "Find a commit in the log, then reset the branch to it",
      intro: "main has four commits, and you want to go back to C2. Click the steps.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 0, "C2"], ["C4", 3, 0, "C3"]], refs: { main: "C4" }, head: "main" },
      steps: [
        { cmd: "git log --oneline", text: "The log shows one line per commit with its short hash. You pick C2 and copy its hash.", marks: { C2: "good" } },
        { cmd: "git reset C2", text: "main jumps back to C2. C3 and C4 are no longer on the branch, so the history now ends at C2.", refs: { main: "C2" }, ghost: ["C3", "C4"], marks: { C2: null } }
      ]
    },
    reflog: {
      type: "graph",
      label: "git reflog finds a commit that a reset took off the branch",
      intro: "You reset main back by one commit with --hard, and now you want C3 back. Click the steps.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"], ["C3", 2, 0, "C2"]], refs: { main: "C2" }, head: "main", ghost: ["C3"] },
      steps: [
        { cmd: "git reflog", text: "The reflog lists everywhere HEAD has been. C3 is in the list, so it is not lost yet.", marks: { C3: "good" } },
        { cmd: "git reset --hard C3", text: "Moving main back to C3 restores the commit and its files.", refs: { main: "C3" }, unghost: ["C3"], marks: { C3: null } }
      ]
    },
    clean: {
      type: "areas",
      areas: ["work", "gone"],
      areaNames: { work: "Working folder", gone: "Deleted" },
      label: "git clean deletes untracked files, and with -x also ignored files",
      intro: "index.html is tracked. draft.txt and temp.txt are untracked, and debug.log is ignored by .gitignore. Click the steps.",
      start: { files: { "index.html": { work: "ok" }, "draft.txt": { work: "untracked" }, "temp.txt": { work: "untracked" }, "debug.log": { work: "ign" } }, commits: [] },
      steps: [
        { cmd: "git clean -n", text: "A dry run: Git marks the files it would delete, but deletes nothing.", files: { "draft.txt": { work: "del" }, "temp.txt": { work: "del" } } },
        { cmd: "git clean -f", text: "The untracked files are deleted. Tracked and ignored files are kept.", files: { "draft.txt": { gone: "del" }, "temp.txt": { gone: "del" } } },
        { cmd: "git clean -fx", text: "With -x, ignored files like debug.log are deleted too.", files: { "debug.log": { gone: "del" } } }
      ]
    },
    githubflow: {
      type: "graph",
      label: "The GitHub flow: branch, commit, pull request, merge",
      intro: "main always holds working code. Click the steps to follow one change from start to finish.",
      start: { add: [["C1", 0, 0], ["C2", 1, 0, "C1"]], refs: { main: "C2" }, head: "main" },
      steps: [
        { cmd: "git switch -c new-feature", text: "Start a new branch for your change.", refs: { "new-feature": "C2" }, head: "new-feature" },
        { cmd: "git commit (twice)", text: "Make your commits on the branch, and push it.", add: [["C3", 2, 1, "C2"], ["C4", 3, 1, "C3"]], refs: { "new-feature": "C4" } },
        { cmd: "Open a pull request", text: "Ask your team to review the branch. They comment, and you add commits until it is ready.", marks: { C4: "good" } },
        { cmd: "Merge the pull request", text: "The branch is merged into main with a merge commit, M.", add: [["M", 4, 0, "C2", "C4"]], refs: { main: "M" }, head: "main", marks: { C4: null } },
        { cmd: "Delete the branch", text: "The branch label is deleted. Its commits stay in the history of main.", refs: { "new-feature": null } }
      ]
    },
    gitignore: {
      type: "areas",
      stack: true,
      rows: 7,
      areas: ["work", "rules"],
      areaNames: { work: "Working folder", rules: ".gitignore" },
      label: "Patterns in .gitignore make Git ignore matching files and folders",
      intro: "index.html and style.css are committed. The other files are new, and Git shows them all as untracked. Click the steps to add rules to .gitignore.",
      start: { files: { "index.html": { work: "ok" }, "style.css": { work: "ok" }, "app.js": { work: "untracked" }, "debug.log": { work: "untracked" }, "error.log": { work: "untracked" }, "node_modules/": { work: "untracked" }, ".env": { work: "untracked" } }, commits: [] },
      steps: [
        { cmd: "Add *.log to .gitignore", text: "Every file that ends with .log is now ignored. Git no longer lists them, and git add skips them.", files: { "rule:*.log": { rules: "rule" }, "debug.log": { work: "ign" }, "error.log": { work: "ign" } } },
        { cmd: "Add node_modules/", text: "A pattern that ends with / ignores a whole folder, with everything in it.", files: { "rule:node_modules/": { rules: "rule" }, "node_modules/": { work: "ign" } } },
        { cmd: "Add .env", text: "Files with passwords or keys, like .env, should always be ignored, so they are never committed by mistake.", files: { "rule:.env": { rules: "rule" }, ".env": { work: "ign" } } },
        { cmd: "git add .", text: "git add . now stages only app.js. The ignored files are skipped.", files: { "app.js": { work: "ok" } } }
      ]
    },
    intro: {
      type: "areas",
      stack: true,
      rows: 3,
      areas: ["work", "local", "remote"],
      areaNames: { work: "Your files", local: "Local repository", remote: "Remote repository" },
      label: "Git keeps the history on your computer, and push and pull share it with a remote repository",
      intro: "Git works on your own computer. A remote repository, for example on GitHub, GitLab or Bitbucket, is where you share your work. Click the steps.",
      start: { files: { "index.html": { work: "mod" } }, commits: [] },
      steps: [
        { cmd: "git commit", text: "Git saves a snapshot of your files, C1, in the repository on your computer. No internet is needed.", files: { "index.html": { work: "ok" }, "C1": { local: "commitchip" } } },
        { cmd: "git commit", text: "You keep working and commit again. C2 is also only on your computer.", files: { "C2": { local: "commitchip" } } },
        { cmd: "git push", text: "git push copies your new commits to the remote repository, so others can get them.", files: { "C1": { local: "commitchip", remote: "commitchip" }, "C2": { local: "commitchip", remote: "commitchip" } } },
        { cmd: "A teammate pushes C3", text: "Someone else pushes a commit, C3. It is on the remote, but not on your computer yet.", files: { "C3": { remote: "commitnew" } } },
        { cmd: "git pull", text: "git pull downloads C3 to your repository and updates your files.", files: { "C3": { remote: "commitnew", local: "commitnew" } } }
      ]
    },
    clone: {
      type: "areas",
      stack: true,
      rows: 4,
      areas: ["remote", "local"],
      areaNames: { remote: "Remote repository", local: "Your computer" },
      label: "git clone copies a whole remote repository to your computer",
      intro: "A repository with three commits is on a remote server. Click the steps to get your own copy.",
      start: { files: { "C1": { remote: "commitchip" }, "C2": { remote: "commitchip" }, "C3": { remote: "commitchip" } }, commits: [] },
      steps: [
        { cmd: "git clone <url>", text: "git clone copies the whole repository, with every commit, into a new folder on your computer.", files: { "C1": { remote: "commitchip", local: "commitchip" }, "C2": { remote: "commitchip", local: "commitchip" }, "C3": { remote: "commitchip", local: "commitchip" } } },
        { cmd: "git remote -v", text: "Git remembers where the copy came from, with the name origin. git pull and git push use it.", files: { "ref:origin": { local: "rule" } } }
      ]
    },
    conflicts: {
      type: "text",
      label: "How a merge conflict looks in a file, and how it is fixed",
      intro: "index.html starts the same on both branches. Click the steps.",
      start: { title: "index.html", lines: [["<h1>Hello World</h1>", ""], ["<p>Welcome</p>", ""]] },
      steps: [
        { cmd: "On greeting: change line 1 and commit", text: "On the greeting branch, line 1 now says Hello Git.", title: "index.html on greeting", lines: [["<h1>Hello Git</h1>", "add"], ["<p>Welcome</p>", ""]] },
        { cmd: "On main: change line 1 and commit", text: "Meanwhile, the same line is changed on main, to Hi World.", title: "index.html on main", lines: [["<h1>Hi World</h1>", "add"], ["<p>Welcome</p>", ""]] },
        { cmd: "git merge greeting", text: "Both branches changed the same line, so Git cannot choose. It marks the conflict in the file: your version (HEAD) on top, the other branch below.", title: "index.html: merge conflict", lines: [["<<<<<<< HEAD", "mark"], ["<h1>Hi World</h1>", "ours"], ["=======", "mark"], ["<h1>Hello Git</h1>", "theirs"], [">>>>>>> greeting", "mark"], ["<p>Welcome</p>", ""]] },
        { cmd: "Edit the file", text: "You decide what the line should say, and delete the three marker lines.", title: "index.html: fixed", lines: [["<h1>Hello Git World</h1>", "add"], ["<p>Welcome</p>", ""]] },
        { cmd: "git add index.html", text: "Stage the fixed file, then run git commit to finish the merge.", title: "index.html on main", lines: [["<h1>Hello Git World</h1>", ""], ["<p>Welcome</p>", ""]] }
      ]
    },
    bisect: {
      type: "graph",
      label: "git bisect halving the list of commits until it finds the first bad one",
      intro: "Version 6 broke something. Click the steps to see how bisect finds it.",
      start: { add: [["V1", 0, 0], ["V2", 1, 0, "V1"], ["V3", 2, 0, "V2"], ["V4", 3, 0, "V3"], ["V5", 4, 0, "V4"], ["V6", 5, 0, "V5"], ["V7", 6, 0, "V6"], ["V8", 7, 0, "V7"]], refs: { main: "V8" }, head: "main" },
      steps: [
        { cmd: "git bisect bad / good V1", text: "You mark V8 as bad and V1 as good. The bug is somewhere in V2 to V8.", marks: { V8: "bad", V1: "good" }, dim: [] },
        { cmd: "Git checks out V4", text: "Git checks out the commit in the middle, V4. You test it: it works.", head: "V4" },
        { cmd: "git bisect good", text: "V4 is good, so everything up to V4 is good. Only V5 to V8 are left.", marks: { V4: "good" }, dim: ["V1", "V2", "V3", "V4"], head: "V6" },
        { cmd: "git bisect bad", text: "Git checked out V6. It is broken, so the bug is in V5 or V6.", marks: { V6: "bad" }, dim: ["V1", "V2", "V3", "V4", "V7", "V8"], head: "V5" },
        { cmd: "git bisect good", text: "V5 works, so V6 is the first bad commit. Found in 3 tests!", marks: { V5: "good", V6: "found" }, dim: ["V1", "V2", "V3", "V4", "V5", "V7", "V8"], head: "V6" }
      ]
    }
  };

  function el(tag, attrs, parent) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) {
      n.setAttribute(k, attrs[k]);
    }
    if (parent) {
      parent.appendChild(n);
    }
    return n;
  }

  function copy(o) {
    return JSON.parse(JSON.stringify(o));
  }

  function graphState(scene, n) {
    var s = { commits: {}, order: [], refs: {}, head: null, marks: {}, dim: [], ghost: [] };
    var deltas = [scene.start].concat(scene.steps.slice(0, n));
    for (var i = 0; i < deltas.length; i++) {
      var d = deltas[i];
      (d.add || []).forEach(function (c) {
        s.commits[c[0]] = { id: c[0], x: c[1], lane: c[2], parents: c.slice(3) };
        s.order.push(c[0]);
      });
      (d.remove || []).forEach(function (id) {
        delete s.commits[id];
        s.order = s.order.filter(function (x) { return x !== id; });
      });
      for (var mv in d.move || {}) {
        if (s.commits[mv]) {
          s.commits[mv].x = d.move[mv][0];
          s.commits[mv].lane = d.move[mv][1];
        }
      }
      for (var r in d.refs || {}) {
        if (d.refs[r] === null) {
          delete s.refs[r];
        } else {
          s.refs[r] = d.refs[r];
        }
      }
      for (var m in d.marks || {}) {
        s.marks[m] = d.marks[m];
      }
      if (d.dim) {
        s.dim = d.dim;
      }
      if (d.ghost) {
        s.ghost = s.ghost.concat(d.ghost);
      }
      if (d.unghost) {
        s.ghost = s.ghost.filter(function (x) { return d.unghost.indexOf(x) < 0; });
      }
      if (d.head) {
        s.head = d.head;
      }
    }
    return s;
  }

  function lanesUsed(scene) {
    var max = 0;
    var all = [scene.start].concat(scene.steps);
    all.forEach(function (d) {
      (d.add || []).forEach(function (c) { max = Math.max(max, c[2]); });
    });
    return max + 1;
  }

  function columnsUsed(scene) {
    var max = 0;
    var all = [scene.start].concat(scene.steps);
    all.forEach(function (d) {
      (d.add || []).forEach(function (c) { max = Math.max(max, c[1]); });
    });
    return max + 1;
  }

  function makeGraph(fig, scene) {
    var lanes = lanesUsed(scene);
    var cols = columnsUsed(scene);
    var gap = Math.min(84, Math.floor(560 / Math.max(cols - 1, 1)));
    var width = 640;
    var left = (width - gap * (cols - 1)) / 2;
    var refNames = {};
    [scene.start].concat(scene.steps).forEach(function (d) { for (var r in d.refs || {}) { refNames[r] = 1; } });
    var top = 44 + 26 * (Object.keys(refNames).length + 1);
    var laneGap = 92;
    var height = top + laneGap * (lanes - 1) + (lanes > 1 ? 26 + 26 * Object.keys(refNames).length : 30);
    var svg = el("svg", { viewBox: "0 0 " + width + " " + height, role: "img", "aria-label": scene.label, class: "ga-svg" });
    var edges = el("g", { class: "ga-edges" }, svg);
    var nodes = el("g", { class: "ga-nodes" }, svg);
    var labels = el("g", { class: "ga-labels" }, svg);
    fig.querySelector(".ga-stage").appendChild(svg);
    var pos = function (c) { return { x: left + c.x * gap, y: top + c.lane * laneGap }; };
    var made = { node: {}, edge: {}, label: {} };

    function fadeIn(n) {
      n.classList.add("ga-new");
      requestAnimationFrame(function () { requestAnimationFrame(function () { n.classList.remove("ga-new"); }); });
    }
    function sweep(kind, keep) {
      for (var k in made[kind]) {
        if (!keep[k]) {
          var gone = made[kind][k];
          gone.classList.add("ga-gone");
          setTimeout(function (g) { return function () { if (g.parentNode) { g.parentNode.removeChild(g); } }; }(gone), 400);
          delete made[kind][k];
        }
      }
    }
    function labelBox(key, text, cls, x, y) {
      var g = made.label[key];
      var w = text.length * 8 + 16;
      if (!g) {
        g = el("g", { class: "ga-label " + cls }, labels);
        el("rect", { x: -w / 2, y: -11, width: w, height: 22, rx: 6 }, g);
        var t = el("text", { x: 0, y: 5, "text-anchor": "middle" }, g);
        t.textContent = text;
        g.style.transform = "translate(" + x + "px," + y + "px)";
        made.label[key] = g;
        fadeIn(g);
      }
      g.setAttribute("class", "ga-label " + cls);
      g.style.transform = "translate(" + x + "px," + y + "px)";
    }

    return function render(s) {
      var keepNode = {}, keepEdge = {}, keepLabel = {};
      s.order.forEach(function (id) {
        var c = s.commits[id];
        var p = pos(c);
        c.parents.forEach(function (pid) {
          var pc = s.commits[pid];
          if (!pc) {
            return;
          }
          var q = pos(pc);
          var key = pid + ">" + id;
          keepEdge[key] = true;
          var d = q.y === p.y ? "M" + q.x + "," + q.y + " L" + p.x + "," + p.y
            : "M" + q.x + "," + q.y + " C" + (q.x + gap * 0.6) + "," + q.y + " " + (p.x - gap * 0.6) + "," + p.y + " " + p.x + "," + p.y;
          var e = made.edge[key];
          if (!e) {
            e = el("path", { d: d }, edges);
            made.edge[key] = e;
            fadeIn(e);
          }
          e.setAttribute("d", d);
          e.setAttribute("class", "ga-edge " + LANE_CLASS[Math.max(c.lane, pc.lane)] + (s.ghost.indexOf(id) > -1 ? " ga-ghost" : "") + (s.dim.indexOf(id) > -1 && s.dim.indexOf(pid) > -1 ? " ga-dim" : ""));
        });
        keepNode[id] = true;
        var g = made.node[id];
        if (!g) {
          g = el("g", {}, nodes);
          el("circle", { r: 17 }, g);
          var t = el("text", { y: 5, "text-anchor": "middle" }, g);
          t.textContent = id;
          g.style.transform = "translate(" + p.x + "px," + p.y + "px)";
          made.node[id] = g;
          fadeIn(g);
        }
        var cls = "ga-commit " + LANE_CLASS[c.lane];
        if (s.ghost.indexOf(id) > -1) { cls += " ga-ghost"; }
        if (s.dim.indexOf(id) > -1) { cls += " ga-dim"; }
        if (s.marks[id]) { cls += " ga-" + s.marks[id]; }
        g.setAttribute("class", cls);
        g.style.transform = "translate(" + p.x + "px," + p.y + "px)";
      });

      var stack = {};
      var headRef = s.commits[s.head] ? null : s.head;
      Object.keys(s.refs).forEach(function (r) {
        var c = s.commits[s.refs[r]];
        if (!c) {
          return;
        }
        var p = pos(c);
        var n = stack[c.id] = (stack[c.id] || 0) + 1;
        var up = c.lane === 0;
        var y = up ? p.y - 30 - (n - 1) * 26 : p.y + 30 + (n - 1) * 26;
        keepLabel["ref:" + r] = true;
        var kind = /^tag:/.test(r) ? " ga-tag" : /^origin\//.test(r) ? " ga-remote" : "";
        labelBox("ref:" + r, r.replace(/^tag:/, ""), "ga-ref" + kind + (r === headRef ? " ga-current" : ""), p.x, y);
        if (r === headRef) {
          keepLabel.HEAD = true;
          labelBox("HEAD", "HEAD", "ga-head", p.x, up ? y - 26 : y + 26);
          stack[c.id]++;
        }
      });
      if (!headRef && s.commits[s.head]) {
        var hc = s.commits[s.head];
        var hp = pos(hc);
        var hn = (stack[hc.id] || 0) + 1;
        keepLabel.HEAD = true;
        labelBox("HEAD", "HEAD", "ga-head", hp.x, hc.lane === 0 ? hp.y - 30 - (hn - 1) * 26 : hp.y + 30 + (hn - 1) * 26);
      }
      sweep("node", keepNode);
      sweep("edge", keepEdge);
      sweep("label", keepLabel);
    };
  }

  var AREAS = ["work", "stage", "repo"];
  var AREA_NAMES = { work: "Working folder", stage: "Staging area", repo: "Repository" };

  function areasState(scene, n) {
    var s = copy(scene.start);
    for (var i = 0; i < n; i++) {
      var d = scene.steps[i];
      for (var f in d.files) {
        s.files[f] = d.files[f];
      }
      if (d.commit) {
        s.commits.push(d.commit);
      }
    }
    return s;
  }

  function makeAreas(fig, scene) {
    var LIST = scene.areas || AREAS;
    var TITLES = scene.areaNames || AREA_NAMES;
    var W = 600, H = Math.max(230, 72 + (scene.rows || Object.keys(scene.start.files).length) * 48), gap = 30;
    var colW = (W - gap * (LIST.length - 1)) / LIST.length;
    var repoCol = LIST.indexOf("repo");
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": scene.label, class: "ga-svg" });
    LIST.forEach(function (a, i) {
      var x = i * (colW + gap);
      el("rect", { class: "ga-area", x: x + 1, y: 1, width: colW - 2, height: H - 2, rx: 10 }, svg);
      var t = el("text", { class: "ga-area-title", x: x + colW / 2, y: 28, "text-anchor": "middle" }, svg);
      t.textContent = TITLES[a];
    });
    var commitBox = el("rect", { class: "ga-commit-box", x: Math.max(repoCol, 0) * (colW + gap) + 12, y: 44, width: colW - 24, height: 0, rx: 8 }, svg);
    var commitText = el("text", { class: "ga-commit-note", x: Math.max(repoCol, 0) * (colW + gap) + colW / 2, y: H - 18, "text-anchor": "middle" }, svg);
    var files = el("g", {}, svg);
    fig.querySelector(".ga-stage").appendChild(svg);
    var made = {};
    var names = Object.keys(scene.start.files);
    scene.steps.forEach(function (st) { for (var nf in st.files || {}) { if (names.indexOf(nf) < 0) { names.push(nf); } } });
    function at(area, row) {
      return { x: LIST.indexOf(area) * (colW + gap) + 20, y: 56 + row * 48 };
    }
    return function render(s) {
      var keep = {};
      var used = {};
      names.forEach(function (name, index) {
        var f = s.files[name];
        if (!f) {
          return;
        }
        LIST.forEach(function (area, ai) {
          if (!f[area]) {
            return;
          }
          var row = scene.stack ? (used[area] = (used[area] || 0) + 1) - 1 : index;
          var key = name + "@" + area;
          keep[key] = true;
          var p = at(area, row);
          var g = made[key];
          if (!g) {
            g = el("g", {}, files);
            el("rect", { width: colW - 40, height: 36, rx: 8 }, g);
            var t = el("text", { x: (colW - 40) / 2, y: 23, "text-anchor": "middle" }, g);
            t.textContent = name.replace(/^(rule|ref):/, "");
            var from = ai > 0 ? at(LIST[ai - 1], row) : p;
            LIST.forEach(function (other) { var o = made[name + "@" + other]; if (other !== area && o && o._pos) { from = o._pos; } });
            g.style.transform = "translate(" + from.x + "px," + from.y + "px)";
            made[key] = g;
            void g.getBoundingClientRect();
          }
          g.setAttribute("class", "ga-file ga-" + f[area]);
          g.style.transform = "translate(" + p.x + "px," + p.y + "px)";
          g._pos = p;
        });
      });
      for (var k in made) {
        if (!keep[k]) {
          var gone = made[k];
          gone.classList.add("ga-gone");
          setTimeout(function (g) { return function () { if (g.parentNode) { g.parentNode.removeChild(g); } }; }(gone), 400);
          delete made[k];
        }
      }
      var last = s.commits[s.commits.length - 1];
      commitText.textContent = last ? last : "";
      commitBox.setAttribute("height", last ? names.length * 48 + 6 : 0);
    };
  }

  function textState(scene, n) {
    var s = copy(scene.start);
    for (var i = 0; i < n; i++) {
      var d = scene.steps[i];
      if (d.lines) { s.lines = d.lines; }
      if (d.title) { s.title = d.title; }
    }
    return s;
  }

  function makeText(fig, scene) {
    var box = document.createElement("div");
    box.className = "ga-filebox";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", scene.label);
    var head = document.createElement("div");
    head.className = "ga-filehead";
    var body = document.createElement("pre");
    body.className = "ga-filebody";
    box.appendChild(head);
    box.appendChild(body);
    fig.querySelector(".ga-stage").appendChild(box);
    return function render(st) {
      head.textContent = st.title;
      body.innerHTML = "";
      st.lines.forEach(function (l) {
        var line = document.createElement("span");
        line.className = "ga-line" + (l[1] ? " ga-line-" + l[1] : "");
        line.textContent = l[0];
        body.appendChild(line);
      });
    };
  }

  function build(fig) {
    var scene = SCENES[fig.getAttribute("data-scene")];
    if (!scene) {
      return;
    }
    fig.innerHTML = "";
    fig.classList.add("ga-ready");
    var stage = document.createElement("div");
    stage.className = "ga-stage";
    fig.appendChild(stage);
    var text = document.createElement("p");
    text.className = "ga-text";
    text.setAttribute("aria-live", "polite");
    fig.appendChild(text);
    var list = document.createElement("ol");
    list.className = "ga-steps";
    scene.steps.forEach(function (st, i) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-step", i + 1);
      var num = document.createElement("span");
      num.className = "ga-n";
      num.textContent = i + 1;
      var code = document.createElement(/^git /.test(st.cmd) ? "code" : "span");
      code.textContent = st.cmd;
      b.appendChild(num);
      b.appendChild(code);
      li.appendChild(b);
      list.appendChild(li);
    });
    fig.appendChild(list);
    var reset = document.createElement("button");
    reset.type = "button";
    reset.className = "ga-reset";
    reset.textContent = "Start over";
    fig.appendChild(reset);

    var render = scene.type === "areas" ? makeAreas(fig, scene) : scene.type === "text" ? makeText(fig, scene) : makeGraph(fig, scene);
    var stateOf = scene.type === "areas" ? areasState : scene.type === "text" ? textState : graphState;
    var buttons = list.querySelectorAll("button");
    function go(n) {
      render(stateOf(scene, n));
      text.textContent = n ? scene.steps[n - 1].text : scene.intro;
      for (var k = 0; k < buttons.length; k++) {
        if (k === n - 1) {
          buttons[k].setAttribute("aria-current", "step");
        } else {
          buttons[k].removeAttribute("aria-current");
        }
        buttons[k].classList.toggle("ga-done", k < n - 1);
      }
      reset.hidden = n === 0;
    }
    list.addEventListener("click", function (e) {
      var node = e.target;
      while (node && node !== list && !(node.getAttribute && node.getAttribute("data-step"))) {
        node = node.parentNode;
      }
      if (node && node !== list) {
        go(+node.getAttribute("data-step"));
      }
    });
    reset.addEventListener("click", function () { go(0); });
    go(0);
  }

  var figs = document.querySelectorAll(".ga[data-scene]");
  for (var i = 0; i < figs.length; i++) {
    build(figs[i]);
  }
})();
