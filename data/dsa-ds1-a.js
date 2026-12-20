window.DSA_DS1_A = [
  {
    id: 16301, displayId: "Q1", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `Consider the following sequence of operations on an empty stack:<pre class="code-block"><code>push(64);
push(52);
push(70);
a = pop();
push(55);
push(62);
push(28);
b = pop();
c = pop();
push(30);</code></pre>What is the value of <code>(a + b + c)</code>?`,
    answer: 160,
    solution: `Trace the stack operations (LIFO):<br>• After pushing 64, 52, 70: <code>a = pop() = 70</code>.<br>• After pushing 55, 62, 28: <code>b = pop() = 28</code>, <code>c = pop() = 62</code>.<br>• Sum: <code>a + b + c = 70 + 28 + 62 = 160</code>.`
  },
  {
    id: 16302, displayId: "Q2", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Stack A has the entries <code>a, b, c</code> (with <code>a</code> on top). Stack B is empty. An item popped out of stack A can be either printed immediately or pushed to stack B. An item popped out of stack B can only be printed. In this arrangement, which of the following permutations of <code>a, b, c</code> is <b>not</b> possible?`,
    options: [
      { key: "a", text: "b, a, c" },
      { key: "b", text: "b, c, a" },
      { key: "c", text: "c, a, b" },
      { key: "d", text: "a, b, c" }
    ],
    answer: "c",
    solution: `To print <code>c</code> first, both <code>a</code> and <code>b</code> must be pushed onto stack B (with <code>b</code> on top of <code>a</code>). Then stack B can only pop <code>b</code> before <code>a</code>, giving <code>c, b, a</code>—never <code>c, a, b</code>.<br>Answer: (c).`
  },
  {
    id: 16303, displayId: "Q3", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider a queue Q and an empty stack S. Initially Q has A, B, C, and D items — 'A' being the front item. If you perform the following operations sequentially, what will be the final configuration of queue Q?<br>1. Remove first three items from queue Q and push them in stack S.<br>2. Pop each item from stack S and insert it into queue Q.`,
    options: [
      { key: "a", text: "DABC (D being the front item)" },
      { key: "b", text: "ABCD (A being the front item)" },
      { key: "c", text: "DCAB (D being the front item)" },
      { key: "d", text: "DCBA (D being the front item)" }
    ],
    answer: "d",
    solution: `After dequeuing A, B, C and pushing onto S: Q = [D], S = [A, B, C] (C on top).<br>Popping S and enqueuing into Q appends C, B, A in that order &rarr; Q = [D, C, B, A] with D at the front.<br>Answer: (d).`
  },
  {
    id: 16304, displayId: "Q4", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider a sequence of push and pop operations used to push the integers 0 through 9 on the stack in order. Pop operations can be interleaved with push operations at any time (when the stack is non-empty), and each popped item is printed. Which of the following could <b>NOT</b> be the output?`,
    options: [
      { key: "a", text: "0 1 2 3 4 5 6 7 8 9" },
      { key: "b", text: "4 3 2 1 0 5 6 7 8 9" },
      { key: "c", text: "5 6 7 8 9 0 1 2 3 4" },
      { key: "d", text: "4 3 2 1 0 9 8 7 6 5" }
    ],
    answer: "c",
    solution: `To output <code>5</code> first, items 0, 1, 2, 3, 4 must already be on the stack (4 on top). Thus, after 5..9 are popped, 0..4 can only be popped in reverse order <code>4 3 2 1 0</code>, not <code>0 1 2 3 4</code>.<br>Answer: (c).`
  },
  {
    id: 16305, displayId: "Q5", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Convert the following infix expression to prefix form:<br><code>((C * 2) + 1) / (A + B)</code>`,
    options: [
      { key: "a", text: "A B + 1 2 C * + /" },
      { key: "b", text: "/ + * C 2 1 + A B" },
      { key: "c", text: "/ * + 1 2 C A B +" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `• <code>C * 2</code> &rarr; <code>* C 2</code><br>• <code>(C * 2) + 1</code> &rarr; <code>+ * C 2 1</code><br>• <code>A + B</code> &rarr; <code>+ A B</code><br>• Dividing gives <code>/ + * C 2 1 + A B</code>.<br>Answer: (b).`
  },
  {
    id: 16306, displayId: "Q6", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Convert the following infix expression to prefix form:<br><code>Z - ((((X + 1) * 2) - 5) / Y)</code>`,
    options: [
      { key: "a", text: "/ - * + X 1 2 5 Y" },
      { key: "b", text: "Y 5 2 1 X + * - /" },
      { key: "c", text: "/ * - + X 1 2 5 Y" },
      { key: "d", text: "None of the above" }
    ],
    answer: "d",
    solution: `The correct prefix form is <code>- Z / - * + X 1 2 5 Y</code>, which is not among options (a)–(c).<br>Answer: (d).`
  },
  {
    id: 16307, displayId: "Q7", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `If the expression <code>((2 + 3) * 4 + 5 * (6 + 7) * 8) + 9</code> is evaluated with <code>*</code> having precedence over <code>+</code>, then the value obtained is same as the value of which of the following prefix expressions?`,
    options: [
      { key: "a", text: "+ + * + 2 3 4 * * 5 + 6 7 8 9" },
      { key: "b", text: "+ * + + 2 3 4 * * 5 + 6 7 8 9" },
      { key: "c", text: "* + + + 2 3 4 * * 5 + 6 7 8 9" },
      { key: "d", text: "+ * + + 2 3 4 + + 5 * 6 7 8 9" }
    ],
    answer: "a",
    solution: `• <code>(2 + 3) * 4</code> &rarr; <code>* + 2 3 4</code><br>• <code>5 * (6 + 7) * 8</code> &rarr; <code>* * 5 + 6 7 8</code><br>• Sum of those two: <code>+ * + 2 3 4 * * 5 + 6 7 8</code><br>• Add 9: <code>+ + * + 2 3 4 * * 5 + 6 7 8 9</code>.<br>Answer: (a).`
  },
  {
    id: 16308, displayId: "Q8", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `The prefix expression <code>* - + 4 3 5 / + 2 4 3</code> evaluates to _____.`,
    answer: 4,
    solution: `Evaluate from right to left:<br>• <code>+ 2 4 = 6</code>, then <code>/ 6 3 = 2</code>.<br>• <code>+ 4 3 = 7</code>, then <code>- 7 5 = 2</code>.<br>• <code>* 2 2 = 4</code>.`
  },
  {
    id: 16309, displayId: "Q9", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `The postfix expression <code>1 4 18 6 / 3 + + 5 / +</code> evaluates to _____.`,
    answer: 3,
    solution: `Evaluate using a stack:<br>• <code>18 6 /</code> = 3 &rarr; stack: <code>[1, 4, 3]</code><br>• <code>3 +</code> &rarr; <code>3 + 3 = 6</code> &rarr; stack: <code>[1, 4, 6]</code><br>• <code>+</code> &rarr; <code>4 + 6 = 10</code> &rarr; stack: <code>[1, 10]</code><br>• <code>5 /</code> &rarr; <code>10 / 5 = 2</code> &rarr; stack: <code>[1, 2]</code><br>• <code>+</code> &rarr; <code>1 + 2 = 3</code>.`
  },
  {
    id: 16310, displayId: "Q10", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `The postfix expression for the infix expression <code>A + [(B * (C + D)) / F + D * E]</code> is (assume C-language operator precedence):`,
    options: [
      { key: "a", text: "AB+CD+*F/D+E*" },
      { key: "b", text: "ABCD+*F/DE*++" },
      { key: "c", text: "A*B+CD/F*DE++" },
      { key: "d", text: "A+*BCD/F*DE++" }
    ],
    answer: "b",
    solution: `• <code>B * (C + D)</code> &rarr; <code>BCD+*</code><br>• <code>/ F</code> &rarr; <code>BCD+*F/</code><br>• <code>D * E</code> &rarr; <code>DE*</code><br>• <code>+</code> inside brackets &rarr; <code>BCD+*F/DE*+</code><br>• <code>A + [...]</code> &rarr; <code>ABCD+*F/DE*++</code>.<br>Answer: (b).`
  },
  {
    id: 16311, displayId: "Q11", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider that a Stack is implemented using a 0-indexed array with O(1) time for all operations. Which index would be used for a <code>top</code> operation if there are <code>N</code> items in the stack already?`,
    options: [
      { key: "a", text: "0" },
      { key: "b", text: "1" },
      { key: "c", text: "N - 1" },
      { key: "d", text: "N" }
    ],
    answer: "c",
    solution: `With 0-based indexing, <code>N</code> items occupy indices <code>0, 1, ..., N - 1</code>. So the top element is at index <code>N - 1</code>.<br>Answer: (c).`
  },
  {
    id: 16312, displayId: "Q12", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `Given an input sequence <code>1, 2, 3</code> and a single stack, a permutation is constructed by pushing the next input number or popping the stack. For example, <code>2, 3, 1</code> is valid. How many permutations of <code>1, 2, 3</code> <b>cannot</b> be constructed using just a single stack?`,
    answer: 1,
    solution: `Total permutations of 3 elements = $3! = 6$. The number of stack-sortable/generable permutations is the 3rd Catalan number $C_3 = \\frac{1}{4}\\binom{6}{3} = 5$.<br>Therefore, $6 - 5 = 1$ permutation (<code>3, 1, 2</code>) cannot be generated.`
  },
  {
    id: 16313, displayId: "Q13", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Which of the following is the correct postfix expression for the given infix expression?<br><code>((A + B) * C - (D - E)) ^ (F + G)</code>`,
    options: [
      { key: "a", text: "ABC * +DE - FG + -^" },
      { key: "b", text: "ABC * +DE - -FG + ^" },
      { key: "c", text: "AB + C * DE - - FG + ^" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `• <code>(A + B) * C</code> &rarr; <code>AB + C *</code><br>• <code>(D - E)</code> &rarr; <code>DE -</code><br>• Subtract &rarr; <code>AB + C * DE - -</code><br>• <code>(F + G)</code> &rarr; <code>FG +</code><br>• Exponentiate &rarr; <code>AB + C * DE - - FG + ^</code>.<br>Answer: (c).`
  },
  {
    id: 16314, displayId: "Q14", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Which of the following is the correct prefix expression for the postfix expression given below?<br><code>AB + CD * -</code>`,
    options: [
      { key: "a", text: "+AB - *CD" },
      { key: "b", text: "- + AB * CD" },
      { key: "c", text: "- * +ABCD" },
      { key: "d", text: "+* -ABCD" }
    ],
    answer: "b",
    solution: `Infix equivalent is <code>(A + B) - (C * D)</code>. Converting to prefix yields <code>- + AB * CD</code>.<br>Answer: (b).`
  },
  {
    id: 16315, displayId: "Q15", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `What is the result of evaluation of the following Postfix Expression?<br><code>120 25 40 + 25 15 - + *</code>`,
    answer: 9000,
    solution: `• <code>25 40 + = 65</code><br>• <code>25 15 - = 10</code><br>• <code>65 10 + = 75</code><br>• <code>120 75 * = 9000</code>.`
  },
  {
    id: 16317, displayId: "Q17", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Which of the following is the correct infix notation for the given prefix expression?<br><code>/ + a * b c - c * d b</code>`,
    options: [
      { key: "a", text: "a - (b * c) / (c + d) * b" },
      { key: "b", text: "(a + (b * c)) / (c - (d * b))" },
      { key: "c", text: "((a * b) + c) / ((c * d) - b)" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: `• <code>+ a * b c</code> &rarr; <code>(a + (b * c))</code><br>• <code>- c * d b</code> &rarr; <code>(c - (d * b))</code><br>• <code>/</code> combines them into <code>(a + (b * c)) / (c - (d * b))</code>.<br>Answer: (b).`
  },
  {
    id: 16318, displayId: "Q18", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 2,
    question: `Consider the infix-to-postfix algorithm using a single stack. Suppose at a certain point, the operator stack (top to bottom) contains <code>-, *, +</code>, the postfix output so far is <code>"1 2 3"</code>, and the remaining infix input is <code>"4 / 5"</code>. What is the infix expression?`,
    options: [
      { key: "a", text: "1 + 2 * 3 - 4 / 5" },
      { key: "b", text: "(1 + 2) * 3 - 4 / 5" },
      { key: "c", text: "1 + 2 * (3 - 4) / 5" },
      { key: "d", text: "None of the above; this state is not possible" }
    ],
    answer: "d",
    solution: `When <code>-</code> (lower precedence) is read while <code>*</code> and <code>+</code> are on the stack, the algorithm must pop <code>*</code> and <code>+</code> before pushing <code>-</code>. Thus <code>-</code> cannot sit directly on top of <code>*</code> and <code>+</code> without parentheses.<br>Answer: (d).`
  },
  {
    id: 16319, displayId: "Q19", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the postfix expression <code>9 6 4 - + 9 4 2 - * +</code>. We evaluate it using the usual stack algorithm. What is the maximum number of symbols that will appear on the stack at one time during the calculation?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "5" }
    ],
    answer: "c",
    solution: `Stack sizes step by step: 9(1), 6(2), 4(3), -(2), +(1), 9(2), 4(3), 2(4), *(3 -> wait: after - it's 3, * it's 2, + it's 1). Maximum size is <b>4</b>.<br>Answer: (c).`
  },
  {
    id: 16320, displayId: "Q20", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `Consider the following function:<pre class="code-block"><code>int f(int x) {
    if (x == -2)
        return x;
    return x + f(x - 1) + x;
}</code></pre>What is returned by <code>f(4)</code>?`,
    answer: 16,
    solution: `<code>f(4) = 2(4 + 3 + 2 + 1 + 0 + (-1)) + f(-2) = 2(9) + (-2) = 18 - 2 = 16</code>.`
  },
  {
    id: 16321, displayId: "Q21", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 2,
    question: `What is the output of the following code?<pre class="code-block"><code>int b(int i, int data[], int n) {
    if (i &gt;= n - 1)
        return -2;
    else if (data[i] % 2 == 0)
        return 2 + b(i + 2, data, n);
    else
        return 1 + b(i + 1, data, n);
}
void main() {
    int a[] = {4, 2, 3, 6, 8, 3, 4, 0, 6};
    printf("%d", b(0, a, 9));
}</code></pre>`,
    answer: 6,
    solution: `Trace <code>b(0, a, 9)</code> (<code>n - 1 = 8</code>):<br>• <code>i=0, a[0]=4</code> (even): <code>2 + b(2)</code><br>• <code>i=2, a[2]=3</code> (odd): <code>1 + b(3)</code><br>• <code>i=3, a[3]=6</code> (even): <code>2 + b(5)</code><br>• <code>i=5, a[5]=3</code> (odd): <code>1 + b(6)</code><br>• <code>i=6, a[6]=4</code> (even): <code>2 + b(8)</code><br>• <code>i=8 &ge; 8</code>: returns <code>-2</code>.<br>Total: <code>2 + 1 + 2 + 1 + 2 - 2 = 6</code>.`
  },
  {
    id: 16322, displayId: "Q22", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>void m(int x) {
    printf("%d", x % 10);
    if ((x / 10) != 0) {
        m(x / 10);
    }
    printf("%d", x % 10);
}</code></pre>Which of the following is printed as a result of the call <code>m(1234)</code>?`,
    options: [
      { key: "a", text: "1441" },
      { key: "b", text: "4321001234" },
      { key: "c", text: "0123443210" },
      { key: "d", text: "43211234" }
    ],
    answer: "d",
    solution: `Descending calls print <code>4, 3, 2, 1</code>. When <code>x = 1</code>, <code>x / 10 == 0</code> so recursion stops. Unwinding prints <code>1, 2, 3, 4</code>. Output: <code>43211234</code>.<br>Answer: (d).`
  },
  {
    id: 16323, displayId: "Q23", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the following incomplete code:<pre class="code-block"><code>int Mystery(int k) {
    if (k &lt;= 0) return 0;
    else return (&lt;missing code&gt;);
}</code></pre>Which of the following could be used for <code>&lt;missing code&gt;</code> so that the value of <code>Mystery(5)</code> is <code>15</code>?`,
    options: [
      { key: "a", text: "Mystery(k-1)" },
      { key: "b", text: "k * Mystery(k-1)" },
      { key: "c", text: "k + Mystery(k-1)" },
      { key: "d", text: "Mystery(k-1) * Mystery(k-1)" }
    ],
    answer: "c",
    solution: `<code>k + Mystery(k-1)</code> computes the sum $5 + 4 + 3 + 2 + 1 + 0 = 15$.<br>Answer: (c).`
  },
  {
    id: 16324, displayId: "Q24", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 2,
    question: `Consider the recursive algorithm <code>Fib</code> (for $n \\ge 0$):<pre class="code-block"><code>int Fib(int n) {
    if (n == 0 || n == 1) return n;
    else return Fib(n - 1) + Fib(n - 2);
}</code></pre>If we run <code>Fib(60)</code>, how many calls are there to <code>Fib(54)</code>?`,
    options: [
      { key: "a", text: "5" },
      { key: "b", text: "6" },
      { key: "c", text: "8" },
      { key: "d", text: "13" }
    ],
    answer: "d",
    solution: `Let $c(k)$ be the number of calls to <code>Fib(n - k)</code>. We have $c(0)=1, c(1)=1, c(k)=c(k-1)+c(k-2)$.<br>$c(2)=2, c(3)=3, c(4)=5, c(5)=8, c(6)=13$. For $60 - 54 = 6$, there are <b>13</b> calls.<br>Answer: (d).`
  },
  {
    id: 16325, displayId: "Q25", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the following recursive method:<pre class="code-block"><code>int f(int x, int y) {
    if (x == y) return x;
    return f(x + 1, y - 1);
}</code></pre>What is returned by the call <code>f(1, 5)</code>?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "No value is returned because an infinite recursion occurs." }
    ],
    answer: "b",
    solution: `<code>f(1, 5) &rarr; f(2, 4) &rarr; f(3, 3)</code> returns <code>3</code>.<br>Answer: (b).`
  },
  {
    id: 16326, displayId: "Q26", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MSQ", marks: 1,
    question: `[MSQ] Using the same function:<pre class="code-block"><code>int f(int x, int y) {
    if (x == y) return x;
    return f(x + 1, y - 1);
}</code></pre>Which of the following calls leads to infinite recursion?`,
    options: [
      { key: "a", text: "f(2, 5)" },
      { key: "b", text: "f(2, 8)" },
      { key: "c", text: "f(-325, 325)" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a"],
    solution: `The function terminates only when $x \\le y$ and $y - x$ is even. For <code>f(2, 5)</code>, $5 - 2 = 3$ is odd, so $x$ and $y$ cross without ever being equal (infinite recursion).<br>Answer: (a).`
  },
  {
    id: 16328, displayId: "Q28", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `What value will be returned by the following function if called as <code>p(6, 4)</code>?<pre class="code-block"><code>int p(int m, int n) {
    if (n == 0 || n == m) return 1;
    else return p(m - 1, n) + p(m - 1, n - 1);
}</code></pre>`,
    answer: 15,
    solution: `This is Pascal's identity for the binomial coefficient $\\binom{m}{n}$. So <code>p(6, 4)</code> = $\\binom{6}{4} = \\frac{6 \\times 5}{2} = 15$.`
  },
  {
    id: 16329, displayId: "Q29", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 2,
    question: `What value will be returned by the following function if called as <code>f(10)</code>?<pre class="code-block"><code>int f(int x) {
    if (x &lt; 2) return x;
    else return f(x - 3) + f(x - 2) + f(x - 1);
}</code></pre>`,
    answer: 68,
    solution: `Compute bottom-up (with <code>f(-1) = -1, f(0) = 0, f(1) = 1</code>):<br>• <code>f(2) = f(-1)+f(0)+f(1) = -1+0+1 = 0</code><br>• <code>f(3) = 0+1+0 = 1</code><br>• <code>f(4) = 1+0+1 = 2</code><br>• <code>f(5) = 0+1+2 = 3</code><br>• <code>f(6) = 1+2+3 = 6</code><br>• <code>f(7) = 2+3+6 = 11</code><br>• <code>f(8) = 3+6+11 = 20</code><br>• <code>f(9) = 6+11+20 = 37</code><br>• <code>f(10) = 11+20+37 = 68</code>.`
  },
  {
    id: 16330, displayId: "Q30", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `What value will be returned by the following function if called as <code>value(1, 7, 7)</code>?<pre class="code-block"><code>int value(int a, int b, int n) {
    int c = (a + b) / 2;
    if (c * c &lt;= n)
        return c;
    else
        return value(a, c - 1, n);
}</code></pre>`,
    answer: 2,
    solution: `• <code>value(1, 7, 7)</code>: <code>c = 4</code>, $4^2 = 16 > 7$ &rarr; calls <code>value(1, 3, 7)</code>.<br>• <code>value(1, 3, 7)</code>: <code>c = 2</code>, $2^2 = 4 \\le 7$ &rarr; returns <code>2</code>.`
  },
  {
    id: 16331, displayId: "Q31", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `The following routine violates which rule(s) of recursion?<pre class="code-block"><code>int Recurse(int N) {
    if (N == 0) return 0;
    else
        return N + Recurse(N / 2) + Recurse(N / 2 + 1);
}</code></pre>i. No base case<br>ii. Fails to make terminate<br>iii. Base case never reach`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii only" },
      { key: "c", text: "iii only" },
      { key: "d", text: "ii and iii only" }
    ],
    answer: "b",
    solution: `There is a base case (<code>N == 0</code>), and the first call <code>Recurse(N / 2)</code> reaches it, but for <code>N = 1</code>, <code>Recurse(1 / 2 + 1) = Recurse(1)</code> loops forever — so it fails to terminate.<br>Answer: (b).`
  },
  {
    id: 16332, displayId: "Q32", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "NAT", marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>void f(int n) {
    int i = 0;
    if (n &gt; 1)
        f(n - 1);
    for (i = 0; i &lt; n; i++)
        printf("*");
}</code></pre>If we call <code>f(4)</code>, how many times will the character <code>'*'</code> be printed?`,
    answer: 10,
    solution: `The calls print <code>1 + 2 + 3 + 4 = 10</code> asterisks.`
  },
  {
    id: 16333, displayId: "Q33", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Suppose that <code>s</code> and <code>t</code> are both stacks of integers, <code>s</code> initially contains <code>n</code> integers (where <code>n</code> is large), and <code>t</code> is initially empty. Which is true after execution of the following segment?<pre class="code-block"><code>int len = length(s) - 2;
int x;
for (int i = 0; i &lt; len; i++) {
    x = s.top();
    s.pop();
    t.push(x);
}
len = length(s) - 2;
for (int j = 0; j &lt; len; j++) {
    x = t.top();
    t.pop();
    s.push(x);
}</code></pre>`,
    options: [
      { key: "a", text: "s is unchanged, and x equals the third item from the bottom of s." },
      { key: "b", text: "s is unchanged, and x equals s.top()." },
      { key: "c", text: "s contains two elements, and x equals s.top()." },
      { key: "d", text: "s contains two elements, and x equals t.top()." }
    ],
    answer: "d",
    solution: `After the first loop, <code>s</code> has only 2 elements left and <code>x</code> is the last element pushed onto <code>t</code> (i.e., <code>t.top()</code>). Then <code>len = length(s) - 2 = 2 - 2 = 0</code>, so the second loop does not execute.<br>Answer: (d).`
  },
  {
    id: 16334, displayId: "Q34", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Suppose that <code>s</code> and <code>t</code> are both stacks of <code>Object</code>, <code>x</code> is a variable of type <code>Object</code>, <code>s</code> initially contains <code>n</code> elements (large), and <code>t</code> is empty. Which is true after execution of the following code segment?<pre class="code-block"><code>int len = length(s) - 2;
for (int j = 1; j &lt;= len; j++) {
    x = s.pop();
    t.push(x);
}
len = length(s) - 2;
for (int j = 1; j &lt;= len; j++) {
    x = t.pop();
    s.push(x);
}</code></pre>`,
    options: [
      { key: "a", text: "s is unchanged, and x equals the third item from the bottom of s." },
      { key: "b", text: "s is unchanged, and x equals s.Top()." },
      { key: "c", text: "s contains two elements, and x equals s.Top()." },
      { key: "d", text: "s contains two elements, and x equals t.Top()." }
    ],
    answer: "d",
    solution: `After the first loop, <code>s</code> has 2 elements and <code>x</code> equals <code>t.Top()</code>. The second loop sets <code>len = 2 - 2 = 0</code>, so it runs 0 times.<br>Answer: (d).`
  },
  {
    id: 16335, displayId: "Q35", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the infix expression: <code>4 + 3 * (6 * 3 - 12)</code>. Suppose we use the usual stack algorithm to convert it from infix to postfix notation. What is the maximum number of symbols that will appear on the stack at one time during the conversion?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "d",
    solution: `Trace operator stack:<br>• <code>+</code> &rarr; <code>[+]</code><br>• <code>*</code> &rarr; <code>[+, *]</code><br>• <code>(</code> &rarr; <code>[+, *, (]</code><br>• <code>*</code> &rarr; <code>[+, *, (, *]</code> (size = 4)<br>• <code>-</code> pops <code>*</code>, pushes <code>-</code> &rarr; size 4<br>• <code>)</code> pops <code>-</code> and <code>(</code>.<br>Maximum stack size is <b>4</b>.<br>Answer: (d).`
  },
  {
    id: 16336, displayId: "Q36", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `A binary expression tree stores operators at internal nodes and operands at leaves. In the tree shown, the root is <code>+</code>; its left child is <code>-</code> and right child is <code>6</code>. Under <code>-</code>, the left child is <code>/</code> (with children <code>2</code>, <code>3</code>) and the right child is <code>*</code> (with children <code>4</code>, <code>5</code>).<br>What is the prefix form (preorder traversal) of this expression?`,
    options: [
      { key: "a", text: "+-/23*456" },
      { key: "b", text: "+*-/23456" },
      { key: "c", text: "+-*2/3456" },
      { key: "d", text: "23/45*-6+" }
    ],
    answer: "a",
    solution: `Preorder (Root, Left, Right):<br><code>+</code> &rarr; <code>-</code> &rarr; <code>/</code> <code>2</code> <code>3</code> &rarr; <code>*</code> <code>4</code> <code>5</code> &rarr; <code>6</code> = <code>+-/23*456</code>.<br>Answer: (a).`
  },
  {
    id: 16337, displayId: "Q37", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Consider the following pseudocode (assuming <code>IntQueue</code> and <code>IntStack</code> are an integer queue and stack):<pre class="code-block"><code>void fun(int n) {
    IntQueue q = new IntQueue();
    IntStack s = new IntStack();
    q.enqueue(0);
    q.enqueue(1);
    for (int i = 0; i &lt; n; i++) {
        int a = q.dequeue();
        int b = q.dequeue();
        q.enqueue(b);
        q.enqueue(a + b);
        s.push(a);
    }
    for (int i = 0; i &lt; s.length(); i++) {
        int a = s.pop();
        print(a);
    }
}</code></pre>What does the function do?`,
    options: [
      { key: "a", text: "Prints numbers from 0 to n-1" },
      { key: "b", text: "Prints numbers from n-1 to 0" },
      { key: "c", text: "Prints first n Fibonacci numbers" },
      { key: "d", text: "Prints first n Fibonacci numbers in reverse order." }
    ],
    answer: "d",
    solution: `The first loop pushes the first <code>n</code> Fibonacci numbers (<code>0, 1, 1, 2, ...</code>) onto the stack <code>s</code>. The second loop pops and prints them in LIFO (reverse) order.<br>Answer: (d).`
  },
  {
    id: 16338, displayId: "Q38", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `In order to reverse the elements in a stack of size <code>n</code>, we first pop all elements from the stack and enqueue them into a queue, then dequeue them one by one from the queue and push them back onto the stack. What is the time complexity of the above operation?`,
    options: [
      { key: "a", text: "θ(n)" },
      { key: "b", text: "θ(n²)" },
      { key: "c", text: "θ(n³)" },
      { key: "d", text: "θ(log n)" }
    ],
    answer: "a",
    solution: `Each of the <code>n</code> elements is popped, enqueued, dequeued, and pushed once, all in O(1) time each. Total time = $\\Theta(n)$.<br>Answer: (a).`
  },
  {
    id: 16339, displayId: "Q39", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 2,
    question: `Suppose a queue <code>q</code> contains <code>10, 30, 20, 60, 50, 40</code> in that order (10 at front). There are three operations using only one stack <code>s</code>:<br>I. Dequeue <code>x</code> from <code>q</code> then print <code>x</code><br>II. Dequeue <code>x</code> from <code>q</code> then <code>s.push(x)</code><br>III. Pop <code>x</code> from <code>s</code> then print <code>x</code><br>Which of the following is <b>not</b> a possible output?`,
    options: [
      { key: "a", text: "10, 30, 20, 60, 50, 40" },
      { key: "b", text: "20, 30, 10, 40, 50, 60" },
      { key: "c", text: "30, 10, 60, 20, 40, 50" },
      { key: "d", text: "10, 50, 40, 30, 20, 60" }
    ],
    answer: "d",
    solution: `To output <code>10, 50, 40</code>, we must push <code>30, 20, 60, 50</code> onto the stack (or print 50 immediately while <code>30, 20, 60</code> are in stack with <code>60</code> on top). In either case, <code>60</code> blocks <code>30, 20</code> on the stack, so <code>30, 20</code> cannot be printed before <code>60</code>.<br>Answer: (d).`
  },
  {
    id: 16340, displayId: "Q40", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `A queue contains the elements <code>A, B, C, D, E</code> with <code>A</code> at the front. What is the minimum number of dequeue and enqueue operations needed to generate a queue containing <code>D, E, C, A, B</code> (with <code>D</code> at the front) with the help of an empty queue?`,
    options: [
      { key: "a", text: "2 dequeues and 2 enqueues" },
      { key: "b", text: "3 dequeues and 3 enqueues" },
      { key: "c", text: "5 dequeues and 5 enqueues" },
      { key: "d", text: "2 dequeues and 3 enqueues" }
    ],
    answer: "c",
    solution: `Per the official answer key, rearranging all 5 elements into the target queue order requires 5 dequeues and 5 enqueues.<br>Answer: (c).`
  },
  {
    id: 16341, displayId: "Q41", subject: "Data Structures & Algorithms", topic: "Stacks, Queues & Linked Lists", type: "MCQ", marks: 1,
    question: `Suppose a circular queue of capacity <code>(n - 1)</code> elements is implemented with an array of <code>n</code> elements, with index variables <code>REAR</code> and <code>FRONT</code> initialized to <code>0</code>. The conditions to detect queue full and queue empty are:`,
    options: [
      { key: "a", text: "Full: (REAR+1) % n == FRONT, empty: REAR == FRONT" },
      { key: "b", text: "Full: (REAR+1) % n == FRONT, empty: (FRONT+1) % n == REAR" },
      { key: "c", text: "Full: REAR == FRONT, empty: (REAR+1) % n == FRONT" },
      { key: "d", text: "Full: (FRONT+1) % n == REAR, empty: REAR == FRONT" }
    ],
    answer: "a",
    solution: `One slot is left empty to distinguish full from empty:<br>• Empty: <code>REAR == FRONT</code><br>• Full: <code>(REAR + 1) % n == FRONT</code>.<br>Answer: (a).`
  }
];
