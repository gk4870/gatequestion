window.OS_SYNC = [
  {
    id: 13120, displayId: "Q1", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 2,
    question: `Consider the following two processes A and B, where initially value of shared integer <code>x = 0</code>:<pre class="code-block"><code>Process A          Process B
main() {           main() {
  int i;             int i;
  i = x;             i = x;
  i = i + 2;         i = i - 1;
  x = i;             x = i;
}                  }</code></pre>Which of the following values can <code>x</code> <strong>NOT</strong> take after the two processes have completed?`,
    options: [
      { key: "a", text: "-1" },
      { key: "b", text: "0" },
      { key: "c", text: "1" },
      { key: "d", text: "2" }
    ],
    answer: ["b"],
    solution: `Since operations are not atomic, possible interleavings are:<br>&bull; A completes then B completes: $x = 0 + 2 - 1 = 1$.<br>&bull; Both read $x = 0$; A writes $2$, then B writes $-1$: final $x = -1$.<br>&bull; Both read $x = 0$; B writes $-1$, then A writes $2$: final $x = 2$.<br>The value $0$ can never be produced.<br>Answer: (b).`
  },
  {
    id: 13121, displayId: "Q3", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the following two-thread program, where initially value of integer <code>counter = 0</code>:<pre class="code-block"><code>Thread T           Thread U
main() {           main() {
  int cnt;           int cnt;
  cnt = counter;     cnt = counter;
  cnt = cnt + 1;     cnt = cnt + 1;
}                    print(cnt);
                   }</code></pre>What do the above threads print?`,
    options: [
      { key: "a", text: "It always prints 0" },
      { key: "b", text: "It always prints 1" },
      { key: "c", text: "It sometimes prints 0 and sometimes prints 1" },
      { key: "d", text: "It sometimes prints 1 and sometimes prints 2" }
    ],
    answer: "b",
    solution: `Neither thread writes back to the shared variable <code>counter</code>; each uses its own local variable <code>cnt</code>. Since <code>counter</code> remains $0$, Thread U always computes <code>cnt = 0 + 1 = 1</code> and prints $1$.<br>Answer: (b).`
  },
  {
    id: 13122, displayId: "Q4", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the following two processes A and B:<pre class="code-block"><code>Process A          Process B
main() {           main() {
  count += 3;        count -= 5;
}                  }</code></pre>Assuming that <code>count</code> was initially equal to 20, what value can it <strong>NOT</strong> take after the two processes have completed?`,
    options: [
      { key: "a", text: "15" },
      { key: "b", text: "18" },
      { key: "c", text: "20" },
      { key: "d", text: "23" }
    ],
    answer: "c",
    solution: `Possible final values of <code>count</code>:<br>&bull; Serial execution (A then B, or B then A): $20 + 3 - 5 = 18$.<br>&bull; Both read 20; B writes 15, then A overwrites with 23: $23$.<br>&bull; Both read 20; A writes 23, then B overwrites with 15: $15$.<br>So $20$ is impossible.<br>Answer: (c).`
  },
  {
    id: 13123, displayId: "Q5", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 1,
    question: `Assume that <code>s</code> is a mutex semaphore initialized to 1. Which of the following order of statements causes deadlock or violation of mutual exclusion?`,
    options: [
      { key: "a", text: "Signal(s); critical_section(); Wait(s);" },
      { key: "b", text: "Wait(s); critical_section(); Signal(s);" },
      { key: "c", text: "critical_section(); Signal(s);" },
      { key: "d", text: "Wait(s); critical_section(); Wait(s);" },
      { key: "e", text: "Wait(s); Wait(s); critical_section(); Signal(s); Signal(s);" }
    ],
    answer: ["a", "c", "d", "e"],
    solution: `&bull; (a) Violates mutual exclusion (no entry <code>Wait</code>) and can deadlock/block incorrectly on <code>Wait</code>.<br>&bull; (b) Correct mutex usage.<br>&bull; (c) Multiple processes can enter the critical section simultaneously (violates mutual exclusion).<br>&bull; (d) Deadlock: second <code>Wait(s)</code> blocks forever since <code>s = 0</code>.<br>&bull; (e) Deadlock: two consecutive <code>Wait(s)</code> calls block forever on the second one.<br>Answer: (a), (c), (d), (e).`
  },
  {
    id: 13124, displayId: "Q6", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "NAT", marks: 1,
    question: `In a certain application, the initial value of a counting semaphore <code>s</code> is 10. The following operations were completed on the semaphore in the given order: <code>8P, 5V, 5V, 8P, 5V, 10P, 12V</code>. The new value of counting semaphore <code>s</code> is __________.`,
    answer: "11",
    solution: `Each <code>P</code> decrements by 1 and each <code>V</code> increments by 1:<br>$10 - 8 + 5 + 5 - 8 + 5 - 10 + 12 = 11$.`
  },
  {
    id: 13125, displayId: "Q7", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "NAT", marks: 1,
    question: `Let <code>S</code> be a counting semaphore initialized to 5. Assume no blocked processes exist in the system. The following signal (V) and wait (P) operations are performed: <code>4P, 6V, 9P, 13V, 14P</code>. The number of blocked processes at the end is __________.`,
    answer: "3",
    solution: `$S = 5 - 4 + 6 - 9 + 13 - 14 = -3$.<br>A negative value of $-3$ means $3$ processes are blocked (waiting) on the semaphore.`
  },
  {
    id: 13126, displayId: "Q8", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "NAT", marks: 1,
    question: `In a certain application, the initial value of a counting semaphore <code>S</code> is 10. The following operations were completed on the semaphore in the given order: <code>5P, 20P, 2V, 18P, 5V, 10P, 1V</code>. The new value of the counting semaphore is __________. <em>(Enter 0 if treating as unsigned/clamped; see solution for signed value.)</em>`,
    answer: "0",
    solution: `Arithmetic sum: $10 - 5 - 20 + 2 - 18 + 5 - 10 + 1 = -35$.<br>&bull; If the semaphore is represented as an <strong>unsigned</strong> integer (cannot go below 0), its value is $0$.<br>&bull; If the semaphore is a <strong>signed</strong> integer, its value is $-35$ (35 processes blocked).<br><em>PDF quirk: The PDF header says "Answer: 0 or 35" (missing the minus sign typo), while its solution correctly writes 0 (unsigned) or -35 (signed).</em>`
  },
  {
    id: 13127, displayId: "Q9", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "NAT", marks: 1,
    question: `What is the value of a binary semaphore "S" after executing <code>10P</code> (Wait) operations and <code>14V</code> (Signal) operations if the initial value of "S" is 1?`,
    answer: "1",
    solution: `Since a binary semaphore can only hold values $0$ or $1$, after 10 waits and 14 signals (net $+4$ signals, capped at $1$), its final value is $1$.`
  },
  {
    id: 13128, displayId: "Q10", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the following two-thread program, where initially mutex semaphores <code>s1 = 1</code> and <code>s2 = 1</code>:<pre class="code-block"><code>Thread T           Thread U
main() {           main() {
  wait(s1);          wait(s1);
  wait(s2);          wait(s2);
  print(T);          print(U);
  signal(s1);        signal(s1);
  signal(s2);        signal(s2);
}                  }</code></pre>What do the above threads print?`,
    options: [
      { key: "a", text: "It prints T followed by U" },
      { key: "b", text: "It prints U followed by T" },
      { key: "c", text: "Either of the answers above" },
      { key: "d", text: "Either of the answers above or it does not print anything" }
    ],
    answer: "c",
    solution: `Both threads acquire <code>s1</code> and <code>s2</code> in the <strong>same order</strong>, so there is no deadlock. Whichever thread acquires <code>s1</code> first prints and releases both semaphores, then the other runs. Thus it prints either <code>TU</code> or <code>UT</code>.<br>Answer: (c).`
  },
  {
    id: 13129, displayId: "Q11", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `What is the value of <code>n</code> after 10 concurrent threads terminate, where initially counting semaphore <code>s = 2</code> and <code>n = 0</code>?<pre class="code-block"><code>Thread Tk:
  int x;
  wait(s);
  x = n;
  n = x + 1;
  signal(s);</code></pre>`,
    options: [
      { key: "a", text: "Between 1 and 10" },
      { key: "b", text: "Between 5 and 10" },
      { key: "c", text: "Always 5" },
      { key: "d", text: "Always 10" }
    ],
    answer: "b",
    solution: `Since <code>s = 2</code>, at most 2 threads can be inside the critical section simultaneously:<br>&bull; <strong>Maximum:</strong> serial execution of all 10 threads gives $n = 10$.<br>&bull; <strong>Minimum:</strong> pair the 10 threads into 5 pairs. Both threads in each pair read the same value of $n$ and both write $n + 1$, giving a net increment of 1 per pair &rarr; $n = 5$.<br>Hence $n$ is between $5$ and $10$.<br>Answer: (b).`
  },
  {
    id: 13130, displayId: "Q12", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the program below, with three binary semaphores $S_A = 0, S_B = 0, S_C = 1$:<pre class="code-block"><code>Process A          Process B          Process C
while(1) {         while(1) {         while(1) {
  wait(S_B);         wait(S_C);         wait(S_A);
  print(A);          print(B);          print(C);
  signal(S_C);       signal(S_A);       signal(S_B);
}                  }                  }</code></pre>What does the program print?`,
    options: [
      { key: "a", text: "ABCABCABC..." },
      { key: "b", text: "BACBACBAC..." },
      { key: "c", text: "BCABACBCA..." },
      { key: "d", text: "BCABCABCA..." }
    ],
    answer: "d",
    solution: `Only $S_C = 1$ initially, so Process B executes first: prints <code>B</code> and signals $S_A$.<br>Next, Process C executes: prints <code>C</code> and signals $S_B$.<br>Next, Process A executes: prints <code>A</code> and signals $S_C$.<br>The pattern repeats: <code>BCABCABCA...</code>.<br>Answer: (d).`
  },
  {
    id: 13131, displayId: "Q13", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q13&ndash;Q15):</strong> Consider the following concurrent processes using counting semaphores $U = 3$ and $V = 0$:<pre class="code-block"><code>[Process 1]        [Process 2]        [Process 3]
L1: wait(U)        L2: wait(V)        L3: wait(V)
    type("C")          type("A")          type("D")
    signal(V)          type("B")          goto L3
    goto L1            signal(V)
                       goto L2</code></pre>How many C's are printed when the set of these processes runs?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "6" }
    ],
    answer: "a",
    solution: `<code>U</code> is initialized to $3$ and neither Process 2 nor Process 3 ever calls <code>signal(U)</code>. Therefore, Process 1 can pass <code>wait(U)</code> only $3$ times, printing exactly $3$ C's.<br>Answer: (a).`
  },
  {
    id: 13132, displayId: "Q14", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q13&ndash;Q15):</strong> Same processes with $U = 3, V = 0$ (P1 waits U, types C, signals V; P2 waits V, types A, B, signals V; P3 waits V, types D).<br>What is the maximum number of times D gets printed?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "6" }
    ],
    answer: "a",
    solution: `Process 1 produces at most 3 signals on <code>V</code>. Process 2 consumes 1 from <code>V</code> and puts 1 back (net 0 change), while Process 3 consumes 1 from <code>V</code> without signaling it back. Therefore, <code>D</code> can be printed at most $3$ times.<br>Answer: (a).`
  },
  {
    id: 13133, displayId: "Q15", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q13&ndash;Q15):</strong> Same processes with $U = 3, V = 0$.<br>What is the minimum number of times that A might be printed?`,
    options: [
      { key: "a", text: "0" },
      { key: "b", text: "1" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "a",
    solution: `If Process 1 executes 3 times (setting $V = 3$), and then Process 3 executes 3 times consuming all 3 units of <code>V</code> before Process 2 ever runs, then Process 2 blocks forever and <code>A</code> is printed $0$ times.<br>Answer: (a).`
  },
  {
    id: 13134, displayId: "Q16", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `A process P tries to acquire a lock using the atomic <code>Test_and_Set</code> instruction:<pre class="code-block"><code>while (Test_and_Set(lock)) do no-op;</code></pre>If the lock is busy (some other process has acquired it) and all interrupts are disabled, then:`,
    options: [
      { key: "a", text: "Process P blocks, waiting for the lock to be available" },
      { key: "b", text: "Process P wastes processor and memory cycles" },
      { key: "c", text: "Process P will continue its execution" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `<code>while (Test_and_Set(lock))</code> implements a spinlock (busy waiting). While the lock is busy, process P repeatedly executes the loop, wasting CPU and memory cycles.<br>Answer: (b).`
  },
  {
    id: 13135, displayId: "Q17", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 1,
    question: `Consider the following three concurrent processes P1, P2 and P3, with <code>int count = 10;</code> and semaphore <code>lock = 1;</code>:<pre class="code-block"><code>P1                 P2                 P3
{                  {                  {
  // do something    // do something    // do something
  wait(lock);        wait(lock);        wait(lock);
  count++;           count--;           printf("%d", count);
  signal(lock);      signal(lock);      signal(lock);
}                  }                  }</code></pre>What are the possible outputs of this program when all three processes terminate?`,
    options: [
      { key: "a", text: "9" },
      { key: "b", text: "10" },
      { key: "c", text: "11" },
      { key: "d", text: "12" }
    ],
    answer: ["a", "b", "c"],
    solution: `Because <code>lock</code> ensures mutual exclusion:<br>&bull; If P3 runs first: prints $10$.<br>&bull; If P2 runs before P3 (and P1 after P3): prints $9$.<br>&bull; If P1 runs before P3 (and P2 after P3): prints $11$.<br>&bull; If both P1 and P2 run before P3: prints $10$.<br>Thus possible outputs are $9, 10, 11$.<br>Answer: (a), (b), (c).`
  },
  {
    id: 13136, displayId: "Q18", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following concurrent threads using binary semaphores $X = 1, Y = 0, Z = 0$:<pre class="code-block"><code>Thread 1       Thread 2       Thread 3       Thread 4
wait(X)        wait(Z)        wait(Y)        wait(Y)
print "4"      wait(Y)        print "2"      wait(X)
signal(Z)      print "3"      signal(X)      print "1"
signal(Y)      signal(Y)      signal(Z)      wait(Z)
                              signal(Y)      print "5"</code></pre>Which of the following is a possible output after all four threads terminate?`,
    options: [
      { key: "a", text: "42315" },
      { key: "b", text: "43215" },
      { key: "c", text: "43152" },
      { key: "d", text: "42153" }
    ],
    answer: "b",
    solution: `Only Thread 1 can start ($X=1$): prints <code>4</code>, sets $X=0, Y=1, Z=1$.<br>Testing (b) <code>43215</code>:<br>&bull; Thread 2 runs: <code>wait(Z)</code>, <code>wait(Y)</code>, prints <code>3</code>, <code>signal(Y)</code> &rarr; $(X=0, Y=1, Z=0)$.<br>&bull; Thread 3 runs: <code>wait(Y)</code>, prints <code>2</code>, signals $X, Z, Y$ &rarr; $(X=1, Y=1, Z=1)$.<br>&bull; Thread 4 runs: <code>wait(Y)</code>, <code>wait(X)</code>, prints <code>1</code>, <code>wait(Z)</code>, prints <code>5</code>.<br>All four threads terminate cleanly with output <code>43215</code>.<br><em>(Note: In the PDF's trace of (a), Thread 3 signals Z so Z becomes 1, meaning 42315 is actually also reachable under a valid interleaving; however, the official PDF key is (b).)</em><br>Answer: (b).`
  },
  {
    id: 13137, displayId: "Q19", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following three concurrent processes with semaphores $s_1 = 1, s_2 = 0$:<pre class="code-block"><code>P1                 P2                 P3
while(true) {      while(true) {      while(true) {
  wait(s1);          wait(s2);          wait(s2);
  A                  B                  C
  up(s2);            up(s2);            up(s1);
}                  }                  }</code></pre>Which execution orders of A, B, C are possible?`,
    options: [
      { key: "a", text: "$(AB^*C)^*$" },
      { key: "b", text: "$(AB^*C)^+$" },
      { key: "c", text: "$(AC)^+B^*$" },
      { key: "d", text: "$(ACB)^+$" }
    ],
    answer: "b",
    solution: `Initially only $s_1 = 1$, so <code>A</code> must execute first (setting $s_2 = 1$). Then <code>B</code> can execute zero or more times (keeping $s_2 = 1$). Eventually <code>C</code> executes, consuming $s_2$ and restoring $s_1 = 1$. Since the processes run indefinitely, the cycle repeats at least once: $(AB^*C)^+$.<br>Answer: (b).`
  },
  {
    id: 13138, displayId: "Q20", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q20&ndash;Q21):</strong> Given the following routines:<pre class="code-block"><code>process P1 { print(1); print(2); }
process P2 { print(3); print(4); }
process P3 { print(5); print(6); }</code></pre>How many different outputs could this program produce?`,
    answer: "90",
    solution: `There are 6 print statements in total, grouped into 3 pairs that must keep their relative order (1 before 2, 3 before 4, 5 before 6).<br>Number of valid interleavings $= \\frac{6!}{2!\\,2!\\,2!} = \\frac{720}{8} = 90$.`
  },
  {
    id: 13139, displayId: "Q21", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q20&ndash;Q21):</strong> Same three processes P1 (1,2), P2 (3,4), P3 (5,6).<br>How many semaphores need to be added so that the six lines of output are printed strictly in the order <code>1, 2, 3, 4, 5, 6</code>?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "b",
    solution: `Use 2 semaphores <code>r = 0</code> and <code>s = 0</code>:<br>&bull; P1 prints 1, 2 then calls <code>signal(r)</code>.<br>&bull; P2 calls <code>wait(r)</code>, prints 3, 4 then calls <code>signal(s)</code>.<br>&bull; P3 calls <code>wait(s)</code>, prints 5, 6.<br>Answer: (b) 2.`
  },
  {
    id: 13140, displayId: "Q22", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the following code to ensure mutual exclusion between two processes P0 (<code>pid = 0</code>) and P1 (<code>pid = 1</code>), where initially <code>int turn = 0;</code>:<pre class="code-block"><code>process Pi {
  while (turn == (1 - pid));
  CS
  turn = (1 - pid);
}</code></pre>The above solution ensures:<br>1. Mutual exclusion &nbsp; 2. Bounded wait &nbsp; 3. Progress`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "1 and 2 only" },
      { key: "c", text: "2 and 3 only" },
      { key: "d", text: "Only 1 and 3" }
    ],
    answer: "b",
    solution: `This is strict alternation:<br>&bull; <strong>Mutual exclusion:</strong> satisfied (only the process matching <code>turn</code> enters CS).<br>&bull; <strong>Bounded wait:</strong> satisfied (after leaving CS, a process sets <code>turn</code> to the other process).<br>&bull; <strong>Progress:</strong> violated (if <code>turn = 0</code> and P0 is not interested, P1 cannot enter CS even though CS is free).<br>Answer: (b) 1 and 2 only.`
  },
  {
    id: 13141, displayId: "Q23", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the following code for two processes P0 (<code>pid = 0</code>) and P1 (<code>pid = 1</code>), where initially <code>int turn = 0; int lock[2] = {0, 0};</code>:<pre class="code-block"><code>Process Pi {
  lock[pid] = 1;
  turn = 1 - pid;
  while (lock[1 - pid] &amp;&amp; turn == (1 - pid));
  CS
  lock[pid] = 0;
}</code></pre>The above solution ensures:<br>1. Mutual exclusion &nbsp; 2. Bounded wait &nbsp; 3. Progress`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "1 and 2 only" },
      { key: "c", text: "2 and 3 only" },
      { key: "d", text: "Only 1, 2 and 3" }
    ],
    answer: "d",
    solution: `This is Peterson's algorithm for two processes, which satisfies all three requirements: Mutual Exclusion, Bounded Waiting, and Progress.<br>Answer: (d).`
  },
  {
    id: 13142, displayId: "Q24", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 1,
    question: `Consider the following two-process solution to the critical section problem (<code>boolean flag[2] = {FALSE, FALSE};</code>):<pre class="code-block"><code>Process Pi:
do {
  while (flag[j]);
  flag[i] = TRUE;
  critical section
  flag[i] = FALSE;
  remainder section
} while (TRUE);</code></pre>Which of the following conditions is/are satisfied?`,
    options: [
      { key: "a", text: "Mutual exclusion" },
      { key: "b", text: "Bounded wait" },
      { key: "c", text: "Progress" },
      { key: "d", text: "None of these" }
    ],
    answer: ["c"],
    solution: `&bull; <strong>Mutual exclusion:</strong> violated (both processes can pass <code>while(flag[j])</code> before either sets its own flag to <code>TRUE</code>).<br>&bull; <strong>Bounded wait:</strong> violated.<br>&bull; <strong>Progress:</strong> satisfied (when only one process wants to enter CS, the other's flag is <code>FALSE</code> so it enters freely).<br>Answer: (c).`
  },
  {
    id: 13143, displayId: "Q25", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 1,
    question: `Consider the following two-process solution to the critical section problem (<code>boolean flag[2] = {FALSE, FALSE};</code>):<pre class="code-block"><code>Process Pi:
do {
  flag[i] = TRUE;
  while (flag[j]);
  critical section
  flag[i] = FALSE;
  remainder section
} while (TRUE);</code></pre>Which of the following conditions is/are satisfied?`,
    options: [
      { key: "a", text: "Mutual exclusion" },
      { key: "b", text: "Bounded wait" },
      { key: "c", text: "Progress" },
      { key: "d", text: "None of these" }
    ],
    answer: ["a", "b"],
    solution: `&bull; <strong>Mutual exclusion:</strong> satisfied (each sets its own flag before checking the other's).<br>&bull; <strong>Bounded wait:</strong> satisfied per the PDF (if P1 is waiting with <code>flag[1]=TRUE</code>, P0 cannot re-enter CS after setting <code>flag[0]=FALSE</code> and then <code>TRUE</code>).<br>&bull; <strong>Progress:</strong> violated (if both set <code>flag[i]=TRUE</code> before either enters the <code>while</code> loop, both wait forever).<br>Answer: (a), (b).`
  },
  {
    id: 13144, displayId: "Q26", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `The following algorithm is used to synchronize two processes (<code>flag[0] = flag[1] = false;</code>):<pre class="code-block"><code>Process Pi:
do {
  flag[i] = true;
  while (flag[j]);
  critical section
  flag[i] = false;
  remainder section
} while (1);</code></pre>Which one of the following statements describes the properties achieved?`,
    options: [
      { key: "a", text: "Mutual exclusion but not progress" },
      { key: "b", text: "Progress but not mutual exclusion" },
      { key: "c", text: "Neither mutual exclusion nor progress" },
      { key: "d", text: "Both mutual exclusion and progress" }
    ],
    answer: "a",
    solution: `Mutual exclusion is ensured, but progress is NOT satisfied because if both P0 and P1 set their flags to <code>true</code> before entering the <code>while</code> loop, both spin forever (deadlock).<br><em>(Note: The PDF casually writes "live lock" when describing both waiting in the while loop, which is technically a deadlock.)</em><br>Answer: (a).`
  },
  {
    id: 13145, displayId: "Q27", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `The wait(P) and signal(V) operations on a counting semaphore <code>C</code> are defined as:<br><code>P(C): C = C - 1; if (C &lt; 0) then wait;</code><br><code>V(C): C = C + 1; if (C &lt;= 0) then wakeup a process waiting on C;</code><br>Three binary semaphores <code>S1, S2, S3</code> are used to implement P(S) and V(S):<pre class="code-block"><code>wait(S):                signal(S):
  wait(S3);               wait(S1);
  wait(S1);               C = C + 1;
  C = C - 1;              if (C &lt;= 0) {
  if (C &lt; 0) {              signal(S2);
    signal(S1);           }
    wait(S2);             signal(S1);
  } else {
    signal(S1);
  }
  signal(S3);</code></pre>What should be the initial values of semaphores <code>S1, S2, S3</code>?`,
    options: [
      { key: "a", text: "S1 = S3 = 1 and S2 = 0" },
      { key: "b", text: "S1 = S3 = 1 and S2 = 1" },
      { key: "c", text: "S1 = S2 = 0 and S3 = 1" },
      { key: "d", text: "S1 = S3 = 0 and S2 = 1" }
    ],
    answer: "a",
    solution: `<code>S1</code> protects access to <code>C</code> (mutex &rarr; $1$), <code>S3</code> ensures at most one waiting process waits on <code>S2</code> at a time (mutex &rarr; $1$), and <code>S2</code> blocks processes when $C &lt; 0$ until signaled by <code>signal(S)</code> (&rarr; $0$).<br>Answer: (a).`
  },
  {
    id: 13146, displayId: "Q28", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following two-process critical section algorithm (initially <code>flag[0] = flag[1] = false;</code>):<pre class="code-block"><code>P0:                        P1:
while (true) {             while (true) {
  flag[0] = true;            flag[1] = true;
  while (flag[1]) {          while (flag[0]) {
    flag[0] = false;           flag[1] = false;
    while (flag[1]);           while (flag[0]);
    flag[0] = true;            flag[1] = true;
  }                          }
  critical section           critical section
  flag[0] = false;           flag[1] = false;
}                          }</code></pre>The above solution ensures:<br>1. Mutual exclusion &nbsp; 2. Bounded wait &nbsp; 3. Progress`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "3 only" },
      { key: "c", text: "1 and 3 only" },
      { key: "d", text: "1, 2 and 3 only" }
    ],
    answer: "a",
    solution: `&bull; <strong>Mutual exclusion:</strong> satisfied (cannot both be in CS simultaneously).<br>&bull; <strong>Bounded wait:</strong> violated (P0 can repeatedly enter CS while P1 keeps yielding inside the inner loop).<br>&bull; <strong>Progress:</strong> violated (both can livelock/starve if interleaved symmetrically).<br>Answer: (a) 1 only.`
  },
  {
    id: 13147, displayId: "Q29", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following 2-process critical section algorithm (initially <code>C1 = C2 = false; Turn = 1;</code>):<pre class="code-block"><code>P1:                        P2:
while (1) {                while (1) {
  C1 = true;                 C2 = true;
  if (~C2) then Turn = 2;    if (~C1) then Turn = 1;
  while (Turn == 1);         while (Turn == 2);
  critical section;          critical section;
  Turn = 1;                  Turn = 2;
  C1 = false;                C2 = false;
}                          }</code></pre>The above solution ensures:<br>1. Mutual exclusion &nbsp; 2. Bounded wait &nbsp; 3. Progress`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "1 and 2 only" },
      { key: "d", text: "2 and 3 only" }
    ],
    answer: "d",
    solution: `&bull; <strong>Mutual exclusion:</strong> violated! Interleaving: (1) P1 sets <code>C1=true</code>, (2) P1 checks <code>~C2</code> (true), preempted before setting <code>Turn=2</code>, (3) P2 sets <code>C2=true</code>, checks <code>~C1</code> (false), checks <code>while(Turn==2)</code> (false since Turn is 1) &rarr; P2 enters CS, (4) P1 resumes, sets <code>Turn=2</code>, checks <code>while(Turn==1)</code> (false) &rarr; P1 also enters CS!<br>&bull; <strong>Bounded wait</strong> and <strong>Progress:</strong> satisfied per the PDF.<br>Answer: (d) 2 and 3 only.`
  },
  {
    id: 13148, displayId: "Q30", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following solution for the two-process mutual exclusion problem (<code>flag[2] = {FALSE, FALSE}; turn = 0;</code>):<pre class="code-block"><code>Process Pi {
  int j = 1 - i;
  while (1) {
    flag[i] = TRUE;
    turn = i;
    while (flag[j] &amp;&amp; (turn == j));
    [critical section]
    flag[i] = FALSE;
  }
}</code></pre>Which of the following conditions is/are ensured by the above solution?`,
    options: [
      { key: "a", text: "Mutual exclusion" },
      { key: "b", text: "Bounded wait" },
      { key: "c", text: "Progress" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Unlike Peterson's algorithm, here each process sets <code>turn = i</code> instead of <code>turn = j</code>.<br>&bull; <strong>Mutual exclusion:</strong> violated (P0 sets <code>flag[0]=T, turn=0</code>, passes while loop; P1 sets <code>flag[1]=T, turn=1</code>, also passes while loop because <code>turn != 0</code>).<br>&bull; <strong>Bounded wait:</strong> violated (same reason).<br>&bull; <strong>Progress:</strong> satisfied (if only one process wants CS, <code>flag[j]</code> is FALSE so it enters freely).<br>Answer: (c).`
  },
  {
    id: 13149, displayId: "Q31", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `The <code>atomic_add</code> is an atomic Read-Modify-Write instruction that reads memory location <code>X</code>, increments it by <code>i</code>, and returns the old value of <code>X</code>. It is used below to implement a busy-wait lock (<code>locked</code> is an unsigned integer initialized to 0; 0 means available, non-zero means locked):<pre class="code-block"><code>struct Lock { int locked; };
void acquire(Lock *l) {
  while (1) {
    if (atomic_add(&amp;l-&gt;locked, 1) == 1) { break; }
    l-&gt;locked--;
  }
}
void release(Lock *l) { l-&gt;locked--; }</code></pre>This implementation:`,
    options: [
      { key: "a", text: "fails as lock can overflow" },
      { key: "b", text: "fails as lock can take on a non-zero value when the lock is actually available" },
      { key: "c", text: "works correctly but may starve some processes" },
      { key: "d", text: "works correctly without starvation" }
    ],
    answer: "a",
    solution: `Per the PDF key, since <code>locked</code> is an unsigned integer, repeated increments by contending processes can cause it to overflow/wrap around, violating mutual exclusion.<br><em>(Note: Also in the pseudocode, checking <code>== 1</code> instead of <code>== 0</code> fails to recognize the initially free lock 0; the official PDF answer is (a).)</em><br>Answer: (a).`
  },
  {
    id: 13150, displayId: "Q32", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Barrier is a synchronization construct where a set of $n$ processes synchronizes globally. Each process executes the following using semaphores <code>a = 1</code>, <code>b = 0</code>, and shared variable <code>count = 0</code>:<pre class="code-block"><code>Meeting point
&lt;Barrier Code&gt;
Critical point</code></pre>When the first $n - 1$ processes arrive, they should block until the $n^{\\text{th}}$ process arrives, at which point all proceed. Which code correctly implements the barrier?`,
    options: [
      { key: "a", text: "wait(a); count = count + 1; signal(a); if (count == n) signal(b); wait(b);" },
      { key: "b", text: "wait(a); count = count + 1; signal(a); if (count == n) signal(b); wait(b); signal(b);" },
      { key: "c", text: "wait(a); count = count + 1; if (count == n) signal(b); wait(b); signal(b); signal(a);" },
      { key: "d", text: "wait(a); count = count + 1; if (count == n) signal(b); signal(a); wait(b); signal(b);" }
    ],
    answer: "d",
    solution: `&bull; (a) Missing <code>signal(b)</code> after <code>wait(b)</code>, so only one process leaves the barrier.<br>&bull; (b) Race condition: <code>count</code> can be incremented past $n$ before the $n^{\\text{th}}$ process checks <code>if (count == n)</code>.<br>&bull; (c) Deadlock: <code>wait(b)</code> is called while still holding mutex <code>a</code>.<br>&bull; (d) Correct: checks <code>count == n</code> inside the critical section protected by <code>a</code>, then releases <code>a</code> before calling <code>wait(b); signal(b);</code> (turnstile pattern).<br>Answer: (d).`
  },
  {
    id: 13151, displayId: "Q33", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following C implementation of a barrier for $n$ processes using binary semaphore <code>S</code> (shared <code>process_arrived = 0, process_left = 0</code>):<pre class="code-block"><code>void barrier(void) {
  P(S);
  process_arrived++;
  V(S);
  while (process_arrived != n);
  P(S);
  process_left++;
  if (process_left == n) {
    process_arrived = 0;
    process_left = 0;
  }
  V(S);
}</code></pre>Which one of the following is true?`,
    options: [
      { key: "a", text: "The barrier implementation is wrong due to the use of binary semaphore S." },
      { key: "b", text: "The barrier implementation may lead to a deadlock if two barrier invocations are used in immediate succession." },
      { key: "c", text: "The barrier implementation is correct if there are only n-1 processes instead of n." },
      { key: "d", text: "The barrier implementation is correct for the set of n processes." }
    ],
    answer: "b",
    solution: `If one process finishes the first barrier early and immediately invokes the second barrier (incrementing <code>process_arrived</code>) while another process is still waiting at <code>while (process_arrived != n)</code> of the first barrier (or before reset completes), processes can get stuck permanently, causing deadlock.<br>Answer: (b).`
  },
  {
    id: 13152, displayId: "Q34", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the following solution to the producer-consumer problem with bounded buffer of size $N$.<br>Initialization: <code>Semaphore empty = 0, full = N, mutex = 1;</code><pre class="code-block"><code>Producer:                  Consumer:
do {                       do {
  wait(P);                   wait(R);
  wait(mutex);               wait(mutex);
  // Add item to buffer      // Consume item from buffer
  signal(mutex);             signal(mutex);
  signal(Q);                 signal(S);
} while (1);               } while (1);</code></pre>Which assignment to <code>P, Q, R, S</code> yields the correct solution?`,
    options: [
      { key: "a", text: "P: full, Q: full, R: empty, S: empty" },
      { key: "b", text: "P: empty, Q: empty, R: full, S: full" },
      { key: "c", text: "P: full, Q: empty, R: empty, S: full" },
      { key: "d", text: "P: empty, Q: full, R: full, S: empty" }
    ],
    answer: "c",
    solution: `<em>PDF quirk: The variable names are swapped relative to standard textbooks!</em> Here <code>full = N</code> counts the $N$ available slots and <code>empty = 0</code> counts the filled items.<br>&bull; Producer waits on available slots (<code>P = full</code>) and signals a filled item (<code>Q = empty</code>).<br>&bull; Consumer waits on filled items (<code>R = empty</code>) and signals an available slot (<code>S = full</code>).<br>Answer: (c).`
  },
  {
    id: 13153, displayId: "Q35", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q35&ndash;Q36):</strong> Multiple producers and consumers access a shared buffer of size <code>max</code> (initially empty). <code>mutex = 0</code> (unlocked), <code>empty = max</code>, <code>fill = 0</code>:<pre class="code-block"><code>Producer() {               Consumer() {
0. while(true) {           0. while(true) {
1.   lock(mutex)   // p1   1.   lock(mutex)     // c1
2.   if(buf==max)  // p2   2.   if(buf==0)      // c2
3.     wait(empty) // p3   3.     wait(fill)    // c3
4.   do_fill(i)    // p4   4.   tmp=do_get();   // c4
5.   signal(fill)  // p5   5.   signal(empty);  // c5
6.   unlock(mutex) // p6   6.   unlock(mutex);  // c6
7. }                       7. }</code></pre>If a producer executes all lines from <code>p1</code> to <code>p6</code>, which line will a consumer NOT execute if scheduled right after the producer?`,
    options: [
      { key: "a", text: "c1" },
      { key: "b", text: "c3" },
      { key: "c", text: "c5" },
      { key: "d", text: "all lines execute" }
    ],
    answer: "b",
    solution: `After the producer executes <code>p1&ndash;p6</code>, the buffer contains 1 item (<code>buf != 0</code>). Therefore, in the consumer, the condition <code>if (buf == 0)</code> is false, so line <code>c3</code> (<code>wait(fill)</code>) is skipped.<br>Answer: (b).`
  },
  {
    id: 13154, displayId: "Q36", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 1,
    question: `<strong>Common Data (Q35&ndash;Q36):</strong> Same producer-consumer code where <code>lock(mutex)</code> is acquired <em>before</em> <code>wait(empty)</code> / <code>wait(fill)</code>.<br>What is/are the problem(s) in this code?`,
    options: [
      { key: "a", text: "If producer acquires lock when buffer is full then deadlock can occur." },
      { key: "b", text: "If consumer acquires lock when buffer is empty then deadlock can occur." },
      { key: "c", text: "If producer produces items continuously and consumer doesn't consume them then buffer overflow occurs." },
      { key: "d", text: "None of the above." }
    ],
    answer: ["a", "b"],
    solution: `&bull; (a) True &mdash; if the buffer is full, the producer holds <code>mutex</code> while sleeping on <code>wait(empty)</code>; the consumer then blocks on <code>lock(mutex)</code> &rarr; deadlock.<br>&bull; (b) True &mdash; symmetrically, if the buffer is empty, the consumer holds <code>mutex</code> while sleeping on <code>wait(fill)</code>; the producer blocks on <code>lock(mutex)</code> &rarr; deadlock.<br>&bull; (c) False &mdash; buffer overflow cannot occur because of the check/wait on <code>empty</code>.<br>Answer: (a), (b).`
  },
  {
    id: 13155, displayId: "Q37", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the following solution to the Readers-Writers Problem (<code>mutex = 1, wrt = 1, readcount = 0</code>):<pre class="code-block"><code>Reader Process                 Writer Process
while(TRUE) {                  while(TRUE) {
  wait(mutex);                   wait(wrt);
  if (readcount == 1)            // Perform Writing
    wait(wrt);                   signal(wrt);
  signal(mutex);               }
  // Perform Reading
  wait(mutex);
  readcount--;
  if (readcount == 0)
    signal(wrt);
  signal(mutex);
}</code></pre>What is the problem associated with the above solution?`,
    options: [
      { key: "a", text: "Mutual Exclusion is not ensured in the above solution." },
      { key: "b", text: "Writer process cannot proceed, i.e., there is no progress." },
      { key: "c", text: "Multiple writer processes can modify the data." },
      { key: "d", text: "There is no problem associated with the above solution." }
    ],
    answer: "a",
    solution: `Notice <code>readcount++</code> is <strong>missing</strong> in the reader's entry section! So <code>readcount</code> remains $0$, the condition <code>if (readcount == 1)</code> is false, and a reader enters without calling <code>wait(wrt)</code> even while a writer is writing. Thus mutual exclusion is violated.<br>Answer: (a).`
  },
  {
    id: 13156, displayId: "Q38", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 2,
    question: `Consider a semaphore implementation of the Readers-Writers problem (<code>readers_count = 0, mutex = 1, data = 1</code>):<pre class="code-block"><code>1. void reader() {              1. void writer() {
2.   while(TRUE) {              2.   while(TRUE) {
3.     wait(mutex);             3.     wait(data);
4.     readers_count++;         4.     &lt;access Database&gt;
5.     if(readers_count==1)     5.     signal(data);
         wait(data);            6.   }
6.     signal(mutex);           7. }
7.     &lt;access Database&gt;
8.     wait(mutex);
9.     readers_count--;
10.    if(readers_count==0)
         signal(data);
11.    signal(mutex);
12.  }
13. }</code></pre>What happens when lines 10 and 11 in the reader code are interchanged?`,
    options: [
      { key: "a", text: "No problem, the solution works fine." },
      { key: "b", text: "Multiple readers and writers or multiple writers are allowed in the database at the same time." },
      { key: "c", text: "There is possibility of deadlock." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["b", "c"],
    solution: `If <code>signal(mutex)</code> executes before <code>if (readers_count == 0) signal(data)</code>:<br>&bull; (b) Two leaving readers can both see <code>readers_count == 0</code> and both call <code>signal(data)</code>, allowing a writer and another reader/writer into the database simultaneously.<br>&bull; (c) Per the PDF, if a reader decrements <code>readers_count</code> to 0 and releases <code>mutex</code> before calling <code>signal(data)</code>, a new reader can enter, increment <code>readers_count</code> to 1, and block on <code>wait(data)</code> (potential deadlock scenario described in PDF).<br>Answer: (b), (c).`
  },
  {
    id: 13157, displayId: "Q39", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 1,
    question: `Which of the following is a valid solution to the Dining Philosophers' Problem (guarantees that some philosopher will eat <strong>and</strong> the solution must be starvation free)?`,
    options: [
      { key: "a", text: "Number the chopsticks. Pick up the chopstick with the lower value first, then the higher value." },
      { key: "b", text: "Pick up the left chopstick first, then the right chopstick." },
      { key: "c", text: "Pick up the left chopstick. If the right chopstick is not on the table, set the left chopstick down." },
      { key: "d", text: "None of the above." }
    ],
    answer: ["d"],
    solution: `&bull; (a) Prevents deadlock, but does NOT prevent starvation.<br>&bull; (b) Suffers from deadlock.<br>&bull; (c) Prevents deadlock, but may suffer from livelock/starvation.<br>None of (a)&ndash;(c) is starvation-free.<br>Answer: (d).`
  },
  {
    id: 13158, displayId: "Q40", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 1,
    question: `Consider the following two scenarios in the Dining Philosophers' problem:<br>i. First a philosopher has to enter a room with the table that restricts the number of philosophers to $n - 1$.<br>ii. There is no restriction on the number of philosophers entering the room.<br>Which of the following is/are true?`,
    options: [
      { key: "a", text: "Deadlock is possible in both (i) and (ii)." },
      { key: "b", text: "Deadlock is possible in (ii) only." },
      { key: "c", text: "Starvation is possible in both (i) and (ii)." },
      { key: "d", text: "Starvation is possible in (i) only." }
    ],
    answer: ["b", "c"],
    solution: `In scenario (i), at most $n - 1$ philosophers sit at a table with $n$ forks, so by the pigeonhole principle at least one philosopher always gets both forks &rarr; no deadlock, though starvation is still possible.<br>In scenario (ii), both deadlock and starvation are possible.<br>Answer: (b), (c).`
  },
  {
    id: 13159, displayId: "Q41", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider the following pseudocode semaphore implementation of the Dining Philosophers' problem (semaphores initialized to 1):<pre class="code-block"><code>while(true) {
  status = "waiting"
  wait(left)
  wait(right)
  status = "eating"
  signal(left)
  signal(right)
  status = "thinking"
}</code></pre>In the above pseudocode solution, what could go wrong?`,
    options: [
      { key: "a", text: "An unlucky process might never be able to get both left and right forks simultaneously, even though other processes are eating." },
      { key: "b", text: "All processes might pick up one fork causing deadlock." },
      { key: "c", text: "Nothing is wrong; this is a good solution to the problem." },
      { key: "d", text: "Some processes will get extra turns to eat on a regular basis, violating the principle of fair treatment." }
    ],
    answer: "c",
    solution: `<em>Per PDF key:</em> Because the code uses a single shared semaphore <code>left</code> and a single shared semaphore <code>right</code> acquired in the same order by all philosophers, deadlock cannot occur.<br>Answer: (c).`
  },
  {
    id: 13160, displayId: "Q42", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `The following pseudocode shows a solution to the Dining Philosophers' problem with $N$ philosophers ($N &gt; 2$), using an array of $N$ semaphores (each initialized to 1):<pre class="code-block"><code>while (1) {
  think;
  wait(chopstick[i]);            // pick up left chopstick
  wait(chopstick[(i+1) % N]);    // pick up right chopstick
  eat;
  signal(chopstick[i]);          // put down left chopstick
  signal(chopstick[(i+1) % N]);  // put down right chopstick
}</code></pre>Which of the following statements is TRUE?`,
    options: [
      { key: "a", text: "The solution is deadlock-free" },
      { key: "b", text: "The solution doesn't ensure fairness among philosophers" },
      { key: "c", text: "The solution suffers from deadlock" },
      { key: "d", text: "The solution is starvation-free" }
    ],
    answer: "c",
    solution: `If all $N$ philosophers simultaneously pick up their left chopstick (<code>chopstick[i]</code>), none can acquire their right chopstick, resulting in a classic circular-wait deadlock.<br>Answer: (c).`
  },
  {
    id: 13161, displayId: "Q43", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following resource allocation graph (Available = <code>[0, 0, 0]</code>):<pre class="code-block"><code>Process | Allocated (R1,R2,R3) | Request (R1,R2,R3)
P1      | 0, 1, 0              | 1, 0, 0
P2      | 1, 1, 0              | 0, 0, 1
P3      | 0, 0, 1              | 0, 1, 0</code></pre>Which process(es) is/are in a deadlock?`,
    options: [
      { key: "a", text: "P2 only" },
      { key: "b", text: "P3 only" },
      { key: "c", text: "P2 and P3 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "d",
    solution: `Available is <code>(0, 0, 0)</code> and there is a circular wait: P1 waits for R1 (held by P2), P2 waits for R3 (held by P3), and P3 waits for R2 (held by P1 and P2). Thus all three processes P1, P2, and P3 are in deadlock.<br>Answer: (d).`
  },
  {
    id: 13162, displayId: "Q44", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MSQ", marks: 1,
    question: `In a resource allocation graph with three processes P1, P2, P3 and three resource types R1, R2, R3: P1 holds instances of R1, R2, R3 and requests no additional resources; P2 holds R1 and requests R3; P3 holds R3 and requests R2 (or P2 finishes after P1). Which process(es) is/are in a deadlock?`,
    options: [
      { key: "a", text: "P1 only" },
      { key: "b", text: "P2 only" },
      { key: "c", text: "No process is/are in deadlock" },
      { key: "d", text: "P1, P2 and P3" }
    ],
    answer: ["c"],
    solution: `Since P1 does not request any additional resources, P1 completes and releases its instances of R1, R2, and R3. Then P2 acquires the R3 instance it needs and completes, followed by P3. No process is in deadlock.<br>Answer: (c).`
  },
  {
    id: 13163, displayId: "Q45", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider a resource allocation graph with two processes P1, P2 and two resource types R1 (3 instances) and R2 (2 instances):<pre class="code-block"><code>R1 --&gt; P1 (2 instances allocated to P1)
R1 --&gt; P2 (1 instance allocated to P2)
P1 --&gt; R2 (1 request)
P2 --&gt; R2 (1 request)</code></pre>Which of the following statements is true?`,
    options: [
      { key: "a", text: "System is in deadlock; both processes P1 and P2 are blocked." },
      { key: "b", text: "System is in deadlock if P2's request for R2 is granted first." },
      { key: "c", text: "System is in deadlock state if P1's request for R2 is granted first." },
      { key: "d", text: "System is deadlock free." }
    ],
    answer: "b",
    solution: `Per the PDF's diagram and explanation: if P2's request for R2 is granted first (so P2 holds 2 instances of R2 and 1 of R1, while P1 holds 2 of R1 and needs 1 of R2), neither process will release its resources, leading to deadlock.<br>Answer: (b).`
  },
  {
    id: 13164, displayId: "Q46", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Suppose there are $n$ processes in the system and each one needs $k$ instances of a resource to complete. What would be the minimum number of resources that you should keep in the system to ensure no deadlock?`,
    options: [
      { key: "a", text: "$n \\cdot k$" },
      { key: "b", text: "$n \\cdot k - n + 1$" },
      { key: "c", text: "$n \\cdot k + 1$" },
      { key: "d", text: "$n \\cdot k \\cdot k$" }
    ],
    answer: "b",
    solution: `In the worst case, each of the $n$ processes holds $(k - 1)$ instances, totaling $n(k - 1)$ instances. Adding $1$ more instance guarantees at least one process can finish.<br>Minimum resources $= n(k - 1) + 1 = nk - n + 1$.<br>Answer: (b).`
  },
  {
    id: 13165, displayId: "Q47", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "NAT", marks: 1,
    question: `A system has 3 user processes each requiring 2 units of resource R. The minimum number of units of R such that no deadlock will occur is __________.`,
    answer: "4",
    solution: `Worst case: each of the 3 processes holds $2 - 1 = 1$ unit ($3$ units total). Adding $1$ more unit guarantees no deadlock: $3(2 - 1) + 1 = 4$.`
  },
  {
    id: 13166, displayId: "Q48", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `A computer has 6 tape drives, with $n$ processes competing for them. Each process may need 2 drives. For which maximum value of $n$ is the system deadlock-free?`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "5" },
      { key: "c", text: "6" },
      { key: "d", text: "7" }
    ],
    answer: "b",
    solution: `Deadlock-free condition: $n(k - 1) + 1 \\le R \\Rightarrow n(2 - 1) + 1 \\le 6 \\Rightarrow n + 1 \\le 6 \\Rightarrow n \\le 5$.<br>Maximum $n = 5$.<br>Answer: (b).`
  },
  {
    id: 13167, displayId: "Q49", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "NAT", marks: 1,
    question: `A system has 3 user processes P1, P2 and P3 where P1 requires 2 units of resource R, P2 requires 3 units of R, and P3 requires 4 units of R. The minimum number of units of R that ensures no deadlock is __________.`,
    answer: "7",
    solution: `Worst case: P1 holds 1, P2 holds 2, P3 holds 3 ($1 + 2 + 3 = 6$ units). Adding 1 more guarantees at least one process can finish: $6 + 1 = 7$.`
  },
  {
    id: 13168, displayId: "Q50", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 1,
    question: `Consider a system having $p$ processes, where each process needs a maximum of $m$ instances of resource type R1. Given that there are $r$ instances of resource type R1 in total, what is the minimum condition on $r$ to ensure that the system is deadlock-free?`,
    options: [
      { key: "a", text: "$r \\ge (m - 1)p + 1$" },
      { key: "b", text: "$r \\ge m + 1$" },
      { key: "c", text: "$r \\le (m - 1) + 1$" },
      { key: "d", text: "$r \\le m - 1$" }
    ],
    answer: "a",
    solution: `In the worst case, all $p$ processes each hold $m - 1$ instances, totaling $(m - 1)p$. One additional instance ensures deadlock freedom: $r \\ge (m - 1)p + 1$.<br>Answer: (a).`
  },
  {
    id: 13169, displayId: "Q51", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `A system has five processes P1&ndash;P5 and four resource types R1&ndash;R4, with 2 units of each resource type. Given:<br>&bull; P1 holds 1 R1, requests 1 R4<br>&bull; P2 holds 1 R3, requests 1 R2<br>&bull; P3 holds 1 R2, requests 1 R3<br>&bull; P4 requests 1 R4<br>&bull; P5 holds 1 R3 and 1 R2, requests 1 R3<br>Which of the following statements is correct?`,
    options: [
      { key: "a", text: "System is in unsafe state; all three processes P2, P3 and P5 are involved in deadlock." },
      { key: "b", text: "System is in unsafe state; both processes P3 and P5 are involved in deadlock." },
      { key: "c", text: "System is in safe state with the safe sequence P1, P4, P2, P3, P5." },
      { key: "d", text: "System is in safe state with the safe sequence P2, P4, P5, P3, P1." }
    ],
    answer: "a",
    solution: `Total allocated: R1=1, R2=2, R3=2, R4=0 &rarr; Available $= (1, 0, 0, 2)$.<br>P1 and P4 can finish (needing only R4), leaving Available $= (2, 0, 0, 2)$.<br>Now R2 $= 0$ and R3 $= 0$, while P2 needs R2, P3 needs R3, and P5 needs R3. None of P2, P3, P5 can proceed &rarr; unsafe state with P2, P3, P5 deadlocked.<br>Answer: (a).`
  },
  {
    id: 13170, displayId: "Q52", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Suppose a system has 6 equivalent tape drives. Three concurrent processes P1, P2 and P3 require 3, 2 and 4 drives respectively. Currently 2, 1 and 1 drives are allocated to P1, P2 and P3 respectively (so 2 are available). Which of the following allocations will bring the system to an <strong>unsafe</strong> state?`,
    options: [
      { key: "a", text: "Allocating one tape drive to process P3" },
      { key: "b", text: "Allocating one tape drive to P1 and another one to P3" },
      { key: "c", text: "Allocating one tape drive to process P2" },
      { key: "d", text: "Allocating two tape drives to process P3" }
    ],
    answer: "d",
    solution: `Initial Need: P1=1, P2=1, P3=3; Available $= 2$.<br>&bull; (a) 1 to P3: Avail=1, Need=(1,1,2) &rarr; safe (P1, P2, P3).<br>&bull; (b) 1 to P1 &amp; 1 to P3: Avail=0, Need=(0,1,2) &rarr; safe (P1 finishes, Avail=3).<br>&bull; (c) 1 to P2: Avail=1, Need=(1,0,3) &rarr; safe (P2, P1, P3).<br>&bull; (d) 2 to P3: Avail=0, Need=(1,1,1) &rarr; NO process can finish &rarr; <strong>unsafe</strong>.<br>Answer: (d).`
  },
  {
    id: 13171, displayId: "Q53", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `<strong>Common Data (Q53&ndash;Q54):</strong> Consider the following Banker's Algorithm snapshot (Available = <code>[2, 1, 2, 0]</code>):<pre class="code-block"><code>Process | Allocation   | Max Need     | Still Need
P1      | 0, 0, 1, 2   | 0, 0, 3, 2   | 0, 0, 2, 0
P2      | 2, 0, 0, 0   | 2, 7, 5, 0   | 0, 7, 5, 0
P3      | 0, 0, 3, 4   | 6, 6, 5, 6   | 6, 6, 2, 2
P4      | 2, 3, 5, 4   | 4, 3, 5, 6   | 2, 0, 0, 2
P5      | 0, 3, 3, 2   | 0, 6, 5, 2   | 0, 3, 2, 0</code></pre>Which of the following is the correct safe sequence?`,
    options: [
      { key: "a", text: "P1, P4, P5, P2, P3" },
      { key: "b", text: "P1, P4, P2, P5, P3" },
      { key: "c", text: "P1, P4, P2, P3, P5" },
      { key: "d", text: "System is not in safe sequence" }
    ],
    answer: "a",
    solution: `&bull; Avail <code>(2,1,2,0)</code> satisfies P1 <code>(0,0,2,0)</code> &rarr; Avail becomes <code>(2,1,3,2)</code>.<br>&bull; Satisfies P4 <code>(2,0,0,2)</code> &rarr; Avail becomes <code>(4,4,8,6)</code>.<br>&bull; Satisfies P5 <code>(0,3,2,0)</code> &rarr; Avail becomes <code>(4,7,11,8)</code>.<br>&bull; Satisfies P2 <code>(0,7,5,0)</code> &rarr; Avail becomes <code>(6,7,11,8)</code>.<br>&bull; Satisfies P3 <code>(6,6,2,2)</code>.<br>Safe sequence: <code>P1, P4, P5, P2, P3</code>.<br>Answer: (a).`
  },
  {
    id: 13172, displayId: "Q54", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `<strong>Common Data (Q53&ndash;Q54):</strong> Same snapshot (Available = <code>[2, 1, 2, 0]</code>). Consider two independent requests:<br>R1: Request from P3 for <code>(0, 4, 2, 0)</code><br>R2: Request from P2 for <code>(0, 1, 2, 0)</code><br>Which of the two requests is/are granted by the OS?`,
    options: [
      { key: "a", text: "R1 only" },
      { key: "b", text: "R2 only" },
      { key: "c", text: "Both R1 and R2" },
      { key: "d", text: "Neither R1 nor R2" }
    ],
    answer: "d",
    solution: `&bull; R1 <code>(0,4,2,0)</code> &gt; Available <code>(2,1,2,0)</code> &rarr; cannot be granted.<br>&bull; R2 <code>(0,1,2,0)</code> &le; Available: tentatively Available becomes <code>(2,0,0,0)</code>. Checking every process's Need against <code>(2,0,0,0)</code>, no process can run to completion &rarr; unsafe, so R2 is denied.<br>Answer: (d) Neither R1 nor R2.`
  },
  {
    id: 13173, displayId: "Q55", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following snapshot of a system (Available = <code>[2, 1, 2, 0]</code>):<pre class="code-block"><code>Process | Allocation (A,B,C,D) | Total Request / Max (A,B,C,D)
P0      | 0, 0, 1, 2           | 0, 0, 3, 2
P1      | 2, 0, 0, 0           | 2, 7, 5, 0
P2      | 0, 0, 3, 4           | 6, 6, 5, 6
P3      | 2, 3, 5, 4           | 4, 3, 5, 6
P4      | 0, 3, 3, 2           | 0, 6, 5, 2</code></pre>Using Banker's algorithm, which one of the following is true?`,
    options: [
      { key: "a", text: "The system is in safe state" },
      { key: "b", text: "The system is not in safe state, but would be safe if one more instance of B were available" },
      { key: "c", text: "The system is not in safe state, but would be safe if one more instance of C were available" },
      { key: "d", text: "The system is not in safe state, but would be safe if one more instance of D were available" }
    ],
    answer: "a",
    solution: `Need $= R - C$: P0 <code>(0,0,2,0)</code>, P1 <code>(0,7,5,0)</code>, P2 <code>(6,6,2,2)</code>, P3 <code>(2,0,0,2)</code>, P4 <code>(0,3,2,0)</code>.<br>Safe sequence <code>&lt;P0, P3, P4, P1, P2&gt;</code>:<br>&bull; After P0: <code>(2,1,3,2)</code> &rarr; after P3: <code>(4,4,8,6)</code> &rarr; after P4: <code>(4,7,11,8)</code> &rarr; after P1: <code>(6,7,11,8)</code> &rarr; after P2: <code>(6,7,14,12)</code>.<br>Thus the system is in a safe state.<br>Answer: (a).`
  },
  {
    id: 13174, displayId: "Q56", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following snapshot of a system with five processes (P1&ndash;P5) and four resources (R1&ndash;R4), with Available = <code>[1, X, 2, 0]</code>:<pre class="code-block"><code>Process | Allocation   | Max Need     | Still Need
P1      | 0, 0, 1, 2   | 0, 0, 1, 2   | 0, 0, 0, 0
P2      | 1, 0, 0, 0   | 1, 7, 5, 0   | 0, 7, 5, 0
P3      | 1, 3, 5, 4   | 2, 3, 5, 6   | 1, 0, 0, 2
P4      | 0, 6, 3, 2   | 0, 6, 5, 2   | 0, 0, 2, 0
P5      | 0, 0, 1, 4   | 0, 6, 5, 6   | 0, 6, 4, 2</code></pre>What is the lowest value of $X$ for which this is a safe state?`,
    options: [
      { key: "a", text: "0" },
      { key: "b", text: "1" },
      { key: "c", text: "2" },
      { key: "d", text: "System is always in deadlock for any value of X" }
    ],
    answer: "a",
    solution: `Trying $X = 0$, Available $= (1, 0, 2, 0)$:<br>&bull; P1 needs <code>(0,0,0,0)</code> &rarr; finishes, Avail $= (1,0,3,2)$.<br>&bull; P4 needs <code>(0,0,2,0)</code> &rarr; finishes, Avail $= (1,6,6,4)$.<br>&bull; P3 and P5 finish &rarr; Avail $= (2,9,12,12)$.<br>&bull; P2 finishes.<br>So $X = 0$ is already safe.<br>Answer: (a).`
  },
  {
    id: 13175, displayId: "Q57", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Consider the following snapshot with three processes and four resources (Available = <code>[0, 0, 1, 1]</code>):<pre class="code-block"><code>Process | Allocated     | Need
A       | 2, 1, 1, 1    | 1, 0, 0, 0
B       | 1, 1, 0, 1    | 0, 2, X, 2
C       | 1, 1, Y, 1    | 0, 0, 1, 0</code></pre>Where $X$ and $Y$ are two unknowns. What should the relationship between $X$ and $Y$ be to ensure all three processes can run to completion?`,
    options: [
      { key: "a", text: "$X \\le Y - 1$" },
      { key: "b", text: "$X \\ge Y - 2$" },
      { key: "c", text: "$X \\le Y + 2$" },
      { key: "d", text: "$X = Y$" }
    ],
    answer: "c",
    solution: `&bull; Initially Avail $= (0, 0, 1, 1)$ satisfies C <code>(0,0,1,0)</code> &rarr; Avail becomes $(1, 1, Y+1, 2)$.<br>&bull; Then Avail satisfies A <code>(1,0,0,0)</code> &rarr; Avail becomes $(3, 2, Y+2, 3)$.<br>&bull; For B <code>(0, 2, X, 2)</code> to be satisfied, we need $X \\le Y + 2$.<br>Answer: (c).`
  },
  {
    id: 13176, displayId: "Q58", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `Suppose $n$ processes $P_1, \\ldots, P_n$ share $m$ identical resource units, which can be reserved and released one at a time. The maximum resource requirement of process $P_i$ is $s_i$ (where $s_i &gt; 0$). Which one of the following is a sufficient condition for ensuring that deadlock does not occur?`,
    options: [
      { key: "a", text: "$\\forall i,\\; s_i &lt; m$" },
      { key: "b", text: "$\\forall i,\\; s_i &lt; n$" },
      { key: "c", text: "$\\sum_{i=1}^n s_i &lt; (m + n)$" },
      { key: "d", text: "$\\sum_{i=1}^n s_i &lt; (m \\times n)$" }
    ],
    answer: "c",
    solution: `In the worst case, each process holds $s_i - 1$ units. Deadlock cannot occur if the sum of those held units is strictly less than $m$:<br>$\\sum_{i=1}^n (s_i - 1) &lt; m \\iff \\sum_{i=1}^n s_i - n &lt; m \\iff \\sum_{i=1}^n s_i &lt; m + n$.<br>Answer: (c).`
  },
  {
    id: 13177, displayId: "Q59", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `<strong>Common Data (Q59&ndash;Q60):</strong> Consider a system running $n$ concurrent processes. Process $i$ holds $X_i$ instances of resource $R$ ($1 \\le i \\le n$), all instances are currently in use, and process $i$ can request at most $Y_i$ additional instances. Exactly two processes $p$ and $q$ have $Y_p = Y_q = 0$.<br><br>Which of the following can serve as a necessary condition to guarantee that the system is not approaching a deadlock?`,
    options: [
      { key: "a", text: "$\\min(X_p, X_q) &lt; \\max(Y_k)$ where $k \\ne p, k \\ne q$" },
      { key: "b", text: "$X_p + X_q \\ge \\min(Y_k)$ where $k \\ne p, k \\ne q$" },
      { key: "c", text: "$\\max(X_p, X_q) &gt; 1$" },
      { key: "d", text: "$\\min(X_p, X_q) &gt; 1$" }
    ],
    answer: "b",
    solution: `Since $Y_p = Y_q = 0$, processes $p$ and $q$ will complete and release $X_p + X_q$ instances of resource $R$. For at least one other process $k$ to be able to complete, we need $X_p + X_q \\ge \\min_{k \\ne p, q}(Y_k)$.<br>Answer: (b).`
  },
  {
    id: 13178, displayId: "Q60", subject: "Operating Systems", topic: "Process Synchronization & Deadlock", type: "MCQ", marks: 2,
    question: `<strong>Common Data (Q59&ndash;Q60):</strong> Same system ($n$ processes, holding $X_i$, max additional request $Y_i$, with $Y_p = Y_q = 0$).<br><br>Which one of the following conditions guarantees that <strong>no other process</strong> apart from $p$ and $q$ can complete execution?`,
    options: [
      { key: "a", text: "$X_p + X_q &lt; \\min\\{Y_k \\mid 1 \\le k \\le n,\\; k \\ne p,\\; k \\ne q\\}$" },
      { key: "b", text: "$X_p + X_q &lt; \\max\\{Y_k \\mid 1 \\le k \\le n,\\; k \\ne p,\\; k \\ne q\\}$" },
      { key: "c", text: "$\\min(X_p, X_q) \\ge \\min\\{Y_k \\mid 1 \\le k \\le n,\\; k \\ne p,\\; k \\ne q\\}$" },
      { key: "d", text: "$\\min(X_p, X_q) \\le \\max\\{Y_k \\mid 1 \\le k \\le n,\\; k \\ne p,\\; k \\ne q\\}$" }
    ],
    answer: "a",
    solution: `After $p$ and $q$ finish and release all $X_p + X_q$ instances, if $X_p + X_q$ is strictly less than the smallest remaining need $\\min\\{Y_k\\}$ among all other processes, then no other process can satisfy its maximum need and complete.<br>Answer: (a).`
  }
];
