// HTML tags: [name, what it does, example]
const htmlTags = `html~Root of the page~<html><body>Hi</body></html>
head~Holds page information~<head><title>My page</title></head>
title~Text on the browser tab~<title>My page</title>
meta~Extra page information~<meta charset="UTF-8">
link~Connects a CSS file~<link rel="stylesheet" href="style.css">
style~CSS inside the page~<style>p{color:red}</style><p>Red</p>
script~Adds JavaScript~<script src="script.js"></script>
body~Visible content~<body>Hello</body>
h1 to h6~Headings, big to small~<h1>Big</h1><h6>Small</h6>
p~Paragraph~<p>A paragraph.</p>
br~Line break~One<br>Two
hr~Horizontal line~Above<hr>Below
strong~Important bold text~<strong>Important</strong>
b~Bold text~<b>Bold</b>
em~Emphasised text~<em>Really</em>
i~Italic text~<i>Italic</i>
u~Underline~<u>Underlined</u>
mark~Highlight~<mark>Highlighted</mark>
small~Smaller text~<small>Fine print</small>
del~Deleted text~<del>Old price</del>
ins~Inserted text~<ins>New price</ins>
sub~Subscript~H<sub>2</sub>O
sup~Superscript~x<sup>2</sup>
blockquote~Long quotation~<blockquote>Keep learning.</blockquote>
q~Short quotation~<q>Hello</q>
abbr~Short form~<abbr title="Cascading Style Sheets">CSS</abbr>
pre~Keeps spaces and lines~<pre>a    b</pre>
code~Computer code~<code>let x = 1;</code>
kbd~Keyboard input~<kbd>Ctrl</kbd> + <kbd>C</kbd>
samp~Sample output~<samp>Segmentation fault</samp>
var~Variable name~<var>n</var>
address~Contact details~<address>Hyderabad, India</address>
time~Date or time~<time>2026-12-30</time>
bdi~Isolates text direction~<bdi>TagLab</bdi>
bdo~Overrides text direction~<bdo dir="rtl">abc</bdo>
wbr~Optional line break~super<wbr>califragilistic
a~Link~<a href="#">Click here</a>
img~Image~<img src="photo.jpg" alt="My photo">
figure, figcaption~Media with caption~<figure><figcaption>Chart</figcaption></figure>
audio~Sound player~<audio controls src="song.mp3"></audio>
video~Video player~<video controls width="200" src="clip.mp4"></video>
iframe~Page inside a page~<iframe src="about:blank"></iframe>
ul~Bulleted list~<ul><li>Tea</li></ul>
ol~Numbered list~<ol><li>First</li></ol>
li~List item~<ul><li>Item</li></ul>
dl, dt, dd~Term and meaning list~<dl><dt>HTML</dt><dd>Markup</dd></dl>
table, tr, th, td~Table, row, heading, cell~<table border="1"><tr><th>Name</th></tr><tr><td>Ravi</td></tr></table>
caption~Table title~<table><caption>Marks</caption><tr><td>90</td></tr></table>
form~Collects input~<form><input><button>Send</button></form>
input~Input field~<input type="text" placeholder="Name">
textarea~Multi-line input~<textarea>Type</textarea>
button~Button~<button>OK</button>
label~Name of a field~<label>Age <input type="number"></label>
select, option, optgroup~Grouped drop-down~<select><optgroup label="Dept"><option>CSE</option></optgroup></select>
datalist~Input suggestions~<datalist id="d"><option value="C"></datalist>
fieldset, legend~Groups form fields~<fieldset><legend>You</legend><input></fieldset>
div~Block container~<div style="background:#ddd">Box</div>
span~Inline container~A <span style="color:blue">blue</span> word
header~Top of a page~<header>My site</header>
nav~Navigation links~<nav><a href="#">Home</a></nav>
main~Main content~<main>Content</main>
section~Section of a page~<section><h3>About</h3></section>
article~Independent content~<article>News story</article>
aside~Side content~<aside>Tip</aside>
footer~Bottom of a page~<footer>Copyright me</footer>
details, summary~Show or hide text~<details><summary>More</summary>Hidden</details>
progress~Progress bar~<progress value="60" max="100"></progress>
meter~Scalar measurement~<meter value="0.7">70%</meter>
canvas~Draw with JavaScript~<canvas width="100" height="50"></canvas>
svg~Vector drawing~<svg height="60"><circle cx="30" cy="30" r="25"/></svg>
template~Client-side HTML fragment~<template><p>Hidden</p></template>`;

// CSS properties: [name, what it does, value]
const cssProps = `color~Text colour~red
background-color~Background colour~gold
font-size~Text size~28px
font-family~Font~monospace
font-weight~Boldness~bold
font-style~Italic style~italic
text-align~Alignment~center
text-decoration~Line on text~underline
text-transform~Letter case~uppercase
line-height~Space between lines~2
letter-spacing~Space between letters~5px
width~Element width~150px
height~Element height~80px
margin~Space outside~20px
padding~Space inside~20px
border~Outline around box~3px solid blue
border-radius~Round corners~20px; border: 2px solid
box-shadow~Shadow~4px 4px 8px gray
opacity~Transparency~0.4
display~Layout type~inline; border: 1px solid
position~Positioning method~relative; left: 40px
visibility~Show or hide~hidden
overflow~Extra content~auto; height: 20px
float~Float to a side~right
cursor~Mouse pointer~pointer
flex-direction~Flex direction (with display:flex)~row-reverse; display: flex
justify-content~Flex horizontal alignment~center; display: flex
align-items~Flex vertical alignment~center; display: flex; height: 80px
gap~Space between items~30px; display: flex
grid-template-columns~Grid columns~1fr 1fr; display: grid
transform~Rotate or scale~rotate(5deg)
transition~Smooth change~all 1s
z-index~Stacking order~2; position: relative`;

// JavaScript reference: [name, what it does, code]
const jsItems = `let / const~Block-scoped variables~const name = "TagLab";\nlet score = 0;
Arrow Function~Short function syntax~const add = (a, b) => a + b;
console.log()~Prints output to console~console.log("Hello JS");
querySelector()~Selects first matching element~document.querySelector("h1").textContent = "Hi";
addEventListener()~Handles events like click~btn.addEventListener("click", () => alert("Hi"));
map() / join()~Transform array to string~["A", "B"].map(x => x + "!").join(" ");
JSON.stringify()~Object to JSON (skips undefined)~JSON.stringify({ a: 1, b: undefined });
Promise~Async resolve / reject~new Promise(res => res("Done")).then(console.log);
fetch()~HTTP request; check response.ok~fetch(url).then(r => r.ok ? r.json() : Promise.reject(r.status));
XSS & textContent~Prefer textContent over innerHTML~el.textContent = userInput;`;

// C programming reference: [name, what it does, code]
const cItems = `stdio.h~Standard I/O (printf, scanf, fopen)~#include <stdio.h>\nint main(void) { printf("Hi\\n"); return 0; }
stdlib.h~Memory & utility (malloc, realloc, free)~#include <stdlib.h>\nint *p = malloc(sizeof(int)); free(p);
string.h~String helpers (strlen, strcpy, strcmp)~#include <string.h>\nchar s[] = "C";
printf / scanf~Formatted console output and input~int x; scanf("%d", &x); printf("%d", x);
Pointers (* and &)~Address-of (&) and dereference (*)~int a = 5, *p = &a; printf("%d", *p);
Double Pointer (**)~Pointer to a pointer~int **pp = &p;
Arrays~Contiguous elements; decays to base address~int arr[3] = {10, 20, 30};
struct~Group different data types~struct Student { int id; float cgpa; };
fseek / SEEK_SET~Move file position indicator~fseek(fp, 0, SEEK_SET);
for / while / do-while~Loops in C~for (int i = 0; i < 5; i++) {}
switch~Multi-branch selection~switch (ch) { case 1: break; default: break; }
Functions~Reusable code blocks~int add(int a, int b) { return a + b; }`;

const jsPresets = {
  hello: `const lang = "JavaScript";\nlet level = 1;\nconsole.log("Learning " + lang + " - Level " + level);`,
  dom: `const tracks = ["HTML", "CSS", "JS", "C"];\nconsole.log("Tracks:", tracks.join(" | "));`,
  async: `console.log("1. Sync start");\nPromise.resolve().then(() => console.log("3. Microtask"));\nsetTimeout(() => console.log("4. Macrotask"), 0);\nconsole.log("2. Sync end");`,
  json: `const data = { a: 1, b: undefined };\nconsole.log("JSON:", JSON.stringify(data));\nconsole.log("Doubled:", [1, 2, 3].map(n => n * 2).join(", "));`
};

const cPresets = {
  hello: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello, Prime C!\\n");\n    return 0;\n}`,
  loop: `#include <stdio.h>\n\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) sum += i;\n    printf("Sum = %d\\n", sum);\n    return 0;\n}`,
  pointer: `#include <stdio.h>\n\nint main(void) {\n    int arr[3] = {10, 20, 30};\n    int *p = arr;\n    printf("First: %d, Second: %d\\n", *p, *(p + 1));\n    return 0;\n}`,
  malloc: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *p = (int *)malloc(3 * sizeof(int));\n    if (!p) return 1;\n    p[0] = 42;\n    printf("%d\\n", p[0]);\n    free(p);\n    return 0;\n}`
};

// Step by step lessons
const lessons = [
  ["Your first page", "Every page has html, head and body.", "<html>\n<body>\n  <p>Hello world</p>\n</body>\n</html>"],
  ["Headings and text", "Use h1 to h6 for headings and p for text.", "<h1>My college</h1>\n<p>I study AIML.</p>"],
  ["Links and images", "a makes a link. img shows a picture.", "<a href=\"#\">Visit</a>\n<img src=\"a.jpg\" alt=\"A picture\">"],
  ["Lists and tables", "ul and ol make lists, table shows rows.", "<ul><li>HTML</li><li>CSS</li></ul>"],
  ["Forms", "Forms collect input from people.", "<input placeholder=\"Name\">\n<button>Send</button>"],
  ["CSS basics", "Selector, then property: value.", "<style>p { color: green; }</style>\n<p>Green text</p>"],
  ["Box model", "Content, padding, border, margin.", "<div style=\"padding:15px;border:3px solid;margin:10px\">Box</div>"],
  ["Flexbox", "Place items in a row or column.", "<div style=\"display:flex;gap:20px\"><b>A</b><b>B</b></div>"]
];

const jsLessons = [
  ["Variables & Types", "Use const by default, let when reassigning.", "const track = \"JS\";\nlet score = 0;\nconsole.log(track, score);"],
  ["Functions & Events", "Wrap reusable logic in arrow functions.", "const greet = name => \"Hi \" + name;\nconsole.log(greet(\"TagLab\"));"],
  ["Arrays & JSON", "Use map(), join(), and JSON.stringify().", "console.log(JSON.stringify({ a: 1, b: undefined }));"],
  ["Promises & Async", "Promise microtasks run before setTimeout macrotasks.", "Promise.resolve(\"OK\").then(console.log);"]
];

const cLessons = [
  ["Structure of a C program", "Headers, main(), statements, and return 0.", "#include <stdio.h>\nint main(void) {\n  printf(\"Hello C\\n\");\n  return 0;\n}"],
  ["Variables & format specifiers", "Use %d for int, %f for float, %c for char.", "int age = 19;\nfloat gpa = 8.6f;"],
  ["Pointers & addresses", "& gets an address; * dereferences it.", "int x = 10;\nint *ptr = &x;"],
  ["Dynamic memory & files", "malloc/realloc/free manage heap; fopen/fseek handle files.", "FILE *fp = fopen(\"data.txt\", \"r\");"]
];

// HTML/CSS Problems
const problems = [
  { q: "Make a main heading with any text.", level: "Easy", tag: "h1", hint: "Use h1", ans: "<h1>Hi</h1>" },
  { q: "Make a list with at least one item.", level: "Easy", tag: "ul li", hint: "ul contains li", ans: "<ul><li>One</li></ul>" },
  { q: "Make a link with an address.", level: "Easy", tag: "a[href]", hint: "a needs href", ans: "<a href=\"#\">Go</a>" },
  { q: "Add an image with alt text.", level: "Medium", tag: "img[alt]", hint: "Use src and alt", ans: "<img src=\"a.png\" alt=\"Logo\">" },
  { q: "Make a table with a heading cell.", level: "Medium", tag: "table th", hint: "table, tr, th", ans: "<table><tr><th>Name</th></tr></table>" },
  { q: "Make a red paragraph using a style tag.", level: "Medium", tag: "p", css: /color\s*:\s*red/i, hint: "p { color: red; }", ans: "<style>p{color:red}</style><p>Hi</p>" },
  { q: "Centre the items of a div using flexbox.", level: "Hard", tag: "div", css: /(?=[\s\S]*display\s*:\s*flex)(?=[\s\S]*justify-content\s*:\s*center)/i, hint: "display and justify-content", ans: "<style>div{display:flex;justify-content:center}</style><div>Hi</div>" }
];

// JS Questions
const jsQuestions = [
  {
    q: "What does JSON.stringify({ a: 1, b: undefined }) return?",
    level: "Easy",
    opts: ['{"a":1,"b":undefined}', '{"a":1}', '{"a":1,"b":null}', "Throws error"],
    ans: 1,
    hint: "JSON ignores undefined object properties.",
    exp: "JSON.stringify() omits properties whose value is undefined."
  },
  {
    q: "Which DOM property prevents XSS when inserting plain user text?",
    level: "Easy",
    opts: ["innerHTML", "outerHTML", "textContent", "document.write"],
    ans: 2,
    hint: "Insert text, not parsed HTML.",
    exp: "textContent inserts raw text safely without executing scripts."
  },
  {
    q: "In the JS event loop, which runs first after synchronous code?",
    level: "Medium",
    opts: ["setTimeout(..., 0)", "Promise .then() microtask", "setInterval()", "onload"],
    ans: 1,
    hint: "Microtasks have higher priority than macrotasks.",
    exp: "Promise callbacks (microtasks) drain before macrotasks like setTimeout."
  },
  {
    q: "Which expression turns ['a', 'b', 'c'] into 'a-b-c'?",
    level: "Easy",
    opts: ["arr.join('-')", "arr.map('-')", "arr.split('-')", "arr.toString('-')"],
    ans: 0,
    hint: "Use the array method that joins elements with a separator.",
    exp: "Array.prototype.join('-') joins all elements with '-'."
  }
];

// C Questions
const cQuestions = [
  {
    q: "Which function releases dynamically allocated heap memory in C?",
    level: "Easy",
    opts: ["delete()", "free()", "fclose()", "remove()"],
    ans: 1,
    hint: "Declared in <stdlib.h>.",
    exp: "free() deallocates memory previously allocated by malloc(), calloc(), or realloc()."
  },
  {
    q: "What does an array name represent in most C expressions?",
    level: "Easy",
    opts: ["The last element", "Base address of the array", "Total byte size", "A null pointer"],
    ans: 1,
    hint: "Array decay to pointer.",
    exp: "In most expressions, an array name decays to the address of its first element."
  },
  {
    q: "Which constant moves fseek() relative to the start of a file?",
    level: "Medium",
    opts: ["SEEK_CUR", "SEEK_END", "SEEK_SET", "EOF"],
    ans: 2,
    hint: "SET = set from beginning.",
    exp: "SEEK_SET sets the file position offset from the beginning of the file."
  },
  {
    q: "Which header is required for fopen() and fprintf()?",
    level: "Easy",
    opts: ["<stdlib.h>", "<string.h>", "<stdio.h>", "<math.h>"],
    ans: 2,
    hint: "Standard I/O.",
    exp: "File I/O functions are declared in <stdio.h>."
  }
];