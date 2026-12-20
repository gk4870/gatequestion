window.DSA_ASYMP2 = [
  {
    id: 16061, displayId: "Q61", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following code?<pre class="code-block"><code>void P(int n, int x, int y) {
    if (x &lt; y) {
        for (int i = 0; i &lt; n; ++i)
            for (int j = 0; j &lt; n * i; ++j)
                print y;
    } else {
        print x;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n^2)$" },
      { key: "c", text: "$\\theta(n^3)$" },
      { key: "d", text: "$\\theta(\\log n)$" }
    ],
    answer: "c",
    solution: `In the worst case ($x &lt; y$), the inner loop executes $n \\cdot i$ times for each $i = 0, \\dots, n-1$.<br>Total $= \\sum_{i=0}^{n-1} n \\cdot i = n \\cdot \\frac{n(n-1)}{2} = \\Theta(n^3)$.<br>Answer: (c).`
  },
  {
    id: 16062, displayId: "Q62", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following code? Assume that <code>DoSomething(...)</code> has time complexity of $\\theta(n)$.<pre class="code-block"><code>void f() {
    int i = 10000;
    while (i &gt; 0) {
        i = i / 2;
        DoSomething(...);
        DoSomething(...);
        DoSomething(...);
    }
    int j = 0;
    for (i = n; i &gt; 0; i = i / 2) j += n;
}</code></pre>`,
    options: [
      { key: "a", text: "$O(n^3\\log_2 n)$" },
      { key: "b", text: "$O(n^3)$" },
      { key: "c", text: "$O(n)$" },
      { key: "d", text: "$O(\\log_2 n)$" }
    ],
    answer: "c",
    solution: `The <code>while</code> loop runs a constant number of times ($\\lfloor \\log_2 10000 \\rfloor + 1 = 14$), calling <code>DoSomething</code> $3 \\times 14 = 42$ times, taking $O(n)$ total.<br>The second loop takes $O(\\log n)$.<br>Overall: $O(n) + O(\\log n) = O(n)$.<br>Answer: (c).`
  },
  {
    id: 16064, displayId: "Q64", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the exact cost of this algorithm as a function of $n$?<pre class="code-block"><code>for (i = n; i &gt;= 1; i--)
    for (j = i; j &gt;= 0; j--)
        sum++;</code></pre>`,
    options: [
      { key: "a", text: "$(n-1)(n+2)/2$" },
      { key: "b", text: "$(n+1)^2/2$" },
      { key: "c", text: "$(n+1)(n+2)/2$" },
      { key: "d", text: "$n(n+3)/2$" }
    ],
    answer: "d",
    solution: `For a given $i$, $j$ runs from $i$ down to $0$, which is $(i + 1)$ iterations.<br>Total $= \\sum_{i=1}^{n} (i + 1) = \\frac{n(n+1)}{2} + n = \\frac{n(n+3)}{2}$.<br>Answer: (d).`
  },
  {
    id: 16065, displayId: "Q65", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `The complexity of the below pseudo code will be:<pre class="code-block"><code>temp = 1
repeat
    for i = 1 to n
        temp = temp + 1
    n = n / 2
until n &lt;= 1</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\theta(\\log n)$" },
      { key: "d", text: "$\\theta(n\\log n)$" }
    ],
    answer: "b",
    solution: `Each outer iteration performs $n$ work and then halves $n$.<br>Total work $= n + \\frac{n}{2} + \\frac{n}{4} + \\dots + 2 \\approx 2n = \\Theta(n)$.<br>Answer: (b).`
  },
  {
    id: 16066, displayId: "Q66", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the complexity of the below function?<pre class="code-block"><code>void function (int n)
{
    int i = 1;
    while (i &lt; n)
    {
        int j = n;
        while (j &gt; 0)
            j = j / 3;
        i = 3 * i;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$O(n^2)$" },
      { key: "b", text: "$O(\\log^2 n)$" },
      { key: "c", text: "$O(n^2\\log n)$" },
      { key: "d", text: "$O(n\\log n)$" }
    ],
    answer: "b",
    solution: `The outer loop triples $i$ from $1$ to $n$: $\\Theta(\\log_3 n)$ iterations.<br>The inner loop divides $j = n$ by $3$ until $0$: $\\Theta(\\log_3 n)$ iterations.<br>Total time complexity $= O(\\log^2 n)$.<br>Answer: (b).`
  },
  {
    id: 16067, displayId: "Q67", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following recursive function?<pre class="code-block"><code>void function (int n)
{
    if (n == 1) return;
    else function(n - 1);
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n)$" },
      { key: "d", text: "$\\theta(\\log n)$" }
    ],
    answer: "c",
    solution: `Recurrence: $T(n) = T(n-1) + \\Theta(1)$, with $T(1) = \\Theta(1)$.<br>Solving gives $T(n) = \\Theta(n)$.<br>Answer: (c).`
  },
  {
    id: 16068, displayId: "Q68", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What will be the time complexity of the below function?<pre class="code-block"><code>void function (int n)
{
    if (n &lt;= 1) return;
    if (n &gt; 1)
    {
        printf("*");
        function(n / 3);
        function(n / 4);
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$O(n^{1.1})$" },
      { key: "b", text: "$O(n)$" },
      { key: "c", text: "$O(\\log n)$" },
      { key: "d", text: "$O(n^{\\log_3 2})$" }
    ],
    answer: "d",
    solution: `Recurrence: $T(n) = T(n/3) + T(n/4) + 1 \\le 2T(n/3) + 1$.<br>By the Master Theorem on $2T(n/3) + 1$: $a=2, b=3, n^{\\log_3 2} \\approx n^{0.63} \\gg 1$, so $T(n) = O(n^{\\log_3 2})$.<br>Answer: (d).`
  },
  {
    id: 16069, displayId: "Q69", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following code?<pre class="code-block"><code>int foo(int n, int c) {
    if (n &lt; 15) return c + n;
    else if (n &lt; 100) return foo(n / 2, c);
    else {
        for (int i = 0; i &lt; n * n; i++) c++;
        return foo(n - 3, c);
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n^2)$" },
      { key: "c", text: "$\\theta(n^4)$" },
      { key: "d", text: "$\\theta(n^3)$" }
    ],
    answer: "d",
    solution: `For $n \\ge 100$, the recurrence is $T(n) = T(n - 3) + \\Theta(n^2)$.<br>There are $\\approx n/3$ recursive steps, and summing $\\Theta(k^2)$ over them yields $\\Theta(n^3)$.<br>Answer: (d).`
  },
  {
    id: 16070, displayId: "Q70", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `What is the time complexity of the following code?<pre class="code-block"><code>int P(int n) {
    if (n &lt;= 10) return n + n;
    else {
        for (int i = n; i &gt; 0; i--) print i;
        return 5 + P(n - 2) + n * P(n - 3);
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$O(2^n)$" },
      { key: "b", text: "$O(n \\cdot 2^{n/2})$" },
      { key: "c", text: "$O(n)$" },
      { key: "d", text: "$O(n\\log n)$" }
    ],
    answer: "b",
    solution: `Recurrence: $T(n) = T(n-2) + T(n-3) + \\Theta(n)$.<br>Upper bound: $T(n) \\le 2T(n-2) + cn$. The recursion tree has height at most $n/2$, giving $O(2^{n/2})$ nodes and at most $O(n)$ work per node, hence $T(n) = O(n \\cdot 2^{n/2})$.<br>Answer: (b).`
  },
  {
    id: 16071, displayId: "Q71", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What is the time complexity of the following code?<pre class="code-block"><code>int foo(int n) {
    int a, b, c;
    if (n &lt;= 1) return 0;
    else {
        a = foo(n - 1);
        b = foo(n % 2);
        c = foo(n - 2) / 2;
        return a + b + c;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$O((\\log n)^{\\log n})$" },
      { key: "b", text: "$O(n^2)$" },
      { key: "c", text: "$O(2^n)$" },
      { key: "d", text: "$O(2^{\\log n})$" }
    ],
    answer: "c",
    solution: `Since $n \\% 2 \\in \\{0, 1\\}$, <code>foo(n % 2)</code> returns in $O(1)$ time.<br>Recurrence: $T(n) = T(n-1) + T(n-2) + O(1)$, which is the Fibonacci recurrence $\\Theta(\\phi^n) = O(2^n)$.<br>Answer: (c).`
  },
  {
    id: 16072, displayId: "Q72", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Consider the following function:<pre class="code-block"><code>int f(int n)
{
    if (n == 0) return 0;
    else if (n == 1) return 1;
    else
    {
        int val = 4 * f(n - 1);
        val = val - 4 * f(n - 2);
        val += 1;
        return val;
    }
}</code></pre>Let $f(n)$ be the value returned by the function <code>f</code> when given input $n$. Which of the following is the recurrence relation for $f(n)$?`,
    options: [
      { key: "a", text: "$f(n) = 4f(n-1) - 4f(n-2) + 1$" },
      { key: "b", text: "$f(n) = f(n-1) + 1$" },
      { key: "c", text: "$f(n) = f(n-1) + f(n-2) + 1$" },
      { key: "d", text: "$f(n) = f(n-1) - f(n-2) + n$" }
    ],
    answer: "c",
    solution: `<i>Note:</i> Wait — the <b>value</b> recurrence from the code is literally $f(n) = 4f(n-1) - 4f(n-2) + 1$ (a), whereas the <b>time complexity</b> recurrence (counting calls) is $T(n) = T(n-1) + T(n-2) + 1$ (c). The official answer key lists (c).<br>Answer (official key): (c).`
  },
  {
    id: 16073, displayId: "Q73", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Consider the following program. What is the time complexity and space complexity respectively?<pre class="code-block"><code>long power(int x, int n)
{
    if (n == 1) return x;
    else
    {
        if (n % 2 == 0) return power(x, n/2) * power(x, n/2);
        else return power(x, n/2) * power(x, n/2) * x;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "$\\log n, \\log n$" },
      { key: "b", text: "$n, \\log n$" },
      { key: "c", text: "$n, n$" },
      { key: "d", text: "$\\log n, n$" }
    ],
    answer: "b",
    solution: `Because <code>power(x, n/2)</code> is called <b>twice</b>, the time recurrence is $T(n) = 2T(n/2) + O(1) \\implies T(n) = \\Theta(n)$.<br>The maximum recursion stack depth is $\\log_2 n$, so space complexity is $\\Theta(\\log n)$.<br>Answer: (b).`
  },
  {
    id: 16074, displayId: "Q74", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MSQ", marks: 1,
    question: `Consider this recurrence equation:<br>$T(1) = 7$<br>$T(n) = 4n + T(n - 1)$ for $n &gt; 1$<br>Which of the following is/are true?`,
    options: [
      { key: "a", text: "$T(n)$ is $O(n^2)$" },
      { key: "b", text: "$T(n)$ is $\\Omega(n^2)$" },
      { key: "c", text: "$T(n)$ is $\\Theta(n^2)$" },
      { key: "d", text: "$T(n)$ is $O(n^3)$" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `Unrolling: $T(n) = 7 + 4(2 + 3 + \\dots + n) = 2n^2 + 2n + 3 = \\Theta(n^2)$.<br>Therefore $T(n)$ is $O(n^2)$, $\\Omega(n^2)$, $\\Theta(n^2)$, and also $O(n^3)$.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 16075, displayId: "Q75", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve the recurrence: $T(n) = 16T(n/4) + n^3$`,
    options: [
      { key: "a", text: "$n^2$" },
      { key: "b", text: "$n^2\\log n$" },
      { key: "c", text: "$n^3$" },
      { key: "d", text: "$n\\log n$" }
    ],
    answer: "c",
    solution: `Master Theorem: $a = 16, b = 4 \\implies n^{\\log_4 16} = n^2$.<br>Since $f(n) = n^3 = \\Omega(n^{2+\\varepsilon})$ (Case 3, regularity holds), $T(n) = \\Theta(n^3)$.<br>Answer: (c).`
  },
  {
    id: 16076, displayId: "Q76", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve the recurrence: $T(n) = 2T(n/2) + \\sqrt{n}$`,
    options: [
      { key: "a", text: "$\\Theta(\\sqrt{n})$" },
      { key: "b", text: "$\\Theta(n)$" },
      { key: "c", text: "$\\Theta(n\\log n)$" },
      { key: "d", text: "$\\Theta(n^2)$" }
    ],
    answer: "b",
    solution: `Master Theorem: $a = 2, b = 2 \\implies n^{\\log_2 2} = n$.<br>Since $f(n) = n^{0.5} = O(n^{1 - \\varepsilon})$ (Case 1), $T(n) = \\Theta(n)$.<br>Answer: (b).`
  },
  {
    id: 16077, displayId: "Q77", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve the recurrence: $T(n) = 7T(n/2) + n^2$`,
    options: [
      { key: "a", text: "$n^{2.81}$" },
      { key: "b", text: "$n^2$" },
      { key: "c", text: "$n\\log n$" },
      { key: "d", text: "$n^2\\log n$" }
    ],
    answer: "a",
    solution: `Master Theorem: $a = 7, b = 2 \\implies n^{\\log_2 7} \\approx n^{2.81}$.<br>Since $f(n) = n^2 = O(n^{2.81 - \\varepsilon})$ (Case 1), $T(n) = \\Theta(n^{\\log_2 7}) \\approx \\Theta(n^{2.81})$.<br>Answer: (a).`
  },
  {
    id: 16078, displayId: "Q78", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Solve the recurrence: $T(n) = \\sqrt{n}\\,T(\\sqrt{n}) + n$`,
    options: [
      { key: "a", text: "$\\Theta(n\\log\\log n)$" },
      { key: "b", text: "$\\Theta(n^{1.58})$" },
      { key: "c", text: "$\\Theta(\\log\\log n)$" },
      { key: "d", text: "$\\Theta(\\sqrt{n})$" }
    ],
    answer: "a",
    solution: `Divide by $n$: $\\frac{T(n)}{n} = \\frac{T(\\sqrt{n})}{\\sqrt{n}} + 1$.<br>Let $S(n) = \\frac{T(n)}{n}$. Then $S(n) = S(n^{1/2}) + 1$. Substituting $n = 2^m$: $S(2^m) = S(2^{m/2}) + 1 = \\Theta(\\log m) = \\Theta(\\log\\log n)$.<br>Thus $T(n) = n S(n) = \\Theta(n\\log\\log n)$.<br>Answer: (a).`
  },
  {
    id: 16079, displayId: "Q79", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve the recurrence: $T(n) = 3T(n - 1) + n$`,
    options: [
      { key: "a", text: "$\\Theta(3^n)$" },
      { key: "b", text: "$\\Theta(n^2)$" },
      { key: "c", text: "$\\Theta(n)$" },
      { key: "d", text: "$\\Theta(n \\cdot 3^n)$" }
    ],
    answer: "d",
    solution: `Unrolling: $T(n) = \\sum_{i=0}^{n-1} 3^i (n - i) = 3^n \\sum_{j=1}^{n} \\frac{j}{3^j}$.<br><i>Key note:</i> Since $\\sum j/3^j$ converges to a constant ($3/4$), the exact tight bound is $\\Theta(3^n)$ (a). The official answer key lists (d) $\\Theta(n \\cdot 3^n)$ (a loose upper bound).<br>Answer (official key): (d).`
  },
  {
    id: 16080, displayId: "Q80", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve the recurrence: $T(n) = T(n - 1) + \\log n$`,
    options: [
      { key: "a", text: "$\\Theta(n)$" },
      { key: "b", text: "$\\Theta(n\\log n)$" },
      { key: "c", text: "$\\Theta(\\log\\log n)$" },
      { key: "d", text: "$\\Theta(n^2)$" }
    ],
    answer: "b",
    solution: `Unrolling: $T(n) = \\sum_{k=1}^{n} \\log k = \\log(n!) = \\Theta(n\\log n)$.<br>Answer: (b).`
  },
  {
    id: 16081, displayId: "Q81", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Consider solving the following recurrence relation with the recursion tree method:<br>$T(n) = T(3n/5) + \\log n,\\quad n \\ge 2;\\quad T(1) = 0$.<br>What is the height of the recursion tree?`,
    options: [
      { key: "a", text: "$\\log_{5/3} n$" },
      { key: "b", text: "$\\log_2 n$" },
      { key: "c", text: "$n$" },
      { key: "d", text: "$n^2$" }
    ],
    answer: "a",
    solution: `At depth $k$, the subproblem size is $(3/5)^k n$. Setting $(3/5)^k n = 1 \\implies (5/3)^k = n \\implies k = \\log_{5/3} n$.<br>Answer: (a).`
  },
  {
    id: 16082, displayId: "Q82", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Consider solving the following recurrence relation with the recursion tree method:<br>$T(n) = T(3n/5) + \\log n,\\quad n \\ge 2;\\quad T(1) = 0$.<br>What is the cost at level $k$ / leaf level?`,
    options: [
      { key: "a", text: "$\\log((3/5)^k n)$" },
      { key: "b", text: "$\\log(2)^k n$" },
      { key: "c", text: "$\\log n$" },
      { key: "d", text: "$n$" }
    ],
    answer: "a",
    solution: `Each level $k$ has a single node of size $(3/5)^k n$, whose non-recursive cost is $\\log((3/5)^k n)$.<br>Answer: (a).`
  },
  {
    id: 16083, displayId: "Q83", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What will be the $\\theta$ bound for the recurrence relation:<br>$T(n) = T(n/3) + T(n/9) + T(n/27) + 1;\\quad T(1) = 1$?`,
    options: [
      { key: "a", text: "$\\theta(n^3)$" },
      { key: "b", text: "$\\theta(3^n)$" },
      { key: "c", text: "$\\theta(n\\log n)$" },
      { key: "d", text: "$\\theta(n)$" }
    ],
    answer: "d",
    solution: `By Akra–Bazzi, find $p$ such that $(1/3)^p + (1/9)^p + (1/27)^p = 1$. Let $x = (1/3)^p$: $x + x^2 + x^3 = 1 \\implies x \\approx 0.5437$, so $p \\approx 0.555$.<br>Among the given choices, the official key selects (d) $\\theta(n)$ as the nearest standard bound.<br>Answer (official key): (d).`
  },
  {
    id: 16084, displayId: "Q84", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What will be the $\\theta$ bound for the recurrence relation $T(n) = T(\\lfloor n/3 \\rfloor) + 1$, if $T(1) = 1$?`,
    options: [
      { key: "a", text: "$\\theta(\\log n)$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\theta(1)$" },
      { key: "d", text: "$\\theta(n\\log n)$" }
    ],
    answer: "a",
    solution: `Master Theorem: $a = 1, b = 3 \\implies n^{\\log_3 1} = n^0 = 1$. Since $f(n) = 1 = \\Theta(n^0)$ (Case 2), $T(n) = \\Theta(\\log n)$.<br>Answer: (a).`
  },
  {
    id: 16085, displayId: "Q85", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What will be the complexity of the recurrence $T(n) = T(\\sqrt{n}) + \\log n$, if $T(1) = 1$?`,
    options: [
      { key: "a", text: "$O((\\log n)!)$" },
      { key: "b", text: "$O(\\log n)$" },
      { key: "c", text: "$O(\\log\\log n)$" },
      { key: "d", text: "$O((\\log n)(\\log\\log n))$" }
    ],
    answer: "b",
    solution: `Let $m = \\log_2 n$ ($n = 2^m$). Then $T(2^m) = T(2^{m/2}) + m$.<br>By Master Theorem on $S(m) = S(m/2) + m$: $S(m) = \\Theta(m) = \\Theta(\\log n)$.<br>Answer: (b).`
  },
  {
    id: 16086, displayId: "Q86", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What will be the complexity of the recurrence $T(n) = T(n^{1/3}) + n^2$, if $T(1) = 1$?`,
    options: [
      { key: "a", text: "$\\theta(\\log n)$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\theta(1)$" },
      { key: "d", text: "$\\theta(n^2)$" }
    ],
    answer: "d",
    solution: `The work at the root is $n^2$, and each subsequent term decays super-geometrically ($n^{2/3}, n^{2/9}, \\dots$).<br>Thus $T(n) = \\Theta(n^2)$.<br>Answer: (d).`
  },
  {
    id: 16087, displayId: "Q87", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `What will be the complexity of the recurrence $T(n) = 2T(\\sqrt{n}) + 1/1000$, if $T(1) = 1$?`,
    options: [
      { key: "a", text: "$\\theta(\\log n)$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\theta(\\log^2\\log n)$" },
      { key: "d", text: "$\\theta(\\log n\\log\\log n)$" }
    ],
    answer: "a",
    solution: `Let $m = \\log_2 n$. Then $S(m) = 2S(m/2) + c$.<br>By Master Theorem: $a = 2, b = 2 \\implies S(m) = \\Theta(m) = \\Theta(\\log n)$.<br>Answer: (a).`
  },
  {
    id: 16088, displayId: "Q88", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = 32T(n/4) + n^{2.51}$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n^{2.5})$" },
      { key: "b", text: "$\\theta(n^{2.5}\\log n)$" },
      { key: "c", text: "$\\theta(n^{2.51})$" },
      { key: "d", text: "$\\theta(n^3)$" }
    ],
    answer: "c",
    solution: `Master Theorem: $a = 32, b = 4 \\implies n^{\\log_4 32} = n^{5/2} = n^{2.5}$.<br>Since $f(n) = n^{2.51} = \\Omega(n^{2.5 + 0.01})$ (Case 3), $T(n) = \\Theta(n^{2.51})$.<br>Answer: (c).`
  },
  {
    id: 16089, displayId: "Q89", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Solve: $T(n) = 16T(n/16) + (\\log(n!))(\\log n)^2$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n(\\log n)^2)$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\theta(n(\\log n)^3)$" },
      { key: "d", text: "$\\theta(n(\\log n)^4)$" }
    ],
    answer: "d",
    solution: `Master Theorem (extended Case 2): $a = 16, b = 16 \\implies n^{\\log_{16} 16} = n$.<br>$f(n) = \\log(n!) \\cdot (\\log n)^2 = \\Theta(n\\log n \\cdot (\\log n)^2) = \\Theta(n(\\log n)^3)$.<br>Multiplying by $\\log n$ gives $T(n) = \\Theta(n(\\log n)^4)$.<br>Answer: (d).`
  },
  {
    id: 16090, displayId: "Q90", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = \\sqrt{2}\\,T(n/2) + 2\\log n$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(\\sqrt{n})$" },
      { key: "b", text: "$\\theta(2^n\\log n)$" },
      { key: "c", text: "$\\theta(\\sqrt{n}\\log n)$" },
      { key: "d", text: "$\\theta(n\\log n)$" }
    ],
    answer: "a",
    solution: `Master Theorem: $a = \\sqrt{2}, b = 2 \\implies n^{\\log_2 \\sqrt{2}} = n^{1/2} = \\sqrt{n}$.<br>Since $f(n) = 2\\log n = O(n^{0.5 - \\varepsilon})$ (Case 1), $T(n) = \\Theta(\\sqrt{n})$.<br>Answer: (a).`
  },
  {
    id: 16091, displayId: "Q91", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = 3T(n/2) + n\\log(n)$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n)$" },
      { key: "b", text: "$\\theta(n\\log n)$" },
      { key: "c", text: "$\\theta(n^{\\log_2 3})$" },
      { key: "d", text: "$\\theta(n^{\\log_3 2})$" }
    ],
    answer: "c",
    solution: `Master Theorem: $a = 3, b = 2 \\implies n^{\\log_2 3} \\approx n^{1.585}$.<br>Since $f(n) = n\\log n = O(n^{1.585 - \\varepsilon})$ (Case 1), $T(n) = \\Theta(n^{\\log_2 3})$.<br>Answer: (c).`
  },
  {
    id: 16092, displayId: "Q92", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = 3T(n/3) + n/20$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n/20)$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\theta(n\\log n)$" },
      { key: "d", text: "$\\theta(\\log n)$" }
    ],
    answer: "c",
    solution: `Master Theorem: $a = 3, b = 3 \\implies n^{\\log_3 3} = n$.<br>$f(n) = n/20 = \\Theta(n)$ (Case 2), so $T(n) = \\Theta(n\\log n)$.<br>Answer: (c).`
  },
  {
    id: 16093, displayId: "Q93", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Solve: $T(n) = 16T(n/4) + \\frac{n^2}{\\log n}$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n^2)$" },
      { key: "b", text: "$\\theta(n^2 / \\log n)$" },
      { key: "c", text: "$\\theta(n^2\\log n)$" },
      { key: "d", text: "$\\theta(n^2\\log\\log n)$" }
    ],
    answer: "d",
    solution: `Master Theorem (extended Case 2 with $k = -1$): $a = 16, b = 4 \\implies n^{\\log_4 16} = n^2$.<br>$f(n) = n^2 (\\log n)^{-1}$. When $k = -1$, the solution is $\\Theta(n^{\\log_b a} \\log\\log n) = \\Theta(n^2\\log\\log n)$.<br>Answer: (d).`
  },
  {
    id: 16094, displayId: "Q94", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `The time complexity of an algorithm $T(n)$, where $n$ is the input size, is given by:<br>$T(n) = \\begin{cases} T(n-1) + \\frac{1}{n}, & \\text{if } n &gt; 1 \\\\ 1, & \\text{otherwise} \\end{cases}$<br>The order of this algorithm is:`,
    options: [
      { key: "a", text: "$O(n)$" },
      { key: "b", text: "$O(\\log n)$" },
      { key: "c", text: "$O(n^2)$" },
      { key: "d", text: "$O(n^n)$" }
    ],
    answer: "b",
    solution: `Unrolling gives the harmonic series: $T(n) = 1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{n} = H_n = \\Theta(\\log n) = O(\\log n)$.<br>Answer: (b).`
  },
  {
    id: 16095, displayId: "Q95", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 2,
    question: `Solve: $T(n) = 2T(n/3) + \\frac{n}{\\log n}$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n^{\\log_3 2})$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\theta(n/\\log n)$" },
      { key: "d", text: "$\\theta(n/\\log^2 n)$" }
    ],
    answer: "b",
    solution: `Here $a = 2, b = 3 \\implies n^{\\log_3 2} \\approx n^{0.631}$, while $f(n) = n/\\log n = \\Omega(n^{0.631 + \\varepsilon})$ (Case 3).<br>Exact bound is $\\Theta(n/\\log n)$ (c). Official answer key lists (b) $\\theta(n)$.<br>Answer (official key): (b).`
  },
  {
    id: 16096, displayId: "Q96", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = 30T(n/5) + (\\log n)^3$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n^6)$" },
      { key: "b", text: "$\\theta((\\log n)^3)$" },
      { key: "c", text: "$\\theta(n^{\\log_5 30})$" },
      { key: "d", text: "$\\theta(n)$" }
    ],
    answer: "c",
    solution: `Master Theorem: $a = 30, b = 5 \\implies n^{\\log_5 30} \\approx n^{2.113}$.<br>Since $f(n) = (\\log n)^3 = O(n^{\\log_5 30 - \\varepsilon})$ (Case 1), $T(n) = \\Theta(n^{\\log_5 30})$.<br>Answer: (c).`
  },
  {
    id: 16097, displayId: "Q97", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = T(n/10) + \\log^2 n$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(\\log^2 n)$" },
      { key: "b", text: "$\\theta(\\log^3 n)$" },
      { key: "c", text: "$\\theta(n\\log n)$" },
      { key: "d", text: "$\\theta(\\log n)$" }
    ],
    answer: "b",
    solution: `Master Theorem (extended Case 2): $a = 1, b = 10 \\implies n^{\\log_{10} 1} = 1$.<br>$f(n) = 1 \\cdot (\\log n)^2$, so $T(n) = \\Theta((\\log n)^3)$.<br>Answer: (b).`
  },
  {
    id: 16098, displayId: "Q98", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = 7T(n/3) + n^{\\log_3 7}$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n^{\\log_3 7})$" },
      { key: "b", text: "$\\theta(n)$" },
      { key: "c", text: "$\\theta(n^{\\log_3 7}\\log n)$" },
      { key: "d", text: "$\\theta(n^2)$" }
    ],
    answer: "c",
    solution: `Master Theorem (Case 2): $a = 7, b = 3 \\implies n^{\\log_3 7} = f(n)$.<br>Hence $T(n) = \\Theta(n^{\\log_3 7}\\log n)$.<br>Answer: (c).`
  },
  {
    id: 16099, displayId: "Q99", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = T(n - 4) + n^2$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$\\theta(n\\log n)$" },
      { key: "b", text: "$\\theta(n^2)$" },
      { key: "c", text: "$\\theta(n)$" },
      { key: "d", text: "$\\theta(n^3)$" }
    ],
    answer: "d",
    solution: `There are $\\approx n/4$ recursive calls, doing $n^2 + (n-4)^2 + (n-8)^2 + \\dots = \\Theta(n^3)$ total work.<br>Answer: (d).`
  },
  {
    id: 16100, displayId: "Q100", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = T(n - 1) + T(n - 2) + n$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$O(n\\log n)$" },
      { key: "b", text: "$O(2^n)$" },
      { key: "c", text: "$O(n \\cdot 2^n)$" },
      { key: "d", text: "$O(n^2)$" }
    ],
    answer: "c",
    solution: `Upper-bounding by $T(n) \\le 2T(n-1) + n$: the recursion tree has at most $O(2^n)$ nodes and at most $n$ work per node, giving $O(n \\cdot 2^n)$. (Tight bound is $\\Theta(\\phi^n)$ which is even smaller than $O(2^n)$.)<br>Answer: (c).`
  },
  {
    id: 16101, displayId: "Q101", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = T(n/3) + T(2n/5) + n$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$O(n\\log n)$" },
      { key: "b", text: "$O(\\log n)$" },
      { key: "c", text: "$O(n)$" },
      { key: "d", text: "$O(n^2)$" }
    ],
    answer: "c",
    solution: `At each level the sum of subproblem sizes shrinks by a constant factor: $\\frac{1}{3} + \\frac{2}{5} = \\frac{11}{15} &lt; 1$.<br>By geometric series, $T(n) \\le n \\sum_{k=0}^{\\infty} (11/15)^k = \\frac{15}{4}n = O(n)$.<br>Answer: (c).`
  },
  {
    id: 16102, displayId: "Q102", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve: $T(n) = 2T(\\sqrt{n}) + n^2$ and $T(1) = 1$.`,
    options: [
      { key: "a", text: "$O(n\\log n)$" },
      { key: "b", text: "$O(2^n)$" },
      { key: "c", text: "$O(n \\cdot 2^n)$" },
      { key: "d", text: "$O(n^2)$" }
    ],
    answer: "d",
    solution: `Root cost is $n^2$; next level total cost is $2(\\sqrt{n})^2 = 2n$; next is $4n^{1/2}$, etc.<br>Since the root strictly dominates, $T(n) = O(n^2)$.<br>Answer: (d).`
  },
  {
    id: 16104, displayId: "Q104", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Consider the following function:<pre class="code-block"><code>void fun1(int n)
{
    int i = 0;
    if (n &gt; 1) {
        fun1(n - 1);
        fun1(n - 1);
    }
    for (i = 0; i &lt; n; i++)
        printf(" * ");
}</code></pre>What will be the recurrence relation for the above program?`,
    options: [
      { key: "a", text: "$T(n) = 2T(n-1) + 1$" },
      { key: "b", text: "$T(n) = T(n-1) + n$" },
      { key: "c", text: "$T(n) = 2T(n-1) + n$" },
      { key: "d", text: "none of these" }
    ],
    answer: "c",
    solution: `When $n &gt; 1$, <code>fun1</code> makes two recursive calls of size $n - 1$ ($2T(n-1)$) and runs a loop $n$ times ($+n$).<br>Recurrence: $T(n) = 2T(n-1) + n$.<br>Answer: (c).`
  },
  {
    id: 16105, displayId: "Q105", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Consider the same function <code>fun1(int n)</code>:<pre class="code-block"><code>void fun1(int n)
{
    int i = 0;
    if (n &gt; 1) {
        fun1(n - 1);
        fun1(n - 1);
    }
    for (i = 0; i &lt; n; i++)
        printf(" * ");
}</code></pre>What is the space complexity for the above program?`,
    options: [
      { key: "a", text: "$O(n\\log n)$" },
      { key: "b", text: "$O(\\log n)$" },
      { key: "c", text: "$O(n)$" },
      { key: "d", text: "$O(n^2)$" }
    ],
    answer: "c",
    solution: `The maximum depth of the recursion call stack is $n$ (from <code>fun1(n)</code> down to <code>fun1(1)</code>), using $O(1)$ local variables per frame.<br>Space complexity $= O(n)$.<br>Answer: (c).`
  },
  {
    id: 16106, displayId: "Q106", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "NAT", marks: 1,
    question: `Consider the same function <code>fun1(int n)</code>:<pre class="code-block"><code>void fun1(int n)
{
    int i = 0;
    if (n &gt; 1) {
        fun1(n - 1);
        fun1(n - 1);
    }
    for (i = 0; i &lt; n; i++)
        printf(" * ");
}</code></pre>How many total calls (including the initial call) are made by <code>fun1(5)</code>?`,
    answer: "31",
    solution: `Number of calls: $C(1) = 1$, $C(n) = 2C(n-1) + 1 = 2^n - 1$.<br>For $n = 5$: $C(5) = 2^5 - 1 = 31$.<br>Answer: 31.`
  },
  {
    id: 16107, displayId: "Q107", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Solve:<br>$T(n) = \\begin{cases} aT(n-1) + 1, &amp; \\text{if } n &gt; 0 \\\\ 1, &amp; \\text{otherwise} \\end{cases}$`,
    options: [
      { key: "a", text: "$\\theta(an)$" },
      { key: "b", text: "$\\theta(a^{n-1})$" },
      { key: "c", text: "$\\theta(a^n)$" },
      { key: "d", text: "$\\theta(n^a)$" }
    ],
    answer: "c",
    solution: `Unrolling: $T(n) = 1 + a + a^2 + \\dots + a^n = \\frac{a^{n+1} - 1}{a - 1} = \\Theta(a^n)$ (for constant $a &gt; 1$).<br>Answer: (c).`
  },
  {
    id: 16108, displayId: "Q108", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "NAT", marks: 2,
    question: `The following running times for a program with an input of size $N$ are observed:<br><table border="1" cellpadding="4"><tr><th>N</th><th>Time (seconds)</th></tr><tr><td>1,000</td><td>0.0375</td></tr><tr><td>2,000</td><td>0.3</td></tr><tr><td>4,000</td><td>2.4</td></tr><tr><td>8,000</td><td>19.2</td></tr><tr><td>16,000</td><td>153.6</td></tr></table>The estimated running time of the program (in seconds) on an input of size $N = 96000$ is ______.`,
    answer: "33177.6",
    solution: `Each time $N$ doubles, the running time increases by a factor of $8 = 2^3$, so $T(N) \\propto N^3$.<br>From $N = 16000$ to $N = 96000$, $N$ increases by a factor of $\\frac{96000}{16000} = 6$.<br>$T(96000) = 153.6 \\times 6^3 = 153.6 \\times 216 = 33177.6$ seconds.<br>Answer: 33177.6.`
  },
  {
    id: 16109, displayId: "Q109", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `Given the following timing data for the Smooth Sort algorithm for sorting $N$ distinct values in random order, what is the most likely big-O of the Smooth Sort algorithm?<br><table border="1" cellpadding="4"><tr><th>Num values</th><th>Time (seconds)</th></tr><tr><td>1,000,000</td><td>5.75</td></tr><tr><td>2,000,000</td><td>11.5</td></tr><tr><td>4,000,000</td><td>23</td></tr><tr><td>8,000,000</td><td>46</td></tr></table>`,
    options: [
      { key: "a", text: "$O(n)$" },
      { key: "b", text: "$O(n\\log n)$" },
      { key: "c", text: "$O(n^2)$" },
      { key: "d", text: "$O(\\log n)$" }
    ],
    answer: "a",
    solution: `Each time $N$ doubles, the running time doubles exactly ($5.75 \\to 11.5 \\to 23 \\to 46$), indicating linear time complexity $O(n)$.<br>Answer: (a).`
  },
  {
    id: 16110, displayId: "Q110", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "NAT", marks: 1,
    question: `An algorithm takes 300 seconds for an input of size 1000. If the algorithm is quadratic, how large a problem can be solved in 20 minutes?`,
    answer: "2000",
    solution: `20 minutes $= 1200$ seconds $= 4 \\times 300$ seconds.<br>For a quadratic algorithm ($T(n) = c n^2$), quadrupling time allows doubling $n$: $n = 1000 \\times \\sqrt{4} = 2000$.<br>Answer: 2000.`
  },
  {
    id: 16111, displayId: "Q111", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "NAT", marks: 2,
    question: `When $n = 200$, it takes the following function 1 second to complete. What is the expected time in seconds for the method to complete when $n = 400$?<pre class="code-block"><code>int f(int n) {
    int sum = 0;
    int ns = n * n;
    for (int i = 0; i &lt; n; i++) {
        for (int j = 0; j &lt; i * ns; j++) {
            sum++;
        }
    }
    return sum;
}</code></pre>`,
    answer: "16",
    solution: `Inner loop runs $i \\cdot n^2$ times. Total $= n^2 \\sum_{i=0}^{n-1} i = \\Theta(n^4)$.<br>Doubling $n$ from $200$ to $400$ multiplies time by $2^4 = 16$: $1 \\times 16 = 16$ seconds.<br>Answer: 16.`
  },
  {
    id: 16112, displayId: "Q112", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "NAT", marks: 2,
    question: `A function uses Mergesort to sort arrays of integers into ascending order. It takes the function 0.2 seconds to sort an array of 1,000,000 distinct integers that are initially in descending order. How long (in seconds) do you expect the function to take when sorting an array of 2,000,000 distinct integers that are initially in descending order?`,
    answer: "0.42",
    solution: `Mergesort runs in $\\Theta(n\\log_2 n)$ time:<br>$\\frac{T(2n)}{T(n)} = \\frac{2n \\log_2(2n)}{n \\log_2 n} = 2\\left(1 + \\frac{1}{\\log_2 n}\\right)$.<br>For $n = 10^6$, $\\log_2(10^6) \\approx 19.93$, so $T(2n) = 0.2 \\times 2 \\times \\left(1 + \\frac{1}{19.93}\\right) \\approx 0.42$ seconds.<br>Answer: 0.42.`
  },
  {
    id: 16113, displayId: "Q113", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "NAT", marks: 2,
    question: `The following function takes 10 seconds to complete when $n = 40$. What is the expected time in seconds for the method to complete when $n = 50$?<pre class="code-block"><code>int fib(int n) {
    if (n == 1 || n == 2)
        return 1;
    else
        return fib(n - 2) + fib(n - 1);
}</code></pre>`,
    answer: "10240",
    solution: `Approximating the complexity as $O(2^n)$, increasing $n$ by $10$ multiplies time by $2^{10} = 1024$.<br>Expected time $= 10 \\times 1024 = 10240$ seconds.<br><i>(Note: using the exact base $\\phi^{10} \\approx 123$ gives $\\approx 1230$ s, but the official key uses $2^{10}$.)</i><br>Answer (official key): 10240.`
  },
  {
    id: 16114, displayId: "Q114", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "NAT", marks: 1,
    question: `A program $P$ with running time $n^3$ solves an instance of size 500 in 3 seconds. How long (in seconds) will it take for $P$ to solve an instance of size 2000?`,
    answer: "192",
    solution: `Input size increases by a factor of $\\frac{2000}{500} = 4$.<br>Since time $\\propto n^3$, time multiplies by $4^3 = 64$: $3 \\times 64 = 192$ seconds.<br>Answer: 192.`
  },
  {
    id: 16115, displayId: "Q115", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `An algorithm takes 30 seconds for an input of size 1000. If the algorithm is quadratic, how large a problem can be solved in two minutes?`,
    options: [
      { key: "a", text: "2000" },
      { key: "b", text: "4000" },
      { key: "c", text: "6000" },
      { key: "d", text: "60000" }
    ],
    answer: "a",
    solution: `2 minutes $= 120$ seconds $= 4 \\times 30$ seconds.<br>For $T(n) = cn^2$, $n' = n\\sqrt{4} = 1000 \\times 2 = 2000$.<br>Answer: (a).`
  },
  {
    id: 16116, displayId: "Q116", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "MCQ", marks: 1,
    question: `An algorithm takes 6 seconds to solve a problem of size 100 and ten minutes to solve a problem of size 1000. What is the likely running time of the algorithm?`,
    options: [
      { key: "a", text: "constant" },
      { key: "b", text: "linear" },
      { key: "c", text: "quadratic" },
      { key: "d", text: "cubic" }
    ],
    answer: "c",
    solution: `Input size increased by a factor of $\\frac{1000}{100} = 10$.<br>Time increased from $6$ s to $600$ s, a factor of $100 = 10^2$.<br>Hence the running time is quadratic.<br>Answer: (c).`
  },
  {
    id: 16117, displayId: "Q117", subject: "Data Structures & Algorithms", topic: "Asymptotic Complexity", type: "NAT", marks: 1,
    question: `If it takes 10 ms to run the following program for $n = 50$, how long (in ms) will it take to run for $n = 500$?<pre class="code-block"><code>sum = 0;
for (i = 0; i &lt; n / 2; i++)
    for (j = i; j &lt; n / 4; j++)
        sum++;</code></pre>`,
    answer: "1000",
    solution: `Total iterations $= \\sum_{i=0}^{n/4 - 1} (n/4 - i) = \\Theta(n^2)$.<br>Increasing $n$ by a factor of $10$ multiplies time by $10^2 = 100$: $10 \\times 100 = 1000$ ms.<br>Answer: 1000.`
  }
];
