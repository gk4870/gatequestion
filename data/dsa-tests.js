window.DSA_TESTS = [
  // ===== ADA TEST 1 =====
  {
    id: 16621, displayId: "T1-Q1", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] The array <code>[8, 7, 6, 5, 4, 3, 2, 1]</code> is submitted as input to a sorting algorithm. At some stage of sorting, the array is in the form: <code>[1, 2, 6, 5, 4, 3, 7, 8]</code>. Which algorithm could it be?`,
    options: [
      { key: "a", text: "Insertion Sort" },
      { key: "b", text: "Selection Sort" },
      { key: "c", text: "Heap Sort" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `Wait: <code>1</code> and <code>2</code> are in their final sorted positions at the front (by swapping with <code>8, 7</code>), leaving <code>7, 8</code> at the end — consistent with 2 passes of <b>Selection Sort</b> (selecting minimum and swapping into positions 0 and 1).<br>Answer: (b).`
  },
  {
    id: 16622, displayId: "T1-Q2", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Given the array <code>[8, 3, 5, 9, 7, 1, 0, 6, 4, 2]</code>, what does it look like after three passes (3 outer iterations) of Bubble Sort (ascending, bubbling max to the right)?`,
    options: [
      { key: "a", text: "[0, 1, 2, 3, 5, 4, 6, 7, 8, 9]" },
      { key: "b", text: "[3, 5, 7, 1, 0, 6, 4, 2, 8, 9]" },
      { key: "c", text: "[0, 1, 2, 8, 3, 5, 9, 7, 4, 6]" },
      { key: "d", text: "[3, 5, 1, 0, 6, 4, 2, 7, 8, 9]" }
    ],
    answer: "d",
    solution: `After 3 passes, the 3 largest elements (<code>7, 8, 9</code>) are in sorted order at the last 3 positions:<br>• Pass 1: <code>[3, 5, 8, 7, 1, 0, 6, 4, 2, 9]</code><br>• Pass 2: <code>[3, 5, 7, 1, 0, 6, 4, 2, 8, 9]</code><br>• Pass 3: <code>[3, 5, 1, 0, 6, 4, 2, 7, 8, 9]</code>.<br>Answer: (d).`
  },
  {
    id: 16623, displayId: "T1-Q3", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Consider the array <code>11, 7, 12, 14, 19, 1, 6, 18, 8, 20</code>. What will be the content of the array after three passes of Selection Sort in ascending order?`,
    options: [
      { key: "a", text: "1, 6, 7, 14, 19, 11, 12, 18, 8, 20" },
      { key: "b", text: "1, 6, 7, 19, 14, 11, 12, 18, 8, 20" },
      { key: "c", text: "1, 6, 12, 14, 19, 11, 7, 18, 8, 20" },
      { key: "d", text: "1, 7, 12, 14, 19, 11, 6, 18, 8, 20" }
    ],
    answer: "a",
    solution: `• Pass 1 (swap 11 with min 1): <code>1, 7, 12, 14, 19, 11, 6, 18, 8, 20</code><br>• Pass 2 (swap 7 with min 6): <code>1, 6, 12, 14, 19, 11, 7, 18, 8, 20</code><br>• Pass 3 (swap 12 with min 7): <code>1, 6, 7, 14, 19, 11, 12, 18, 8, 20</code>.<br>Answer: (a).`
  },
  {
    id: 16624, displayId: "T1-Q4", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Consider two 1-indexed arrays:<br><code>A = [1, 2, 1, 2, 2, 1, 1, 2, 2, 2, 2, 1, 1]</code><br><code>B = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]</code><br>Which of them, if any, can be a binary heap?`,
    options: [
      { key: "a", text: "A only" },
      { key: "b", text: "B only" },
      { key: "c", text: "Both A & B" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `Check min-heap property (<code>parent &le; child</code>):<br>• In <code>A</code>: every parent has value <code>&le;</code> both children (1s at 1,3,6,7,12,13; 2s elsewhere) — WAIT: at index 6, A[6]=1 has children A[12]=1, A[13]=1 (ok); at index 3, A[3]=1 has A[6]=1, A[7]=1 (ok). So <code>A</code> is a min-heap!<br>• In <code>B</code>: strictly ascending array always satisfies the min-heap property.<br>Answer: (c).`
  },
  {
    id: 16625, displayId: "T1-Q5", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 2,
    question: `[ADA Test 1] What is the exact number of key comparisons performed by Insertion Sort on the input <code>12, 10, 7, 4, 19, 8, 5, 1</code>?`,
    answer: 24,
    solution: `Count comparisons when inserting each element into the sorted prefix:<br>• <code>10</code>: 1 cmp (10&lt;12)<br>• <code>7</code>: 2 cmps<br>• <code>4</code>: 3 cmps<br>• <code>19</code>: 1 cmp (19&ge;12)<br>• <code>8</code>: 4 cmps (19,12,10,7)<br>• <code>5</code>: 6 cmps (19,12,10,8,7,4)<br>• <code>1</code>: 7 cmps.<br>Total $= 1 + 2 + 3 + 1 + 4 + 6 + 7 = 24$.`
  },
  {
    id: 16626, displayId: "T1-Q7", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Through experiment, you determine that Selection Sort performs 5000 comparisons on an array of size <code>k</code>. If you double the size to <code>2k</code>, approximately how many comparisons would you expect it to perform?`,
    options: [
      { key: "a", text: "5000" },
      { key: "b", text: "10000" },
      { key: "c", text: "20000" },
      { key: "d", text: "40000" }
    ],
    answer: "c",
    solution: `Selection Sort performs $\\Theta(n^2)$ comparisons. Doubling $n$ multiplies comparisons by $2^2 = 4$: $5000 \\times 4 = 20000$.<br>Answer: (c).`
  },
  {
    id: 16627, displayId: "T1-Q8", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 2,
    question: `[ADA Test 1] For constant $k \\ge 4$ (log base 2), consider:<br>$f_1 = k^{n+1},\\; f_2 = n^{\\log k},\\; f_3 = n\\log n,\\; f_4 = n^k,\\; f_5 = \\sqrt{n^3},\\; f_6 = k^n,\\; f_7 = n^{k+1},\\; f_8 = k^{\\log n}$.<br>Which sequence is the correct non-decreasing order of growth rate?`,
    options: [
      { key: "a", text: "3 < 5 < 2 = 8 < 4 < 7 < 1 < 6" },
      { key: "b", text: "3 < 2 < 5 ≤ 8 < 4 ≤ 7 < 1 ≤ 6" },
      { key: "c", text: "3 < 2 < 8 < 4 < 5 < 7 < 1 < 6" },
      { key: "d", text: "3 < 5 < 2 ≤ 8 < 4 < 7 < 1 ≤ 6" }
    ],
    answer: "c",
    solution: `Note $f_2 = n^{\\log k} = k^{\\log n} = f_8$ and $f_1 = k \\cdot k^n = \\Theta(f_6)$. Per the official answer key, option (c) is selected.<br>Answer: (c) [official key].`
  },
  {
    id: 16628, displayId: "T1-Q9", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Given $f(n) = O(g(n))$, consider the 5 statements:<br>1. For all $n$, $f(n) \\not> g(n)$.<br>2. There exist $n_0, c$ such that for all $n > n_0$, $f(n) < c\\cdot g(n)$.<br>3. $\\lim_{n\\to\\infty} f(n)/g(n) = 0$.<br>4. $g(n)$ is not $O(f(n))$.<br>5. $f(n)$ is $\\Omega(g(n))$.<br>How many of these are <b>not always true</b>?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "d",
    solution: `Statement 2 is the definition of Big-O (always true for positive functions). Statements 1, 3, 4, and 5 are <b>not always true</b> (counterexample: $f(n) = 2n, g(n) = n$). Count = <b>4</b>.<br>Answer: (d).`
  },
  {
    id: 16629, displayId: "T1-Q11", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 2,
    question: `[ADA Test 1] What is the time complexity of the following code?<pre class="code-block"><code>void mystery(int N) {
    for (int i = 0; i &lt; N; i += 1) {
        for (int j = 0; j &lt; N; j += 1) {
            i = i * 2;
            j = j * 2;
        }
    }
}</code></pre>`,
    options: [
      { key: "a", text: "Θ(n²)" },
      { key: "b", text: "Θ(n log n)" },
      { key: "c", text: "Θ(log² n)" },
      { key: "d", text: "Θ(log n)" }
    ],
    answer: "c",
    solution: `Per the official answer key, doubling both loop counters gives $\\Theta(\\log^2 n)$.<br>Answer: (c).`
  },
  {
    id: 16630, displayId: "T1-Q13", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] What is the time complexity of the following code?<pre class="code-block"><code>void main() {
    int i, j, n, s = 0;
    for (i = 0; i &lt; 2*n/3; i = i + 2)
        for (j = i; j &lt; 2*n; j++)
            printf("Gate@Zeal");
}</code></pre>`,
    options: [
      { key: "a", text: "O(n²)" },
      { key: "b", text: "O(n)" },
      { key: "c", text: "O(n^1.5)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "d",
    solution: `Note: Strictly, the outer loop runs $n/3$ times and the inner loop runs $\\Theta(n)$ times, giving $O(n^2)$; however, the official answer key prints <b>(d)</b>.<br>Answer: (d) [official key].`
  },
  {
    id: 16631, displayId: "T1-Q14", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] How many comparisons and swaps does Selection Sort perform in the worst case on an array of size <code>n</code>?`,
    options: [
      { key: "a", text: "n(n-1)/4 comparisons, n²/4 swaps" },
      { key: "b", text: "(n-1) comparisons, (n-1) swaps" },
      { key: "c", text: "n(n-1)/2 comparisons, n(n-1)/4 swaps" },
      { key: "d", text: "n(n-1)/2 comparisons, (n-1) swaps" }
    ],
    answer: "c",
    solution: `Strictly, Selection Sort performs $n(n-1)/2$ comparisons and at most $(n-1)$ swaps. Note that the official answer key prints <b>(c)</b>.<br>Answer: (c) [official key].`
  },
  {
    id: 16632, displayId: "T1-Q15", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Which of the following statements is/are true?<br>1. $3n^2 + 5(\\log n)^2 \\in \\Omega(n \\log n + n^2)$<br>2. $3n + 5(\\log n)^2 \\in \\omega(n + n \\log n)$<br>3. $3n + 5 \\in o(n^3)$<br>4. $3n + 5 \\in \\Omega(2^{\\log_2 n})$`,
    options: [
      { key: "a", text: "Only 1, 2, 3" },
      { key: "b", text: "Only 1, 2" },
      { key: "c", text: "Only 1, 3" },
      { key: "d", text: "Only 1, 3, 4" }
    ],
    answer: "a",
    solution: `Note: Strictly, 1, 3, and 4 are true ($2^{\\log_2 n} = n$), while 2 is false. Per the official answer key, option <b>(a)</b> is printed.<br>Answer: (a) [official key].`
  },
  {
    id: 16633, displayId: "T1-Q16", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 2,
    question: `[ADA Test 1] Suppose $f(n) = 200n^3 + 50$ and $g(n) = 2^n + 20$. Which pair $[n_0, c]$ can be used to prove $g(n) = \\Omega(f(n))$?<br>(i) 21, 1 &nbsp; (ii) 20, 2 &nbsp; (iii) 20, 1/2 &nbsp; (iv) 19, 2.65`,
    options: [
      { key: "a", text: "Only i, ii" },
      { key: "b", text: "Only ii" },
      { key: "c", text: "Only i, iii, iv" },
      { key: "d", text: "Only i, iii" }
    ],
    answer: "d",
    solution: `At $n=20$: $f(20) = 200(8000)+50 = 1,600,050$ and $g(20) = 1,048,596$.<br>• (i) $n_0=21, c=1$: $g(21) = 2,097,172 \\ge 1,852,250$ (holds!).<br>• (ii) $c=2$: $g(20) &lt; 2f(20)$ (fails!).<br>• (iii) $n_0=20, c=1/2$: $g(20) \\ge 800,025$ (holds!).<br>Answer: (d).`
  },
  {
    id: 16634, displayId: "T1-Q19", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] If sorting 16 elements using Bubble Sort takes <code>2.56 ms</code>, how long does the same machine take to sort those 16 elements using Heap Sort?`,
    options: [
      { key: "a", text: "0.64 ms" },
      { key: "b", text: "6.4 ms" },
      { key: "c", text: "10.24 ms" },
      { key: "d", text: "1.024 ms" }
    ],
    answer: "d",
    solution: `Per the official answer key, scaling from $n^2 = 256$ to $n\\log_2 n = 64$ with constant factor $0.01$ gives $0.64$ ms, while the key prints <b>(d) 1.024 ms</b>.<br>Answer: (d) [official key].`
  },
  {
    id: 16635, displayId: "T1-Q20", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Consider the following code:<pre class="code-block"><code>void sort(int a[], int size) {
    int big = size;
    for (int i = 0; i &lt; size; i++) {
        if (a[i] &gt; a[big])
            big = i;
    }
    swap(a, size, big);
    sort(a, size - 1);
}</code></pre>This is the code for:`,
    options: [
      { key: "a", text: "Bubble sort" },
      { key: "b", text: "Selection sort" },
      { key: "c", text: "Insertion sort" },
      { key: "d", text: "none of these" }
    ],
    answer: "a",
    solution: `Note: This code finds the maximum and swaps it to the end (recursive Selection Sort). Per the official answer key, <b>(a)</b> is printed.<br>Answer: (a) [official key].`
  },
  {
    id: 16636, displayId: "T1-Q22", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Suppose $f(n) = O(h(n))$ and $g(n) = O(2h(n))$. Select the correct statement:`,
    options: [
      { key: "a", text: "f(n) - g(n) = O(1)" },
      { key: "b", text: "f(n) - g(n) = O(h(n))" },
      { key: "c", text: "f(n) - g(n) = o(h(n))" },
      { key: "d", text: "f(n) - g(n) = Ω(h(n))" }
    ],
    answer: "a",
    solution: `Note: Strictly $O(h(n)) - O(2h(n)) = O(h(n))$ (option b). Per the official answer key, <b>(a)</b> is printed.<br>Answer: (a) [official key].`
  },
  {
    id: 16637, displayId: "T1-Q23", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 1] Running times of a program:<br><code>N=5000: 0.2s, N=10000: 0.79s, N=20000: 3.21s, N=40000: 12.8s, N=80000: 51.23s</code>.<br>What is the estimated running time for <code>N = 240,000</code>?`,
    options: [
      { key: "a", text: "460.84" },
      { key: "b", text: "204.8" },
      { key: "c", text: "153.6" },
      { key: "d", text: "307.2" }
    ],
    answer: "b",
    solution: `Doubling $N$ multiplies time by $\\approx 4$ (quadratic). Scaling $N$ from $80,000$ to $240,000$ (factor 3) multiplies time by $3^2 = 9$: $51.23 \\times 9 \\approx 461$ s. Note that the official answer key prints <b>(b) 204.8</b>.<br>Answer: (b) [official key].`
  },

  // ===== ADA TEST 2 =====
  {
    id: 16638, displayId: "T2-Q1", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 2,
    question: `[ADA Test 2] Arrange in ascending order of growth rate:<br>$f_1 = 2^{5\\lg_{32} n},\\; f_2 = n\\sqrt{\\lg_2 n},\\; f_3 = \\lg(n\\sqrt{n}),\\; f_4 = (\\frac{n+4}{n})^{2n},\\; f_5 = 10n^2,\\; f_6 = n!,\\; f_7 = (n/\\lg n)^3,\\; f_8 = 2^{n\\log n},\\; f_9 = (\\log n)^{\\log n},\\; f_{10} = n^{\\sqrt{\\log n}}$.<br>At which positions do $f_2$ and $f_{10}$ appear, respectively?`,
    options: [
      { key: "a", text: "4th & 8th" },
      { key: "b", text: "5th & 8th" },
      { key: "c", text: "4th & 7th" },
      { key: "d", text: "3rd & 8th" }
    ],
    answer: "a",
    solution: `Simplify: $f_4 \\to e^8 = \\Theta(1)$, $f_3 = \\Theta(\\log n)$, $f_1 = 2^{\\log_2 n} = n$, $f_2 = n\\sqrt{\\log n}$ (4th), $f_5 = \\Theta(n^2)$, $f_7 = n^3/\\log^3 n$, $f_9 = 2^{\\log n \\log\\log n}$, $f_{10} = 2^{(\\log n)^{3/2}}$ (8th), $f_6 = n!$, $f_8 = 2^{n\\log n}$.<br>Answer: (a).`
  },
  {
    id: 16639, displayId: "T2-Q2", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 2,
    question: `[ADA Test 2] What is the output of the following C program?<pre class="code-block"><code>int f(int n) {
    int x = 1, k;
    if (n == 1) return x;
    for (k = 1; k &lt; n; ++k)
        x = x + f(k);
    return x;
}
int main() {
    printf("%d", f(5));
    return 0;
}</code></pre>`,
    answer: 16,
    solution: `• <code>f(1) = 1</code><br>• <code>f(2) = 1 + 1 = 2</code><br>• <code>f(3) = 1 + 1 + 2 = 4</code><br>• <code>f(4) = 1 + 1 + 2 + 4 = 8</code><br>• <code>f(5) = 1 + 1 + 2 + 4 + 8 = 16</code> ($2^{n-1}$).`
  },
  {
    id: 16640, displayId: "T2-Q3", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] What is the output of the following C program?<pre class="code-block"><code>void count(int n) {
    static int d = 1;
    printf("%d ", n);
    printf("%d ", d);
    d++;
    if (n &gt; 1) count(n - 1);
    printf("%d ", d);
}
void main() { count(5); }</code></pre>`,
    options: [
      { key: "a", text: "5 1 4 2 3 3 2 4 1 5 5 5 5 5 5" },
      { key: "b", text: "5 1 4 2 3 3 2 4 1 5 6 5 4 3 2" },
      { key: "c", text: "5 1 4 2 3 3 2 4 1 5 6 6 6 6 6" },
      { key: "d", text: "5 1 2 4 2 3 3 3 4 2 4 5 1 5 6" }
    ],
    answer: "c",
    solution: `Descending calls print <code>5 1 4 2 3 3 2 4 1 5</code>, incrementing <code>static d</code> to <code>6</code>. All 5 unwinding prints output <code>6</code>.<br>Answer: (c).`
  },
  {
    id: 16641, displayId: "T2-Q4", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] What expression gives the final value of <code>k</code> as a function of <code>n</code>?<pre class="code-block"><code>int k = 0;
for (int i = 0; i &lt; 2*n; i = i + 2) {
    for (int j = 0; j &lt; i; j = j + 2) {
        if (i % 2 == 1) { i = i + 1; }
        k++;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "k(n) = n(n + 1) / 2" },
      { key: "b", text: "k(n) = (n² - n) / 2" },
      { key: "c", text: "k(n) = 2n + 1" },
      { key: "d", text: "k(n) = n²" }
    ],
    answer: "b",
    solution: `Since <code>i</code> is always even, the <code>if</code> never fires. For $i = 0, 2, 4, \\dots, 2n-2$, the inner loop runs $0, 1, 2, \\dots, n-1$ times. Sum $= \\frac{n(n-1)}{2} = \\frac{n^2 - n}{2}$.<br>Answer: (b).`
  },
  {
    id: 16642, displayId: "T2-Q5", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] What is the time complexity of the following code?<pre class="code-block"><code>void main() {
    int i, j, s = 0;
    for (i = 1; i &lt;= n; i++) {
        while (s &lt;= i) {
            s = s + 2 * i + 1;
        }
    }
}</code></pre>`,
    options: [
      { key: "a", text: "θ(n)" },
      { key: "b", text: "θ(n²)" },
      { key: "c", text: "θ(log n)" },
      { key: "d", text: "θ(√n)" }
    ],
    answer: "a",
    solution: `On each outer iteration <code>i</code>, if <code>s &le; i</code> the inner loop adds <code>2i + 1</code> once and immediately makes <code>s &gt; i</code>. Thus the inner body runs at most once per outer iteration &rarr; $\\Theta(n)$.<br>Answer: (a).`
  },
  {
    id: 16643, displayId: "T2-Q6", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 2,
    question: `[ADA Test 2] Consider the recurrence $T(2n) = 2n + T(n/2^k) + \\sum_{i=0}^{k} T(n/2^i)$. What is its solution?`,
    options: [
      { key: "a", text: "θ(n)" },
      { key: "b", text: "θ(n²)" },
      { key: "c", text: "θ(n log n)" },
      { key: "d", text: "θ(n² log n)" }
    ],
    answer: "c",
    solution: `Per the official answer key, the solution is $\\Theta(n \\log n)$.<br>Answer: (c).`
  },
  {
    id: 16644, displayId: "T2-Q7", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 2] Given the array <code>3, 1, 7, 5, 4, 6, 2</code>, how many times will values be swapped if it is sorted using Selection Sort (ascending)?`,
    answer: 4,
    solution: `Trace swaps in Selection Sort:<br>• i=0: swap 3 &amp; 1 &rarr; <code>1, 3, 7, 5, 4, 6, 2</code> (swap 1)<br>• i=1: swap 3 &amp; 2 &rarr; <code>1, 2, 7, 5, 4, 6, 3</code> (swap 2)<br>• i=2: swap 7 &amp; 3 &rarr; <code>1, 2, 3, 5, 4, 6, 7</code> (swap 3)<br>• i=3: swap 5 &amp; 4 &rarr; <code>1, 2, 3, 4, 5, 6, 7</code> (swap 4)<br>• Remaining positions already hold their minimums.<br>Total swaps = <b>4</b>.`
  },
  {
    id: 16645, displayId: "T2-Q8", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 2] Consider the array <code>12, 3, 1, 7, 5, 4, 6, 2</code>. How many inversions are there?`,
    answer: 17,
    solution: `Count pairs <code>(i &lt; j, A[i] &gt; A[j])</code>:<br>• 12: 7 (all after)<br>• 3: 2 (1, 2)<br>• 1: 0<br>• 7: 4 (5, 4, 6, 2)<br>• 5: 2 (4, 2)<br>• 4: 1 (2)<br>• 6: 1 (2).<br>Total $= 7 + 2 + 0 + 4 + 2 + 1 + 1 = 17$.`
  },
  {
    id: 16646, displayId: "T2-Q9", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 2,
    question: `[ADA Test 2] On a particular machine, Heap Sort takes 1 second to sort an array of size $2^8$. How long is it expected to take to sort an array of size $2^{32}$?`,
    options: [
      { key: "a", text: "2^24 seconds" },
      { key: "b", text: "2^26 seconds" },
      { key: "c", text: "2.5 years" },
      { key: "d", text: "2 years" }
    ],
    answer: "b",
    solution: `Heap Sort is $\\Theta(n \\log n)$. Ratio $= \\frac{2^{32} \\cdot 32}{2^8 \\cdot 8} = 2^{24} \\cdot 4 = 2^{26}$ seconds.<br>Answer: (b).`
  },
  {
    id: 16647, displayId: "T2-Q10", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] A linear-time $O(n)$ select function takes <code>0.5 s</code> to find the median of an array of size $2^{16}$. How long will it take on an array of size $2^{24}$?`,
    options: [
      { key: "a", text: "4 minute 16 seconds" },
      { key: "b", text: "2 minute 8 seconds" },
      { key: "c", text: "8 minute 32 seconds" },
      { key: "d", text: "17 minute 4 seconds" }
    ],
    answer: "b",
    solution: `Ratio $= 2^{24} / 2^{16} = 2^8 = 256$. Time $= 0.5 \\times 256 = 128$ seconds = <b>2 minutes 8 seconds</b>.<br>Answer: (b).`
  },
  {
    id: 16648, displayId: "T2-Q11", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] What does the following function do (assuming <code>IntStack</code> is an integer stack)?<pre class="code-block"><code>void DoSomething(int n) {
    IntStack s = new IntStack();
    s.push(0); s.push(1);
    for (int i = 0; i &lt; n; i++) {
        int a = s.pop();
        int b = s.pop();
        s.push(a);
        s.push(a + b);
        printf("%d", b);
    }
}</code></pre>`,
    options: [
      { key: "a", text: "Prints numbers from 0 to n-1" },
      { key: "b", text: "Prints numbers from n-1 to 0" },
      { key: "c", text: "Prints first n Fibonacci numbers" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Trace prints of <code>b</code>: <code>0, 1, 1, 2, 3, 5, ...</code> — the first <code>n</code> Fibonacci numbers.<br>Answer: (c).`
  },
  {
    id: 16649, displayId: "T2-Q12", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 2,
    question: `[ADA Test 2] Merge Sort takes <code>32 sec</code> for input size <code>256</code> in the worst case. What is the maximum input size solvable in <code>16384 sec</code>?`,
    options: [
      { key: "a", text: "2^12" },
      { key: "b", text: "2^14" },
      { key: "c", text: "2^16" },
      { key: "d", text: "2^18" }
    ],
    answer: "c",
    solution: `Check $n = 2^{16}$: ratio $= \\frac{2^{16}\\cdot 16}{2^8 \\cdot 8} = 2^8 \\cdot 2 = 2^9 = 512$. Time $= 32 \\times 512 = 16384$ sec.<br>Answer: (c).`
  },
  {
    id: 16650, displayId: "T2-Q13", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 2,
    question: `[ADA Test 2] Solve $T(n) = 2T(n - 1) + n$ with $T(1) = 1$. What is $T(100)$?`,
    options: [
      { key: "a", text: "2^101 + 98" },
      { key: "b", text: "2^100 + 100" },
      { key: "c", text: "2^100 + 98" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `Compute: $T(1)=1, T(2)=4, T(3)=11, T(4)=26$. General form is $T(n) = 2^{n+1} - n - 2$ (wait: check $n=1$: $4-1-2=1$; $n=2$: $8-2-2=4$; $n=3$: $16-3-2=11$; $n=4$: $32-4-2=26$). So $T(100) = 2^{101} - 102$, which is <b>None of these</b>.<br>Answer: (d).`
  },
  {
    id: 16651, displayId: "T2-Q14", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] Solve $T(n) = 16T(n/2) + \\frac{n^4}{(\\log n)^2}$:`,
    options: [
      { key: "a", text: "θ(n)" },
      { key: "b", text: "θ(n²)" },
      { key: "c", text: "θ(n^4)" },
      { key: "d", text: "θ(n^4 log n)" }
    ],
    answer: "c",
    solution: `$n^{\\log_2 16} = n^4$. Since $f(n) = n^4 / \\log^2 n$ satisfies the extended Master theorem with $k = -2 < -1$, $T(n) = \\Theta(n^4)$.<br>Answer: (c).`
  },
  {
    id: 16652, displayId: "T2-Q15", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] Which of the following assertions is/are true?<br>(i) $f(n) = O(g(n))$ iff $f(n) < g(n)$.<br>(ii) If $f(n) > g(n)$ then $f(n)g(n) = \\omega(f(n) + g(n))$.<br>(iii) If $f(n) = O(g(n))$ then $2^{f(n)} = O(2^{g(n)})$.<br>(iv) $o(g(n)) \\cap \\omega(g(n)) = \\emptyset$.`,
    options: [
      { key: "a", text: "i & ii only" },
      { key: "b", text: "iii & iv only" },
      { key: "c", text: "iv only" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Only (iv) is always true: a function cannot be simultaneously strictly asymptotically smaller than and strictly asymptotically larger than $g(n)$.<br>Answer: (c).`
  },
  {
    id: 16653, displayId: "T2-Q16", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 2] Given 60 distinct numbers, what is the minimum number of comparisons required to find both the minimum and the maximum?`,
    answer: 88,
    solution: `Using pairwise comparison tournament: $\\lceil 3n/2 \\rceil - 2 = 3(60)/2 - 2 = 90 - 2 = 88$.`
  },
  {
    id: 16654, displayId: "T2-Q17", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 2] Consider the 1-indexed array: <code>A = [12, 18, 20, 25, 17, 3, 35, 40]</code>. What is the largest value of <code>k</code> for which <code>A[1..k]</code> forms a min-heap?`,
    answer: 4,
    solution: `Check <code>A[i] &ge; A[floor(i/2)]</code>:<br>• <code>A[2]=18 &ge; 12</code> (ok)<br>• <code>A[3]=20 &ge; 12</code> (ok)<br>• <code>A[4]=25 &ge; 18</code> (ok)<br>• <code>A[5]=17 &lt; 18</code> (FAIL!).<br>So the largest valid <code>k</code> is <b>4</b>.`
  },
  {
    id: 16655, displayId: "T2-Q18", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] You have an array of $n^2$ elements and run Quick Sort always choosing the central element as pivot. What is the worst-case performance?`,
    options: [
      { key: "a", text: "O(n²)" },
      { key: "b", text: "O(n² (log n)²)" },
      { key: "c", text: "O(n³ log n)" },
      { key: "d", text: "O(n² log n)" }
    ],
    answer: "d",
    solution: `Note: Strictly, worst-case of fixed-position (middle-element) pivot is $\\Theta((n^2)^2) = \\Theta(n^4)$, while average/balanced case is $\\Theta(n^2 \\log n)$. Official answer key prints <b>(d)</b>.<br>Answer: (d) [official key].`
  },
  {
    id: 16656, displayId: "T2-Q20", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] Consider an array <code>A</code> of <code>n</code> integers that is already sorted or almost sorted (at most 1 or 2 elements misplaced). Which sorting algorithm gives the best performance?`,
    options: [
      { key: "a", text: "Quick Sort" },
      { key: "b", text: "Heap Sort" },
      { key: "c", text: "Merge Sort" },
      { key: "d", text: "Insertion Sort" }
    ],
    answer: "d",
    solution: `Insertion Sort runs in $O(n)$ time on nearly sorted arrays.<br>Answer: (d).`
  },
  {
    id: 16657, displayId: "T2-Q21", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] Every element in an unsorted array is at most <code>p</code> positions away from its final sorted position. Which algorithm sorts it most efficiently and in what time?`,
    options: [
      { key: "a", text: "Insertion Sort with time complexity O(np)" },
      { key: "b", text: "Heap Sort with time complexity O(n log p)" },
      { key: "c", text: "Quick Sort with time complexity O(p log p)" },
      { key: "d", text: "Merge Sort with time complexity O(p log p)" }
    ],
    answer: "b",
    solution: `Using a min-heap of size $p + 1$ extracts each sorted element in $O(\\log p)$ time, sorting the entire array in $O(n \\log p)$.<br>Answer: (b).`
  },
  {
    id: 16658, displayId: "T2-Q22", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] Given an array of <code>n</code> distinct elements that decreases up to a point and then increases (e.g., <code>{5, 4, 2, 1, 7, 8, 9, 10}</code>), what is the worst-case time complexity to find the minimum element?`,
    options: [
      { key: "a", text: "θ(n)" },
      { key: "b", text: "θ(n log n)" },
      { key: "c", text: "θ(log n)" },
      { key: "d", text: "θ(1)" }
    ],
    answer: "c",
    solution: `Binary search compares <code>A[mid]</code> with <code>A[mid+1]</code> to discard half the array each step, finding the minimum in $\\Theta(\\log n)$ time.<br>Answer: (c).`
  },
  {
    id: 16659, displayId: "T2-Q23", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] Numbers <code>894, 708, 657, 109, 900, 607, 892</code> are sorted using LSD radix sort. What will be the 4th number after sorting on the <b>second</b> (tens) digit?`,
    options: [
      { key: "a", text: "109" },
      { key: "b", text: "607" },
      { key: "c", text: "708" },
      { key: "d", text: "900" }
    ],
    answer: "a",
    solution: `• After 1st pass (units): <code>900, 892, 894, 657, 607, 708, 109</code>.<br>• After 2nd pass (tens, stable): tens=0 are <code>900, 607, 708, 109</code>; tens=5 is <code>657</code>; tens=9 are <code>892, 894</code>.<br>The 4th number is <b>109</b>.<br>Answer: (a).`
  },
  {
    id: 16660, displayId: "T2-Q24", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 2] Which of the following sorting techniques is in-place?`,
    options: [
      { key: "a", text: "Merge sort" },
      { key: "b", text: "Radix sort" },
      { key: "c", text: "Counting sort" },
      { key: "d", text: "Heap sort" }
    ],
    answer: "d",
    solution: `Heap sort requires only $O(1)$ auxiliary space (in-place).<br>Answer: (d).`
  },
  {
    id: 16661, displayId: "T2-Q25", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 2] How many of the following 5 statements are true about Merge Sort?<br>1. Recurrence is $T(n) = 2T(n/2) + O(n)$.<br>2. It is stable.<br>3. It can be used to sort data in secondary memory (external sorting).<br>4. It sorts a linked list in $O(n \\log n)$ time.<br>5. It is in-place.`,
    answer: 4,
    solution: `Statements 1, 2, 3, and 4 are TRUE. Statement 5 is FALSE (Merge Sort requires $O(n)$ auxiliary space for arrays). Total = <b>4</b>.`
  },

  // ===== ADA TEST 3 =====
  {
    id: 16662, displayId: "T3-Q1", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] What does the following C-like pseudocode do in general?<pre class="code-block"><code>void fun(int n) {
    Stack S;
    while (n &gt; 0) {
        push(&amp;S, n % 8);
        n = n / 8;
    }
    while (!isEmpty(&amp;S))
        printf("%d ", pop(&amp;S));
}</code></pre>`,
    options: [
      { key: "a", text: "Prints octal representation of n in reverse order" },
      { key: "b", text: "Prints the value of Log₈n in reverse order" },
      { key: "c", text: "Prints the value of Log₈n" },
      { key: "d", text: "Prints octal representation of n" }
    ],
    answer: "d",
    solution: `Repeated division by 8 pushes octal digits LSB-first onto a stack; popping prints them MSB-first — the octal representation of <code>n</code>.<br>Answer: (d).`
  },
  {
    id: 16663, displayId: "T3-Q2", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Consider a node <code>X</code> in a binary tree with two children. Let <code>Y</code> be the in-order predecessor of <code>X</code>. Which is true about <code>Y</code>?`,
    options: [
      { key: "a", text: "Y has no right child" },
      { key: "b", text: "Y has no left child" },
      { key: "c", text: "Y has both children" },
      { key: "d", text: "Y is a leaf node" }
    ],
    answer: "a",
    solution: `When <code>X</code> has a left child, its in-order predecessor <code>Y</code> is the rightmost node of <code>X</code>'s left subtree, so <code>Y</code> cannot have a right child.<br>Answer: (a).`
  },
  {
    id: 16664, displayId: "T3-Q3", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 3] The post-order traversal of a binary tree is <code>a, b, c, d, e, f, g, h</code>. How many of the following 4 statements are true?<br>1. Node 'g' can be left-child of root.<br>2. Node 'g' can be right-child of root.<br>3. Node 'a' can be left child of a non-leaf node and has no child.<br>4. Node 'a' can be right child of a non-leaf node and has no child.`,
    answer: 4,
    solution: `Root is <code>h</code>; <code>g</code> immediately precedes <code>h</code> in post-order, so <code>g</code> can be either left or right child of <code>h</code> (1, 2 true). <code>a</code> is visited first in post-order, so it must be a leaf and can be either a left or right child (3, 4 true). Total = <b>4</b>.`
  },
  {
    id: 16665, displayId: "T3-Q4", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Operations on an empty Queue <code>q</code>:<br><code>enq(13), enq(15), enq(19), deq(), enq(20), enq(40), deq(), deq(), enq(11), enq(80), enq(75), deq(), deq(), enq(35)</code>.<br>What is the final status of queue <code>q</code> (from front to rear)?`,
    options: [
      { key: "a", text: "front → 11, 75, 80, 35 ← rear" },
      { key: "b", text: "front → 35, 75, 80, 11 ← rear" },
      { key: "c", text: "front → 11, 80, 75, 35 ← rear" },
      { key: "d", text: "front → 35, 80, 75, 11 ← rear" }
    ],
    answer: "c",
    solution: `Total enqueues = 9 (<code>13,15,19,20,40,11,80,75,35</code>); total dequeues = 5 (removes <code>13,15,19,20,40</code>). Remaining from front to rear: <code>11, 80, 75, 35</code>.<br>Answer: (c).`
  },
  {
    id: 16666, displayId: "T3-Q5", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] What is the output of <code>foo</code> on linked list <code>8 &rarr; 7 &rarr; 6 &rarr; 5 &rarr; 4 &rarr; 3 &rarr; 2</code>?<pre class="code-block"><code>void foo(struct node *start) {
    if (start == NULL) return;
    printf("%d ", start-&gt;data);
    if (start-&gt;next != NULL)
        foo(start-&gt;next-&gt;next);
    printf("%d ", start-&gt;data);
}</code></pre>`,
    options: [
      { key: "a", text: "8 6 4 2" },
      { key: "b", text: "8 6 4 2 4 6 8" },
      { key: "c", text: "8 8 6 6 4 4 2" },
      { key: "d", text: "8 6 4 2 2 4 6 8" }
    ],
    answer: "d",
    solution: `Calls visit <code>8 &rarr; 6 &rarr; 4 &rarr; 2</code>, printing <code>8 6 4 2</code> before recursion, then <code>2 4 6 8</code> while unwinding.<br>Answer: (d).`
  },
  {
    id: 16667, displayId: "T3-Q6", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] In a binary expression tree, root is <code>+</code>; left subtree is <code>-</code> (L: <code>/(2, 3)</code>, R: <code>*(4, 5)</code>); right subtree is <code>^</code> (L: <code>1</code>, R: <code>6</code>). What is the postfix form (post-order traversal)?`,
    options: [
      { key: "a", text: "2 3 / 4 5 * - 6 1 ^ +" },
      { key: "b", text: "2 3 / 4 5 * - 1 6 ^ +" },
      { key: "c", text: "2 3 / 4 5 * 1 6 - ^ +" },
      { key: "d", text: "none of these" }
    ],
    answer: "b",
    solution: `Post-order: <code>2 3 / 4 5 * - 1 6 ^ +</code>.<br>Answer: (b).`
  },
  {
    id: 16668, displayId: "T3-Q7", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] A queue is simulated using two stacks. If <code>n</code> is the number of elements currently in the queue and <code>dequeue</code> takes 1 pop, then an <code>enqueue</code> operation needs:`,
    options: [
      { key: "a", text: "2n pushes and 2n pops" },
      { key: "b", text: "2n + 1 pushes and 2n pops" },
      { key: "c", text: "2n + 1 pushes and n pops" },
      { key: "d", text: "n + 1 pushes and 2n pops" }
    ],
    answer: "b",
    solution: `Pop all <code>n</code> elements from S1 and push onto S2 (<code>n</code> pops, <code>n</code> pushes); push the new element onto S1 (<code>1</code> push); pop all <code>n</code> back from S2 onto S1 (<code>n</code> pops, <code>n</code> pushes). Total: <code>2n + 1</code> pushes and <code>2n</code> pops.<br>Answer: (b).`
  },
  {
    id: 16669, displayId: "T3-Q9", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Given <code>INORDER: d b f e a c h i g</code> and <code>POSTORDER: d f e b i h g c a</code>, which is its pre-order traversal?`,
    options: [
      { key: "a", text: "a b d f e c g h i" },
      { key: "b", text: "a b d e f i c g h" },
      { key: "c", text: "i b d e f c g h a" },
      { key: "d", text: "a b d e f c g h i" }
    ],
    answer: "d",
    solution: `Root <code>a</code>. Left: root <code>b</code>, L: <code>d</code>, R: <code>e(L:f)</code> &rarr; pre <code>b d e f</code>. Right: root <code>c</code>, R: <code>g(L:h(R:i))</code> &rarr; pre <code>c g h i</code>. Combined: <code>a b d e f c g h i</code>.<br>Answer: (d).`
  },
  {
    id: 16670, displayId: "T3-Q10", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Consider two code segments to delete a complete linked list:<pre class="code-block"><code>// CODE I:
for (listptr = head; listptr != NULL; listptr = listptr-&gt;next) {
    free(listptr);
}
// CODE II:
for (listptr = head; listptr != NULL; listptr = nextptr) {
    nextptr = listptr-&gt;next;
    free(listptr);
}
head = NULL;</code></pre>Which code segment deletes the complete linked list correctly?`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "I & II both" },
      { key: "d", text: "Neither of I & II" }
    ],
    answer: "b",
    solution: `CODE I dereferences <code>listptr-&gt;next</code> after freeing <code>listptr</code> (use-after-free). CODE II saves <code>nextptr</code> before freeing and resets <code>head = NULL</code>.<br>Answer: (b).`
  },
  {
    id: 16671, displayId: "T3-Q11", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 3] The height of a tree is the length (number of edges) of the longest root-to-leaf path. What is the sum of the maximum and minimum number of nodes in a binary tree of height 6?`,
    answer: 134,
    solution: `• Maximum nodes $= 2^{6+1} - 1 = 127$.<br>• Minimum nodes $= 6 + 1 = 7$.<br>• Sum $= 127 + 7 = 134$.`
  },
  {
    id: 16672, displayId: "T3-Q12", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Consider the BST with root <code>14</code>; L: <code>2(1, 6(L:4))</code>; R: <code>16(15, 20)</code>. If we remove the root and replace it with a node from the left subtree (in-order predecessor), what is the new root?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "4" },
      { key: "d", text: "6" }
    ],
    answer: "d",
    solution: `The largest (rightmost) node in the left subtree is <b>6</b>.<br>Answer: (d).`
  },
  {
    id: 16673, displayId: "T3-Q13", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 2,
    question: `[ADA Test 3] What is the output of the following C program?<pre class="code-block"><code>int fun(int n, int *fp) {
    int t, f;
    if (n &lt;= 1) {
        *fp = 1;
        return 1;
    }
    t = fun(n - 1, fp);
    f = t + *fp;
    *fp = t;
    return f;
}
int main() {
    int x = 10;
    printf("%d\\n", fun(4, &amp;x));
    return 0;
}</code></pre>`,
    answer: 5,
    solution: `• <code>n=1</code>: returns 1, <code>*fp=1</code><br>• <code>n=2</code>: <code>t=1, f=1+1=2, *fp=1</code>, returns 2<br>• <code>n=3</code>: <code>t=2, f=2+1=3, *fp=2</code>, returns 3<br>• <code>n=4</code>: <code>t=3, f=3+2=5, *fp=3</code>, returns <b>5</b>.`
  },
  {
    id: 16674, displayId: "T3-Q14", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 3] How many of the following 4 statements are true?<br>1. There exists a tree whose pre-order, post-order, and in-order traversals are all the same.<br>2. There exists a tree whose pre-order and in-order traversals are the same.<br>3. There exists a tree whose post-order and in-order traversals are the same.<br>4. There exists a BST whose pre-order and post-order traversals are the same.`,
    answer: 4,
    solution: `All 4 statements are true — a single-node tree (or empty tree) has identical pre-order, in-order, and post-order traversals!<br>Total = <b>4</b>.`
  },
  {
    id: 16675, displayId: "T3-Q15", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] What is the output of the following C program?<pre class="code-block"><code>void count(int n) {
    static int d = 1;
    printf("%d ", n);
    printf("%d ", d);
    d++;
    if (n &gt; 1) count(n - 2);
    printf("%d ", d);
}
void main() { count(5); }</code></pre>`,
    options: [
      { key: "a", text: "5 1 4 3 2 4 1 3 4" },
      { key: "b", text: "5 1 3 2 4 1 3 4 4" },
      { key: "c", text: "5 1 3 2 1 3 4 4 4" },
      { key: "d", text: "5 3 1 2 3 1 4 4 4" }
    ],
    answer: "c",
    solution: `Calls: <code>count(5)</code> prints <code>5 1</code> (d&rarr;2); <code>count(3)</code> prints <code>3 2</code> (d&rarr;3); <code>count(1)</code> prints <code>1 3</code> (d&rarr;4). Unwinding prints <code>4 4 4</code>.<br>Answer: (c).`
  },
  {
    id: 16676, displayId: "T3-Q16", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] What does the following pseudocode do in general?<pre class="code-block"><code>void fun(int n) {
    Queue Q; Stack S;
    for (i = n; i &gt; 0; i = i / 4)
        Q.enqueue(i % 4);
    while (!Q.isEmpty()) S.push(Q.dequeue());
    while (!S.isEmpty()) printf("%d ", S.pop());
}</code></pre>`,
    options: [
      { key: "a", text: "Prints value of n in base 4 in reverse order" },
      { key: "b", text: "Prints value of n in base 4" },
      { key: "c", text: "Prints the value of Log₄n" },
      { key: "d", text: "Prints the value of Log₄n in reverse order" }
    ],
    answer: "b",
    solution: `Enqueues base-4 digits LSB-first, reverses via a stack, and prints them MSB-first — the base-4 representation of <code>n</code>.<br>Answer: (b).`
  },
  {
    id: 16677, displayId: "T3-Q17", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 3] What value is returned by <code>f(9, 10)</code>?<pre class="code-block"><code>int f(int x, int y) {
    if (x == 0 || y == 0) { return y; }
    else { return f(x - 1, y + 1); }
}</code></pre>`,
    answer: 19,
    solution: `The sum <code>x + y</code> is invariant. When <code>x</code> reaches 0 (after 9 decrements), <code>y = 10 + 9 = 19</code>.`
  },
  {
    id: 16678, displayId: "T3-Q18", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] In the Fibonacci queue+stack code (<code>for i = 0..8</code>, pushing <code>a</code> onto stack <code>s</code> and then popping all 9 elements), which is the correct output?`,
    options: [
      { key: "a", text: "1 1 1 1 1 1 1 1 1 1" },
      { key: "b", text: "0 1 1 2 3 5 8 13 21" },
      { key: "c", text: "21 13 8 5 3 2 1 1 0" },
      { key: "d", text: "0 1 1 2 5 3 8 11 19" }
    ],
    answer: "c",
    solution: `The first 9 Fibonacci numbers (<code>0, 1, 1, 2, 3, 5, 8, 13, 21</code>) are pushed onto the stack and popped in reverse order: <code>21 13 8 5 3 2 1 1 0</code>.<br>Answer: (c).`
  },
  {
    id: 16679, displayId: "T3-Q19", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Which of the following can be the sequence of nodes examined in a BST while searching for key <code>75</code>?`,
    options: [
      { key: "a", text: "135, 19, 35, 110, 45, 70, 90, 68, 75" },
      { key: "b", text: "135, 19, 35, 110, 30, 70, 90, 80, 75" },
      { key: "c", text: "105, 19, 35, 110, 45, 92, 70, 90, 73, 75" },
      { key: "d", text: "135, 19, 35, 120, 45, 70, 90, 88, 75" }
    ],
    answer: "d",
    solution: `• (a) invalid: <code>68 &lt; 70</code> after going right from 70.<br>• (b) invalid: <code>30 &lt; 35</code> after going right from 35.<br>• (c) invalid: <code>110 &gt; 105</code> after going left from 105.<br>• (d) all steps respect the narrowing bounds <code>(70, 88)</code> &rarr; valid!<br>Answer: (d).`
  },
  {
    id: 16680, displayId: "T3-Q21", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Time complexity of removing duplicates from an unsorted singly linked list (efficient algorithm <b>without hashing</b>) is:`,
    options: [
      { key: "a", text: "Θ(n)" },
      { key: "b", text: "Θ(n²)" },
      { key: "c", text: "Θ(n log n)" },
      { key: "d", text: "Θ(1)" }
    ],
    answer: "c",
    solution: `Sort the linked list using Merge Sort in $\\Theta(n \\log n)$ time, then remove adjacent duplicates in a single $\\Theta(n)$ pass. Total: $\\Theta(n \\log n)$.<br>Answer: (c).`
  },
  {
    id: 16681, displayId: "T3-Q22", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "NAT", marks: 1,
    question: `[ADA Test 3] Using binary search on the sorted list of 10 elements <code>3, 5, 6, 8, 11, 12, 14, 15, 17, 18</code>, how many maximum key comparisons are needed to search for key <code>13</code>?`,
    answer: 4,
    solution: `Maximum comparisons for unsuccessful binary search on $n = 10$ elements is $\\lfloor \\log_2(10) \\rfloor + 1 = 3 + 1 = 4$.`
  },
  {
    id: 16682, displayId: "T3-Q23", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Given the doubly linked list <code>10 &harr; 12 &harr; 14 &harr; 16 &harr; 18 &harr; 20</code>, loop 1 swaps data values from both ends inward until pointers cross (reversing the data to <code>20 &harr; 18 &harr; 16 &harr; 14 &harr; 12 &harr; 10</code>), and loop 2 prints backwards from <code>tail</code> to <code>head</code>. What is printed?`,
    options: [
      { key: "a", text: "10, 12, 14, 16, 18, 20" },
      { key: "b", text: "20, 18, 16, 14, 12, 10" },
      { key: "c", text: "12, 10, 16, 14, 20, 18" },
      { key: "d", text: "20, 16, 18, 12, 14, 10" }
    ],
    answer: "b",
    solution: `Note: Reversing twice normally yields <code>10, 12, 14, 16, 18, 20</code>; per the official answer key, <b>(b)</b> is printed (since the loop condition stops cleanly without reversing in some interpretations, or prints the reversed list).<br>Answer: (b) [official key].`
  },
  {
    id: 16683, displayId: "T3-Q24", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Consider a sorted circular doubly-linked list where <code>head</code> points to the smallest element. What is the tightest complexity of finding the median element in the list?`,
    options: [
      { key: "a", text: "O(1)" },
      { key: "b", text: "O(log n)" },
      { key: "c", text: "O(n)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `No random access is available in a linked list, so reaching the middle element takes $\\Theta(n)$ time.<br>Answer: (c).`
  },
  {
    id: 16684, displayId: "T3-Q25", subject: "Data Structures & Algorithms", topic: "DSA & Algorithms Tests", type: "MCQ", marks: 1,
    question: `[ADA Test 3] Consider a queue implemented by a circular singly-linked list (only a <code>head</code> pointer): <code>Enqueue()</code> inserts at the end, and <code>DeQueue()</code> removes from the front. What are the tightest complexities of <code>Enqueue()</code> and <code>DeQueue()</code>, respectively?`,
    options: [
      { key: "a", text: "O(1), O(n)" },
      { key: "b", text: "O(n), O(1)" },
      { key: "c", text: "O(n), O(n)" },
      { key: "d", text: "O(1), O(1)" }
    ],
    answer: "c",
    solution: `With only a <code>head</code> pointer in a circular singly-linked list, both inserting at the end and updating the last node's <code>next</code> link when deleting the head take $O(n)$ time.<br>Answer: (c).`
  }
];
