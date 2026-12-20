window.CD_PART1 = [
  {
    id: 9001, displayId: "Q1", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MCQ", marks: 2,
    question: `Consider the following C program:
<pre class="code-block"><code>int i, b[5];
void q(int x) {
    i++;
    x++;
}
void main() {
    i = 1;
    b[1] = 3;
    b[2] = 4;
    q(b[i]);
    printf("%d \\n", b[i]);
}</code></pre>
What value will be printed assuming that C uses the parameter passing mechanism "Pass by value"?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "none" }
    ],
    answer: "b",
    solution: `Global $i = 1$, $b[1] = 3$, $b[2] = 4$. Calling <code>q(b[i])</code> passes the value $b[1] = 3$ into local copy $x$. Inside <code>q</code>, global $i$ becomes $2$ and local $x$ becomes $4$. Returning to <code>main</code>, <code>printf</code> prints $b[i] = b[2] = 4$.`
  },
  {
    id: 9002, displayId: "Q2", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MCQ", marks: 2,
    question: `Consider the following C program:
<pre class="code-block"><code>int i, b[5];
void q(int x) {
    i++;
    x++;
}
void main() {
    i = 1;
    b[1] = 3;
    b[2] = 4;
    q(b[i]);
    printf("%d \\n", b[i]);
}</code></pre>
What value will be printed assuming that C uses the parameter passing mechanism "Pass by reference"?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "none" }
    ],
    answer: "b",
    solution: `In pass by reference, the address of $b[1]$ is bound to $x$ at call time. Inside <code>q</code>, global $i$ becomes $2$ and <code>x++</code> increments $b[1]$ to $4$. In <code>main</code>, <code>printf</code> outputs $b[i] = b[2] = 4$.`
  },
  {
    id: 9003, displayId: "Q3", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MCQ", marks: 2,
    question: `Consider the following C program:
<pre class="code-block"><code>int i, b[5];
void q(int x) {
    i++;
    x++;
}
void main() {
    i = 1;
    b[1] = 3;
    b[2] = 4;
    q(b[i]);
    printf("%d \\n", b[i]);
}</code></pre>
What value will be printed assuming that C uses the parameter passing mechanism "Pass by value result"?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "none" }
    ],
    answer: "b",
    solution: `At call time, $x$ gets the value of $b[1] = 3$. Inside <code>q</code>, $i$ becomes $2$ and $x$ becomes $4$. On return, $x$ is copied back to $b[1]$ (making $b[1] = 4$). In <code>main</code>, <code>printf</code> prints $b[i] = b[2] = 4$.`
  },
  {
    id: 9004, displayId: "Q4", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MCQ", marks: 2,
    question: `Consider the following C program:
<pre class="code-block"><code>int i, b[5];
void q(int x) {
    i++;
    x++;
}
void main() {
    i = 1;
    b[1] = 3;
    b[2] = 4;
    q(b[i]);
    printf("%d \\n", b[i]);
}</code></pre>
What value will be printed assuming that C uses the parameter passing mechanism "Pass by name"?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "none" }
    ],
    answer: "c",
    solution: `In pass by name, <code>x</code> is textually replaced by <code>b[i]</code> each time it is evaluated. First <code>i++</code> makes $i = 2$. Then <code>b[i]++</code> evaluates to <code>b[2]++</code>, making $b[2] = 5$. Thus <code>printf</code> prints $b[2] = 5$.`
  },
  {
    id: 9005, displayId: "Q5", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MCQ", marks: 2,
    question: `Consider the following C program:
<pre class="code-block"><code>int i, b[5];
void q(int x) {
    i++;
    x++;
}
void main() {
    i = 1;
    b[1] = 3;
    b[2] = 4;
    q(b[i]);
    printf("%d \\n", b[i]);
}</code></pre>
What value will be printed assuming that C uses the parameter passing mechanism "Pass by need"?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "none" }
    ],
    answer: "b",
    solution: `In pass by need (memoized call-by-name), the argument is evaluated once on first use. Here <code>i++</code> runs first ($i = 2$), then $x$ is first needed at <code>x++</code> so it evaluates to $b[2] = 4$ (memoized), increments local $x$ to $5$ without updating $b[2]$ in pure call-by-need, and prints $b[2] = 4$. (PDF key: B.)`
  },
  {
    id: 9006, displayId: "Q6", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MSQ", marks: 2,
    question: `Consider the following code:
<pre class="code-block"><code>int a[] = {10, 20, 30, 40};
int i = 0;
foo(int x) {
    print x;
    x = x + 1;
    i = i + 1;
    print x;
}
void main() {
    foo(a[i]);
}</code></pre>
Which of the following statement is/are true?`,
    options: [
      { key: "a", text: `If parameter passing mechanism is "call by reference", then the output of the given code: 10, 11.` },
      { key: "b", text: `If parameter passing mechanism is "call by name", then the output of the given code: 10, 11.` },
      { key: "c", text: `If parameter passing mechanism is "call by need", then the output of the given code: 10, 11.` },
      { key: "d", text: `If parameter passing mechanism is "call by value", then the output of the given code: 10, 11.` }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four mechanisms print 10, 11 in the PDF key: in call-by-value, call-by-reference, and call-by-need, <code>x</code> binds to $a[0]=10$, prints 10, increments to 11, updates $i=1$, and prints 11. (Note: in strict call-by-name, the second <code>print x</code> re-evaluates <code>a[i]</code> = $a[1] = 20$, though the PDF key marks A, B, C, D.)`
  },
  {
    id: 9007, displayId: "Q7", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MSQ", marks: 2,
    question: `Consider the following code:
<pre class="code-block"><code>int n = 1;
void display(int x) {
    print x + n;
}
void increment() {
    n = n + 2;
    print n;
}
void main() {
    int n = 200;
    display(7);
    n = 50;
    increment();
    print n;
}</code></pre>
Which of the following statement is/are true?`,
    options: [
      { key: "a", text: "If the Static Scoping is used then printed output is: 8 52 50" },
      { key: "b", text: "If the Static Scoping is used then printed output is: 8 3 50" },
      { key: "c", text: "If the Dynamic Scoping is used then printed output is: 207 52 50" },
      { key: "d", text: "If the Dynamic Scoping is used then printed output is: 207 52 52" }
    ],
    answer: ["b", "d"],
    solution: `<b>Static scoping:</b> <code>display(7)</code> uses global $n=1$, printing $7+1=8$. <code>increment()</code> updates global $n$ to $1+2=3$ and prints 3. <code>main</code> prints its local $n=50$. Output: <b>8 3 50</b>.<br><b>Dynamic scoping:</b> <code>display(7)</code> sees <code>main</code>'s $n=200$, printing $7+200=207$. Then <code>main</code> sets $n=50$; <code>increment()</code> updates that top-of-stack $n$ to $52$ and prints 52. <code>main</code> then prints $52$. Output: <b>207 52 52</b>.`
  },
  {
    id: 9008, displayId: "Q8", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MCQ", marks: 2,
    question: `Consider the following block of C code:
<pre class="code-block"><code>#include &lt;stdio.h&gt;
int a, b;
int p(void) {
    int a, k;
    a = 0; b = 1; k = 2;
    return k;
}
void print(void) {
    printf("%d\\n %d\\n", a, b);
}
void q(void) {
    int b;
    a = 3; b = 4;
    print();
}
void main() {
    a = p();
    q();
}</code></pre>
What values will be printed, when the program is parsed using Lexical (Static) scope?`,
    options: [
      { key: "a", text: "3, 1" },
      { key: "b", text: "3, 4" },
      { key: "c", text: "4, 1" },
      { key: "d", text: "none" }
    ],
    answer: "a",
    solution: `In <code>p()</code>, local $a=0$, global $b=1$, returns $k=2$, so global $a=2$. In <code>q()</code>, global $a=3$ and local $b=4$. Under static scoping, <code>print()</code> accesses global $a$ and global $b$, printing <b>3, 1</b>.`
  },
  {
    id: 9009, displayId: "Q9", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MCQ", marks: 2,
    question: `Consider the following block of C code:
<pre class="code-block"><code>#include &lt;stdio.h&gt;
int a, b;
int p(void) {
    int a, k;
    a = 0; b = 1; k = 2;
    return k;
}
void print(void) {
    printf("%d\\n %d\\n", a, b);
}
void q(void) {
    int b;
    a = 3; b = 4;
    print();
}
void main() {
    a = p();
    q();
}</code></pre>
What values will be printed, when the program is parsed using Dynamic scope?`,
    options: [
      { key: "a", text: "3, 1" },
      { key: "b", text: "3, 4" },
      { key: "c", text: "4, 1" },
      { key: "d", text: "none" }
    ],
    answer: "b",
    solution: `Under dynamic scoping, when <code>q()</code> calls <code>print()</code>, the nearest active binding for $b$ is <code>q</code>'s local $b=4$, and for $a$ is global $a=3$. Thus <code>print()</code> outputs <b>3, 4</b>.`
  },
  {
    id: 9010, displayId: "Q10", subject: "Compiler Design", topic: "Parameter Passing & Scoping", type: "MSQ", marks: 2,
    question: `Consider the following code:
<pre class="code-block"><code>int a = 2;
void foo(int b) {
    b = b * a;
    a = a - b;
}
void main() {
    int a = 10;
    foo(a);
    print a;
}</code></pre>
Which of the following statement is/are true?`,
    options: [
      { key: "a", text: "The output of the above code under call-by-value and lexical scope is 10." },
      { key: "b", text: "The output of the above code under call-by-value and dynamic scope is -90." },
      { key: "c", text: "The output of the above code under call-by-reference and dynamic scope is 0." },
      { key: "d", text: "The output of the above code under call-by-reference and lexical scope is 20." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `(a) CBV + lexical: changes in <code>foo</code> don't affect <code>main</code>'s local $a=10$.<br>(b) CBV + dynamic: $b=10 \\cdot 10 = 100$, then <code>main</code>'s $a = 10 - 100 = -90$.<br>(c) CBR + dynamic: $a$ and $b$ alias <code>main</code>'s $a$; $b = 10 \\cdot 10 = 100$, $a = 100 - 100 = 0$.<br>(d) CBR + lexical: $b$ aliases <code>main</code>'s $a=10$, while $a$ inside <code>foo</code> refers to global $a=2$; so $b = 10 \\cdot 2 = 20$ (updating <code>main</code>'s $a$ to 20), global $a = 2 - 20 = -18$. <code>main</code> prints 20.`
  },
  {
    id: 9011, displayId: "Q11", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "NAT", marks: 1,
    question: `How many tokens are there in the following statement? ________
<pre class="code-block"><code>a[index] = 4 + 2;</code></pre>`,
    answer: "9",
    solution: `Tokens: <code>a</code>, <code>[</code>, <code>index</code>, <code>]</code>, <code>=</code>, <code>4</code>, <code>+</code>, <code>2</code>, <code>;</code> → <b>9</b> tokens.`
  },
  {
    id: 9012, displayId: "Q12", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "NAT", marks: 2,
    question: `The number of tokens in the following C statement is ________
<pre class="code-block"><code>int i = 10, j = 0;
printf ("i = %d, &amp;i = %x", i, &amp;i);</code></pre>`,
    answer: "19",
    solution: `Line 1 (9 tokens): <code>int</code>, <code>i</code>, <code>=</code>, <code>10</code>, <code>,</code>, <code>j</code>, <code>=</code>, <code>0</code>, <code>;</code>.<br>Line 2 (10 tokens): <code>printf</code>, <code>(</code>, <code>"i = %d, &amp;i = %x"</code>, <code>,</code>, <code>i</code>, <code>,</code>, <code>&amp;</code>, <code>i</code>, <code>)</code>, <code>;</code>.<br>Total $= 9 + 10 = 19$ tokens.`
  },
  {
    id: 9013, displayId: "Q13", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "NAT", marks: 1,
    question: `The number of tokens in the following C statement is ________
<pre class="code-block"><code>printf("Hello friends ,welcome to gate at Zeal!\\n");</code></pre>`,
    answer: "5",
    solution: `Tokens: <code>printf</code>, <code>(</code>, <code>"Hello friends ,welcome to gate at Zeal!\\n"</code>, <code>)</code>, <code>;</code> → <b>5</b> tokens.`
  },
  {
    id: 9014, displayId: "Q14", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "NAT", marks: 2,
    question: `The number of tokens in the following C code is ________
<pre class="code-block"><code>int main()
{
    int a, b = 2, c = 3;
    if (b != c)
        a = b + c;
    return 0;
}</code></pre>`,
    answer: "32",
    solution: `<code>int</code> <code>main</code> <code>(</code> <code>)</code> <code>{</code> (5) + <code>int</code> <code>a</code> <code>,</code> <code>b</code> <code>=</code> <code>2</code> <code>,</code> <code>c</code> <code>=</code> <code>3</code> <code>;</code> (11) + <code>if</code> <code>(</code> <code>b</code> <code>!=</code> <code>c</code> <code>)</code> (6) + <code>a</code> <code>=</code> <code>b</code> <code>+</code> <code>c</code> <code>;</code> (6) + <code>return</code> <code>0</code> <code>;</code> <code>}</code> (4) = <b>32</b> tokens.`
  },
  {
    id: 9015, displayId: "Q15", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "NAT", marks: 2,
    question: `The number of tokens in the following C code is ________
<pre class="code-block"><code>int main()
{
    int a = 10, b = 20, i;
    printf("sum is: %d", a+b);
    for (i = 1; i&lt;a; i++) b++;
    return 0;
}</code></pre>`,
    answer: "45",
    solution: `Counting all keywords, identifiers, constants, string literal, operators, and punctuators: <code>int main ( ) {</code> (5) + <code>int a = 10 , b = 20 , i ;</code> (11) + <code>printf ( "sum is: %d" , a + b ) ;</code> (9) + <code>for ( i = 1 ; i &lt; a ; i ++ ) b ++ ;</code> (16) + <code>return 0 ; }</code> (4) = <b>45</b> tokens.`
  },
  {
    id: 9016, displayId: "Q16", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MSQ", marks: 1,
    question: `Which of the following error represents semantic error?`,
    options: [
      { key: "a", text: "Type mismatch" },
      { key: "b", text: "missing semi-colon" },
      { key: "c", text: "illegal character" },
      { key: "d", text: "division by zero" }
    ],
    answer: ["a", "d"],
    solution: `Type mismatch is a static semantic error, and division by zero is a dynamic (runtime) semantic error. Missing semicolon is a syntax error, and illegal character is a lexical error.`
  },
  {
    id: 9017, displayId: "Q17", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Which phase of compiler will generate the error (if exists) in the following code?
<pre class="code-block"><code>void main()
{
    int a, b, c;
    i = 0; /* initialization //
    j = ;
    = k;
}</code></pre>`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "No error in above code" }
    ],
    answer: "b",
    solution: `It results in a syntax phase error (expected expression before token).`
  },
  {
    id: 9018, displayId: "Q18", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Which phase of compiler will generate the error (if exists) in the following code?
<pre class="code-block"><code>void main()
{
    int _, __, ___;
    _ = 0; // Assign 0 to __ ;
    __ = 20;
    ___ = ___ + 10;
    printf("_= %d, __ = %d, ___ = %d", _, __, ___);
}</code></pre>`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "No error in above code" }
    ],
    answer: "d",
    solution: `No error as underscore can be used for variable declaration in C.`
  },
  {
    id: 9019, displayId: "Q19", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Consider the following C code:
<pre class="code-block"><code>void main()
{
    int a, b, c;
    a == b + c;
    e +=- e;
}</code></pre>
Which phase of compiler will generate the error in above code?`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "No error in above code" }
    ],
    answer: "a",
    solution: `According to the PDF key, <code>+=-</code> is treated as not a valid token, giving a lexical phase error.`
  },
  {
    id: 9020, displayId: "Q20", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Consider the following C program:
<pre class="code-block"><code>void main()
{
    int a = 089;
    a = a + 10;
    printf("%d", a);
}</code></pre>
Which phase of compiler will generate the error in above code?`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "No error in above code" }
    ],
    answer: "c",
    solution: `According to the PDF key, semantic error because 8 and 9 are not valid octal digits in <code>089</code>.`
  },
  {
    id: 9021, displayId: "Q21", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Consider the following C program:
<pre class="code-block"><code>int fun(int a, int b)
{
    int sum = a + b;
    // return statement is missing
}
int main()
{
    printf("%d\\n", fun(5, 7));
    return 0;
}</code></pre>
Which phase of compiler will generate the error (if exists) in above code?`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "No error in above code" }
    ],
    answer: "d",
    solution: `No error in the above code; only a warning is generated for the missing return statement.`
  },
  {
    id: 9022, displayId: "Q22", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `In any C program, if a function is called with the incorrect number of arguments, then which phase of compiler generates error (if exists)?`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "No error" }
    ],
    answer: "c",
    solution: `Calling a function with an incorrect number of arguments is a semantic phase error.`
  },
  {
    id: 9023, displayId: "Q23", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `In any C program, if underscore characters (<code>_</code>) appear in the middle of identifiers, but not at the beginning or end, then which phase of compiler generates error (if exists)?`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "No error" }
    ],
    answer: "d",
    solution: `Underscore characters may appear in identifiers in C, so there is no compiler error.`
  },
  {
    id: 9024, displayId: "Q24", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Compiler ensures that "Every variable must be declared before it is used in the program" in`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "code optimization phase" }
    ],
    answer: "c",
    solution: `In the semantic analysis phase, the compiler ensures that every variable is declared before it is used.`
  },
  {
    id: 9025, displayId: "Q25", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Assignment statements must end with a semicolon`,
    options: [
      { key: "a", text: "Lexical phase" },
      { key: "b", text: "Syntax analysis phase" },
      { key: "c", text: "Semantic phase" },
      { key: "d", text: "No error" }
    ],
    answer: "b",
    solution: `Missing semicolon at the end of an assignment statement is detected in the syntax analysis phase.`
  },
  {
    id: 9026, displayId: "Q26", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Type checking is normally done during`,
    options: [
      { key: "a", text: "lexical analysis" },
      { key: "b", text: "syntax analysis" },
      { key: "c", text: "syntax directed translation" },
      { key: "d", text: "code optimization" }
    ],
    answer: "c",
    solution: `Semantic analysis (including type checking) is normally performed using syntax-directed translation.`
  },
  {
    id: 9027, displayId: "Q27", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `While using an array in C++, if index value exceeds the upper bound, then`,
    options: [
      { key: "a", text: "Compiler detects it as lexical error" },
      { key: "b", text: "Compiler detects it as syntax error" },
      { key: "c", text: "Compiler detects it as run time error" },
      { key: "d", text: "Compiler does not detect it as error" }
    ],
    answer: "c",
    solution: `Array index out of bounds is classified as a runtime (dynamic semantic) error in the PDF key.`
  },
  {
    id: 9028, displayId: "Q28", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Which phase of the compiler will generate the error in following C language statement?
<pre class="code-block"><code>iff (x == 0) y + = z + r; }</code></pre>`,
    options: [
      { key: "a", text: "Syntax Analysis" },
      { key: "b", text: "Semantic Analysis" },
      { key: "c", text: "Lexical Analysis" },
      { key: "d", text: "No error." }
    ],
    answer: "a",
    solution: `The compiler treats <code>iff</code> as an identifier/function name rather than a keyword, causing a syntax error.`
  },
  {
    id: 9029, displayId: "Q29", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Which phase of the compiler will generate the error in following C language statement?
<pre class="code-block"><code>int x = "Hello, world!";</code></pre>`,
    options: [
      { key: "a", text: "Syntax Analysis" },
      { key: "b", text: "Semantic Analysis" },
      { key: "c", text: "Lexical Analysis" },
      { key: "d", text: "No error." }
    ],
    answer: "b",
    solution: `Assigning a string literal to an <code>int</code> variable is a type mismatch, which is a semantic error.`
  },
  {
    id: 9030, displayId: "Q30", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Which phase of the compiler will generate the error in following C language statement?
<pre class="code-block"><code>int x = 2;
... ... ...
double y = 3.14159 / (x - 2);</code></pre>`,
    options: [
      { key: "a", text: "Syntax Analysis" },
      { key: "b", text: "Semantic Analysis" },
      { key: "c", text: "Lexical Analysis" },
      { key: "d", text: "Runtime error." }
    ],
    answer: "d",
    solution: `Division by zero occurs during execution, so it is a runtime error.`
  },
  {
    id: 9031, displayId: "Q31", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Fill the appropriate word in the following statements:<br>
S1: A ________ is a sequence of characters in the source program that matches the pattern for a token and is identified by the lexical analyzer as an instance of that token.<br>
S2: A ________ is a pair consisting of a token name and an optional attribute value.<br>
S3: A ________ is a description of the form that the lexemes of a token may take.`,
    options: [
      { key: "a", text: "P: Lexeme, Q: token, R: pattern" },
      { key: "b", text: "P: Token, Q: lexeme, R: pattern" },
      { key: "c", text: "P: Lexeme, Q: pattern, R: token" },
      { key: "d", text: "P: pattern, Q: lexeme, R: Token" }
    ],
    answer: "a",
    solution: `S1 is the definition of a <b>lexeme</b>, S2 is a <b>token</b>, and S3 is a <b>pattern</b>.`
  },
  {
    id: 9032, displayId: "Q32", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:<br><code>'@'</code> sign outside of a string or comment.`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "a",
    solution: `<code>@</code> is not a valid token outside a string or comment, so it is a lexical error (1).`
  },
  {
    id: 9033, displayId: "Q33", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:<br>Mismatched parentheses in an arithmetic expression.`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "b",
    solution: `Mismatched parentheses violate the grammar, so it is a syntax error (2).`
  },
  {
    id: 9034, displayId: "Q34", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:<br>Use of an identifier that was never declared.`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "c",
    solution: `An undeclared variable is a static semantic error (3).`
  },
  {
    id: 9035, displayId: "Q35", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:<br>Attempt to access an element beyond the bounds of an array.`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "d",
    solution: `Array index out of bounds is a runtime / dynamic semantic error (4).`
  },
  {
    id: 9036, displayId: "Q36", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:<br>Modification of the index of a for loop by a subroutine called from within the loop.`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "e",
    solution: `No error (5); modifying a loop index from within a called subroutine is allowed.`
  },
  {
    id: 9037, displayId: "Q37", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:<br><code>'0a'</code>, 0 cannot be at the beginning of a variable declaration.`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "a",
    solution: `Identifiers must start with a letter or underscore, not a digit. Thus <code>0a</code> is a lexical error (1).`
  },
  {
    id: 9038, displayId: "Q38", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:<br>Missing <code>';'</code> at the end of a statement.`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "b",
    solution: `A missing semicolon is a syntax error (2).`
  },
  {
    id: 9039, displayId: "Q39", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:
<pre class="code-block"><code>int i;
i++; // the variable i is not initialized</code></pre>`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "c",
    solution: `According to the PDF key, using an uninitialized variable is a static semantic error (3).`
  },
  {
    id: 9040, displayId: "Q40", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:
<pre class="code-block"><code>int a = "hello"; // the types String and int are not compatible</code></pre>`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "c",
    solution: `Type incompatibility between <code>String</code> and <code>int</code> is a static semantic error (3).`
  },
  {
    id: 9041, displayId: "Q41", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:
<pre class="code-block"><code>char *s = "...";
int a = 5 - s; // the - operator does not support arguments of type String</code></pre>`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "c",
    solution: `Type incompatibility for the <code>-</code> operator is a static semantic error (3).`
  },
  {
    id: 9042, displayId: "Q42", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:
<pre class="code-block"><code>while (1) {
    printf("hello");
} // this loop does not terminate</code></pre>`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "e",
    solution: `An infinite loop is valid code with no compiler or runtime error (5).`
  },
  {
    id: 9043, displayId: "Q43", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:
<pre class="code-block"><code>int sum(int a, int b) {
    return a - b;
}
// this method returns the wrong value wrt the specification that requires
// to sum two integers</code></pre>`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "e",
    solution: `A logical error against the specification is not detected as an error by the compiler or runtime (5).`
  },
  {
    id: 9044, displayId: "Q44", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:
<pre class="code-block"><code>x = (3 + 5; // missing closing parenthesis ')'</code></pre>`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "b",
    solution: `A missing closing parenthesis is a syntax error (2).`
  },
  {
    id: 9045, displayId: "Q45", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:
<pre class="code-block"><code>y = 3 + * 5; // missing argument between '+' and '*'</code></pre>`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "b",
    solution: `Missing operand between <code>+</code> and <code>*</code> is a syntax error (2).`
  },
  {
    id: 9046, displayId: "Q46", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MCQ", marks: 1,
    question: `Identify the type of error in the following statement:
<pre class="code-block"><code>int a, b, x;
a = 10;
scanf("%d", &amp;b);
x = a / b; // ERROR if b = 0</code></pre>`,
    options: [
      { key: "a", text: "(1) A lexical error, detected by the scanner" },
      { key: "b", text: "(2) A syntax error, detected by the parser" },
      { key: "c", text: "(3) A static semantic error, detected by semantic analysis" },
      { key: "d", text: "(4) A dynamic semantic error, detected by code generated by the compiler" },
      { key: "e", text: "(5) No error" }
    ],
    answer: "d",
    solution: `Division by zero when $b = 0$ is a runtime / dynamic semantic error (4).`
  },
  {
    id: 9047, displayId: "Q47", subject: "Compiler Design", topic: "Lexical Analysis & Compiler Phases", type: "MSQ", marks: 2,
    question: `Consider the following lexical rules:
<pre class="code-block"><code>( )      { printf("0"); } // blank space
\\n       { printf("1"); } // New line
All      { printf("2"); }
[a-f]+   { printf("3"); }
eal      { printf("4"); }
[b-z]+   { printf("5"); }
Est      { printf("6"); }
[A-Z]+   { printf("7"); }</code></pre>
Consider the input:
<pre class="code-block"><code>GateAtZeal
All the best</code></pre>
Assume there is nothing to the right of the last visible character on each line except a newline character. Which of the following output is/are correct when given input is scanned all at once?`,
    options: [
      { key: "a", text: "73574120505" },
      { key: "b", text: "73575741205036" },
      { key: "c", text: "7357574120505" },
      { key: "d", text: "7357574020505" }
    ],
    answer: ["c"],
    solution: `Using longest prefix match (maximal munch): <code>G</code>→7, <code>a</code>→3, <code>te</code>→5, <code>A</code>→7, <code>t</code>→5, <code>Z</code>→7, <code>eal</code>→4, <code>\\n</code>→1, <code>All</code>→2, space→0, <code>the</code>→5, space→0, <code>best</code>→5 (matches <code>[b-z]+</code> as length 4). Output: <b>7357574120505</b>.`
  }
];
