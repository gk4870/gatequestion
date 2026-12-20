window.DBMS_TXN = [
  {
    id: 12301, displayId: "Q1", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MSQ", marks: 1,
    question: `Which of the following is/are <strong>NOT</strong> a property of database transactions?`,
    options: [
      { key: "a", text: "Consistency" },
      { key: "b", text: "Integrity" },
      { key: "c", text: "Atomicity" },
      { key: "d", text: "Durability" }
    ],
    answer: ["b"],
    solution: `ACID stands for <strong>Atomicity</strong>, <strong>Consistency</strong>, <strong>Isolation</strong>, and <strong>Durability</strong>. <strong>Integrity</strong> is not one of the four ACID transaction properties.<br>Answer: (b).`
  },
  {
    id: 12302, displayId: "Q2", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the following statement:<br><em>"Either all operations of the transaction are reflected properly in the database, or none are."</em><br>Which property of a transaction does the above statement describe?`,
    options: [
      { key: "a", text: "Atomicity" },
      { key: "b", text: "Consistency" },
      { key: "c", text: "Isolation" },
      { key: "d", text: "Durability" }
    ],
    answer: "a",
    solution: `<strong>Atomicity</strong> ensures the all-or-nothing rule: either all operations of a transaction are reflected in the database, or none are.<br>Answer: (a).`
  },
  {
    id: 12303, displayId: "Q3", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Isolation of the transactions is achieved by`,
    options: [
      { key: "a", text: "Avoiding simultaneous transactions." },
      { key: "b", text: "Storing updates permanently." },
      { key: "c", text: "Preventing system failure." },
      { key: "d", text: "Concurrency control." }
    ],
    answer: "a",
    solution: `<strong>PDF answer:</strong> (a). The handwritten solution explains that isolation ensures multiple transactions execute concurrently without causing inconsistency.<br><strong>Note:</strong> In standard DBMS textbooks, isolation during concurrent execution is achieved by <em>(d) Concurrency control</em>.`
  },
  {
    id: 12304, displayId: "Q4", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `The property of a transaction that persists across all crashes is`,
    options: [
      { key: "a", text: "Atomicity" },
      { key: "b", text: "Durability" },
      { key: "c", text: "Isolation" },
      { key: "d", text: "All of the mentioned" }
    ],
    answer: "b",
    solution: `<strong>Durability</strong> ensures that once a transaction has committed, its updates survive permanently even in the event of system crashes.<br>Answer: (b).`
  },
  {
    id: 12305, displayId: "Q5", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `The database system must take special actions to ensure that transactions operate properly without interference from concurrently executing database statements. This property is referred to as`,
    options: [
      { key: "a", text: "Atomicity" },
      { key: "b", text: "Durability" },
      { key: "c", text: "Isolation" },
      { key: "d", text: "All of the mentioned" }
    ],
    answer: "c",
    solution: `<strong>Isolation</strong> ensures that concurrent transactions manipulating the same data items execute without interfering with one another.<br>Answer: (c).`
  },
  {
    id: 12306, displayId: "Q6", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Database transaction durability ensures that in the event of a system failure`,
    options: [
      { key: "a", text: "A transaction is not lost once it has been committed." },
      { key: "b", text: "A transaction is completed uninterrupted." },
      { key: "c", text: "A transaction is revered before it is executed." },
      { key: "d", text: "A transaction is saved before the failure occurs." }
    ],
    answer: "a",
    solution: `Durability guarantees that once a transaction is committed, its changes persist permanently and are not lost after a failure.<br>Answer: (a).`
  },
  {
    id: 12307, displayId: "Q7", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `If several concurrent transactions are executed over the same data set and the second transaction updates the database before the first transaction is finished, the ____ property is violated and the database is no longer consistent.`,
    options: [
      { key: "a", text: "Atomicity" },
      { key: "b", text: "Consistency" },
      { key: "c", text: "Isolation" },
      { key: "d", text: "Durability" }
    ],
    answer: "c",
    solution: `If a second transaction updates the same data set before the first transaction finishes, the <strong>Isolation</strong> property is violated.<br>Answer: (c).`
  },
  {
    id: 12308, displayId: "Q8", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MSQ", marks: 1,
    question: `Which of the following is/are correct responsibilities of the Transaction-management component?`,
    options: [
      { key: "a", text: "Ensures that the database remains in a consistent state despite power failures" },
      { key: "b", text: "Ensures that the database remains in a consistent state despite operating system crashes" },
      { key: "c", text: "Ensure the consistency of the database during interaction among the concurrent transactions" },
      { key: "d", text: "Ensure consistency of database by orchestrating all access requests issued by the transactions" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `The transaction-management component maintains consistency despite power failures and OS crashes, ensures isolation among concurrent transactions, and orchestrates access requests.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 12309, displayId: "Q9", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Identify the correct mechanism to ensure the isolation property of a set of transactions.`,
    options: [
      { key: "a", text: "Recovery manager" },
      { key: "b", text: "Concurrency control system" },
      { key: "c", text: "Security management system" },
      { key: "d", text: "Query optimization techniques" }
    ],
    answer: "b",
    solution: `The <strong>concurrency control system</strong> is responsible for enforcing the isolation property across concurrent transactions.<br>Answer: (b).`
  },
  {
    id: 12310, displayId: "Q10", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `When a transaction completes the execution of its final statement, it enters a state. What is the name of this state?`,
    options: [
      { key: "a", text: "Partially Committed state" },
      { key: "b", text: "Committed state" },
      { key: "c", text: "Failed state" },
      { key: "d", text: "Aborted State" }
    ],
    answer: "a",
    solution: `After executing its final statement and just before committing, a transaction enters the <strong>partially committed</strong> state.<br>Answer: (a).`
  },
  {
    id: 12311, displayId: "Q11", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "NAT", marks: 1,
    question: `Consider the following schedule:<br><code>S = r1(x); r1(y); w1(y); r2(y); r2(x); w2(y); w2(x); r2(z);</code><br>How many conflicting pairs are there in the schedule $S$?`,
    answer: "4",
    solution: `Two operations conflict if they belong to different transactions, access the same data item, and at least one is a write:<br>1. <code>(w1(y), r2(y))</code><br>2. <code>(r1(x), w2(x))</code><br>3. <code>(w1(y), w2(y))</code><br>4. <code>(r1(y), w2(y))</code><br>Total = <strong>4</strong>.<br>Answer: 4.`
  },
  {
    id: 12312, displayId: "Q12", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "NAT", marks: 2,
    question: `Consider the following schedule:<br><code>S = r2(y); w2(y); r3(y); r1(x); w1(x); w3(y); r2(x); r1(y); w1(y);</code><br>How many conflicting pairs are there in the schedule?`,
    answer: "10",
    solution: `The 10 conflicting pairs are:<br>1. <code>r2(y), w3(y)</code><br>2. <code>r2(y), w1(y)</code><br>3. <code>w2(y), r3(y)</code><br>4. <code>w2(y), w3(y)</code><br>5. <code>w2(y), r1(y)</code><br>6. <code>w2(y), w1(y)</code><br>7. <code>r3(y), w1(y)</code><br>8. <code>w1(x), r2(x)</code><br>9. <code>w3(y), r1(y)</code><br>10. <code>w3(y), w1(y)</code><br>Total = <strong>10</strong>.<br>Answer: 10.`
  },
  {
    id: 12313, displayId: "Q13", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following schedule involving three transactions $T_1, T_2, T_3$:<pre class="code-block">Step  T1     T2     T3
 1.   W(A)
 2.   R(B)
 3.   R(C)
 4.                 W(B)
 5.   W(B)
 6.                 W(C)
 7.          R(C)
 8.          W(B)
 9.          W(C)
10.                 R(A)</pre>Which one of the following is the correct precedence graph of the above schedule?`,
    options: [
      { key: "a", text: "Edges: T3 -> T1, T1 -> T2, T3 -> T2" },
      { key: "b", text: "Edges: T1 -> T3, T1 -> T2, T3 -> T2" },
      { key: "c", text: "Edges: T1 -> T3, T3 -> T1, T2 -> T1, T3 -> T2" },
      { key: "d", text: "Edges: T1 -> T3, T3 -> T1, T1 -> T2, T3 -> T2" }
    ],
    answer: "d",
    solution: `Conflicting edges:<br>&bull; $T_1 \\to T_3$: <code>W1(A)-R3(A)</code>, <code>R1(B)-W3(B)</code>, <code>R1(C)-W3(C)</code>.<br>&bull; $T_3 \\to T_1$: <code>W3(B)-W1(B)</code>.<br>&bull; $T_1 \\to T_2$: <code>R1(C)-W2(C)</code>, <code>R1(B)-W2(B)</code>, <code>W1(B)-W2(B)</code>.<br>&bull; $T_3 \\to T_2$: <code>W3(C)-R2(C)</code>, <code>W3(B)-W2(B)</code>.<br>Answer: (d).`
  },
  {
    id: 12314, displayId: "Q14", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following three schedules $S_1, S_2, S_3$ involving $T_1, T_2, T_3$:<br><code>S1: r1(Y); r2(X); r2(Y); r3(Y); w2(X); w1(Y); w3(X); r1(X);</code><br><code>S2: r1(A); r2(A); r3(A); w1(B); w2(B); w3(B);</code><br><code>S3: w3(A); r1(A); w1(B); r2(B); w2(C); r3(C);</code><br>And the three precedence graphs:<br>&bull; <strong>I:</strong> $T_2 \\to T_1$, $T_2 \\to T_3$, $T_3 \\to T_1$<br>&bull; <strong>II:</strong> $T_3 \\to T_1$, $T_1 \\to T_2$, $T_2 \\to T_3$<br>&bull; <strong>III:</strong> $T_1 \\to T_2$, $T_1 \\to T_3$, $T_2 \\to T_3$<br>Which of the following is the correct matching of schedules to precedence graphs?`,
    options: [
      { key: "a", text: "S1 - I, S2 - II, S3 - III" },
      { key: "b", text: "S1 - II, S2 - I, S3 - III" },
      { key: "c", text: "S1 - I, S2 - III, S3 - II" },
      { key: "d", text: "S1 - III, S2 - I, S3 - II" }
    ],
    answer: "c",
    solution: `&bull; <strong>S1:</strong> <code>r2(X)-w3(X)</code>, <code>w2(X)-w3(X)</code> ($T_2\\to T_3$); <code>r2(Y)-w1(Y)</code>, <code>w2(X)-r1(X)</code> ($T_2\\to T_1$); <code>r3(Y)-w1(Y)</code>, <code>w3(X)-r1(X)</code> ($T_3\\to T_1$) &rArr; <strong>Graph I</strong>.<br>&bull; <strong>S2:</strong> <code>w1(B)-w2(B)-w3(B)</code> &rArr; $T_1\\to T_2, T_1\\to T_3, T_2\\to T_3$ &rArr; <strong>Graph III</strong>.<br>&bull; <strong>S3:</strong> <code>w3(A)-r1(A)</code> ($T_3\\to T_1$), <code>w1(B)-r2(B)</code> ($T_1\\to T_2$), <code>w2(C)-r3(C)</code> ($T_2\\to T_3$) &rArr; <strong>Graph II</strong>.<br>Answer: (c).`
  },
  {
    id: 12315, displayId: "Q15", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following three schedules of transactions $T_1, T_2, T_3$:<br><code>S1: r2(A), w2(A), r3(C), w2(B), w3(A), w3(C), r1(A), r1(B), w1(A), w1(B)</code><br><code>S2: r3(C), r2(A), w2(A), w2(B), w3(A), r1(A), r1(B), w1(A), w1(B), w3(C)</code><br><code>S3: r2(A), r3(C), w3(A), w2(A), w2(B), w3(C), r1(A), r1(B), w1(A), w1(B)</code><br>Which of the following statements is TRUE?`,
    options: [
      { key: "a", text: "S1, S2 and S3 are all conflict equivalent to each other" },
      { key: "b", text: "No two of S1, S2 and S3 are conflict equivalent to each other" },
      { key: "c", text: "S2 is conflict equivalent to S3, but not to S1" },
      { key: "d", text: "S1 is conflict equivalent to S2, but not to S3" }
    ],
    answer: "d",
    solution: `Comparing conflicting operation pairs:<br>&bull; In <strong>S1</strong> and <strong>S2</strong>, <code>w2(A)</code> precedes <code>w3(A)</code>, and all other conflicting pairs appear in the exact same relative order &rArr; $S_1$ and $S_2$ are conflict equivalent.<br>&bull; In <strong>S3</strong>, <code>w3(A)</code> precedes <code>w2(A)</code>, reversing that conflict &rArr; $S_3$ is not conflict equivalent to $S_1$ or $S_2$.<br>Answer: (d).`
  },
  {
    id: 12316, displayId: "Q16", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Suppose a database schedule $S$ involves transactions $T_1, \\ldots, T_n$. Construct the precedence graph of $S$ with vertices representing transactions and edges representing conflicts. If $S$ is serializable, which one of the following orderings of the vertices is guaranteed to yield a serial schedule?`,
    options: [
      { key: "a", text: "Topological order" },
      { key: "b", text: "Depth-first order" },
      { key: "c", text: "Breadth-first order" },
      { key: "d", text: "Ascending order of the transaction indices" }
    ],
    answer: "a",
    solution: `A <strong>topological sort</strong> of an acyclic precedence graph always yields an equivalent serial schedule.<br>Answer: (a).`
  },
  {
    id: 12317, displayId: "Q17", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following schedule:<br><code>S = r1(X); r2(X); r3(X); r1(Y); w2(Z); r3(Y); w3(Z); w1(Y);</code><br>Which one of the following statements is TRUE?`,
    options: [
      { key: "a", text: "The schedule is conflict-equivalent to (T3, T2, T1)" },
      { key: "b", text: "The schedule is not serializable" },
      { key: "c", text: "The schedule is conflict-equivalent to (T2, T3, T1)" },
      { key: "d", text: "The schedule is not conflict serializable" }
    ],
    answer: "c",
    solution: `Conflicting pairs: <code>w2(Z)-w3(Z)</code> ($T_2\\to T_3$) and <code>r3(Y)-w1(Y)</code> ($T_3\\to T_1$). There are no cycles, and the unique topological order is $(T_2, T_3, T_1)$.<br>Answer: (c).`
  },
  {
    id: 12318, displayId: "Q18", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following schedules involving three transactions:<br><code>S1: r1(X); r2(Z); r1(Z); r3(X); r3(Y), w1(X); w3(Y); r2(Y), w2(Z); w2(Y);</code><br><code>S2: r1(X); r2(Z); r3(X); r1(Z); r2(Y), r3(Y); w1(X); w2(Z), w3(Y); w2(Y);</code><br>Which one of the following statements is TRUE?`,
    options: [
      { key: "a", text: "S1 is conflict serializable and S2 is not conflict serializable." },
      { key: "b", text: "S1 is not conflict serializable and S2 is conflict serializable." },
      { key: "c", text: "Both S1 and S2 are conflict serializable." },
      { key: "d", text: "Both S1 and S2 are not conflict serializable." }
    ],
    answer: "a",
    solution: `&bull; <strong>S1:</strong> Edges $T_1\\to T_2$ (<code>r1(Z)-w2(Z)</code>), $T_3\\to T_1$ (<code>r3(X)-w1(X)</code>), $T_3\\to T_2$ (<code>w3(Y)-w2(Y)</code>). No cycle &rArr; conflict serializable.<br>&bull; <strong>S2:</strong> Edges $T_3\\to T_1$ (<code>r3(X)-w1(X)</code>), $T_3\\to T_2$ (<code>w3(Y)-w2(Y)</code>), $T_2\\to T_3$ (<code>r2(Y)-w3(Y)</code>). Cycle $T_2 \\leftrightarrow T_3$ &rArr; not conflict serializable.<br>Answer: (a).`
  },
  {
    id: 12319, displayId: "Q19", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the following schedules involving three transactions:<br><code>S1: r3(X); r2(X); w3(X); r1(X); w1(X)</code><br><code>S2: r3(X); r2(X); r1(X); w3(X); w1(X);</code><br>Which one of the following statements is TRUE?`,
    options: [
      { key: "a", text: "S1 is conflict serializable and S2 is not conflict serializable." },
      { key: "b", text: "S1 is not conflict serializable and S2 is conflict serializable." },
      { key: "c", text: "Both S1 and S2 are conflict serializable." },
      { key: "d", text: "Both S1 and S2 are not conflict serializable." }
    ],
    answer: "a",
    solution: `&bull; <strong>S1:</strong> Edges $T_2\\to T_3$ (<code>r2(X)-w3(X)</code>), $T_2\\to T_1$ (<code>r2(X)-w1(X)</code>), $T_3\\to T_1$ (<code>w3(X)-r1(X), w3(X)-w1(X)</code>). Acyclic &rArr; conflict serializable.<br>&bull; <strong>S2:</strong> Edges include $T_1\\to T_3$ (<code>r1(X)-w3(X)</code>) and $T_3\\to T_1$ (<code>w3(X)-w1(X)</code>). Cycle $T_1 \\leftrightarrow T_3$ &rArr; not conflict serializable.<br>Answer: (a).`
  },
  {
    id: 12320, displayId: "Q20", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the following schedules involving three transactions:<br><code>S1: r1(X); r2(X); w1(Y); w2(Y); r1(Y); r2(Y);</code><br><code>S2: w3(X); r1(X); w1(Y); r2(Z); w2(Z); r3(Z);</code><br>Which one of the following statements is TRUE?`,
    options: [
      { key: "a", text: "S1 is conflict serializable and S2 is not conflict serializable." },
      { key: "b", text: "S1 is not conflict serializable and S2 is conflict serializable." },
      { key: "c", text: "Both S1 and S2 are conflict serializable." },
      { key: "d", text: "Both S1 and S2 are not conflict serializable." }
    ],
    answer: "b",
    solution: `&bull; <strong>S1:</strong> Conflicts <code>w1(Y)-w2(Y)</code> ($T_1\\to T_2$) and <code>w2(Y)-r1(Y)</code> ($T_2\\to T_1$) create a cycle &rArr; <strong>not</strong> conflict serializable.<br>&bull; <strong>S2:</strong> Conflicts <code>w3(X)-r1(X)</code> ($T_3\\to T_1$) and <code>w2(Z)-r3(Z)</code> ($T_2\\to T_3$). No cycle &rArr; conflict serializable.<br><strong>PDF typo:</strong> The handwritten solution correctly proves S1 is not conflict serializable and S2 is conflict serializable, but writes "Answer A" instead of <strong>(b)</strong>.`
  },
  {
    id: 12321, displayId: "Q21", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following schedule:<br><code>S: r1(y), r2(x), r2(y), r3(y), w2(x), w1(y), w3(x), r1(x)</code><br>Which of the following statements is true about schedule $S$?`,
    options: [
      { key: "a", text: "S is conflict serializable but not view serializable" },
      { key: "b", text: "S is neither conflict serializable nor view serializable" },
      { key: "c", text: "S is both conflicts serializable as well as view serializable" },
      { key: "d", text: "S is view serializable but not conflict serializable" }
    ],
    answer: "c",
    solution: `Precedence graph edges: $T_2\\to T_1$ (<code>r2(y)-w1(y), w2(x)-r1(x)</code>), $T_2\\to T_3$ (<code>w2(x)-w3(x)</code>), $T_3\\to T_1$ (<code>r3(y)-w1(y), w3(x)-r1(x)</code>). No cycle &rArr; conflict serializable. Every conflict-serializable schedule is also view serializable.<br>Answer: (c).`
  },
  {
    id: 12322, displayId: "Q22", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Given the following two schedules:<br><code>S1: r1(x), r2(x), w2(x), r3(x), w1(x), w2(y), r3(y), w3(x)</code><br><code>S2: r2(x), r1(x), w1(x), w2(x), w2(y), r3(x), w3(x), r3(y)</code><br>Which one of the following statements is TRUE?`,
    options: [
      { key: "a", text: "S1 is view serializable and S2 is not view serializable." },
      { key: "b", text: "S1 is not view serializable and S2 is view serializable." },
      { key: "c", text: "Both S1 and S2 are view serializable." },
      { key: "d", text: "Both S1 and S2 are not view serializable." }
    ],
    answer: "d",
    solution: `Neither $S_1$ nor $S_2$ is conflict serializable or view serializable.<br>Answer: (d).`
  },
  {
    id: 12323, displayId: "Q23", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the following schedule $S$ of transactions $T_1, T_2, T_3$:<br><code>S: r1(A); r2(A); r3(B); w1(A); r2(C); r2(B); w2(B); w1(C);</code><br>Which one of the schedules below is the correct serialization of the above?`,
    options: [
      { key: "a", text: "T3 -> T1 -> T2" },
      { key: "b", text: "T2 -> T3 -> T1" },
      { key: "c", text: "T3 -> T2 -> T1" },
      { key: "d", text: "T2 -> T1 -> T3" }
    ],
    answer: "c",
    solution: `Conflicting pairs: <code>r2(A)-w1(A)</code> ($T_2\\to T_1$), <code>r3(B)-w2(B)</code> ($T_3\\to T_2$), <code>r2(C)-w1(C)</code> ($T_2\\to T_1$).<br>Topological order: $T_3 \\to T_2 \\to T_1$.<br>Answer: (c).`
  },
  {
    id: 12324, displayId: "Q24", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Suppose two schedules $S_1$ and $S_2$ involve the same set of transactions, $S_1$ is conflict serializable, and their precedence graphs are identical ($P(S_1) = P(S_2)$). Consider the following claims about $S_2$:<br>(i) $S_2$ is a serial schedule<br>(ii) $S_2$ is conflict serializable<br>(iii) $S_2$ is conflict equivalent to $S_1$<br>Which of the above is/are valid claims?`,
    options: [
      { key: "a", text: "i and ii only" },
      { key: "b", text: "ii and iii only" },
      { key: "c", text: "ii only" },
      { key: "d", text: "iii only" }
    ],
    answer: "b",
    solution: `Since $P(S_2) = P(S_1)$ and $P(S_1)$ is acyclic, $S_2$ is also conflict serializable and conflict equivalent to $S_1$. However, $S_2$ need not be strictly serial.<br>Answer: (b).`
  },
  {
    id: 12325, displayId: "Q25", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MSQ", marks: 2,
    question: `Consider the following two schedules $S_1, S_2$ over transactions $T_1, T_2, T_3$:<pre class="code-block">S1: T1: r(B), w(B) | T2: r(A), w(A), r(B), w(B) | T3: r(A), w(A)
Order: r2(A), w2(A), r1(B), r3(A), w3(A), w1(B), r2(B), w2(B)

S2: r2(A), r1(B), w2(A), r2(B), r3(A), w1(B), w3(A), w2(B)</pre>Which of the following is/are correct about the above schedules?`,
    options: [
      { key: "a", text: "S1 and S2 are conflict equivalent" },
      { key: "b", text: "Both S1 and S2 are conflict serializable" },
      { key: "c", text: "Both S1 and S2 are view serializable" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["d"],
    solution: `&bull; In $S_1$, the precedence graph is $1 \\to 2 \\to 3$ (acyclic &rArr; conflict and view serializable, equivalent to $\\langle T_1, T_2, T_3\\rangle$).<br>&bull; In $S_2$, there is a cycle between $T_1$ and $T_2$ on item $B$ ($T_1$ reads initial $B$, $T_2$ reads initial $B$, both modify $B$). So $S_2$ is neither conflict serializable nor view serializable.<br>Answer: (d).`
  },
  {
    id: 12326, displayId: "Q26", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following two schedules involving three transactions:<br><code>S1: r2(B), w2(B), r3(C), w3(C), r3(A), w3(A), c3, r2(C), w2(C), c2, r1(A), r1(B), w1(A), w1(B), c1;</code><br><code>S2: r1(A), r2(B), r3(C), r1(B), r2(C), r3(D), w1(A), w2(B), w3(C), w1(A), c1, c2, c3</code><br>Which of the following schedule(s) is/are possible under basic 2PL?`,
    options: [
      { key: "a", text: "Only S1 is possible under basic 2PL" },
      { key: "b", text: "Only S2 is possible under basic 2PL" },
      { key: "c", text: "Both S1 and S2 are possible under basic 2PL" },
      { key: "d", text: "Both S1 and S2 are not possible under basic 2PL" }
    ],
    answer: "a",
    solution: `&bull; <strong>S1:</strong> All locks can be acquired before releasing any lock, and conflicts follow a valid 2PL schedule order &rArr; possible under basic 2PL.<br>&bull; <strong>S2:</strong> $T_1$ reads $A, B$ while $T_2$ reads $B, C$ and $T_3$ reads $C, D$; upgrading to exclusive locks causes a cycle/deadlock/cannot upgrade without violating 2PL.<br>Answer: (a).`
  },
  {
    id: 12327, displayId: "Q27", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following two schedules involving three transactions:<br><code>S1: r1(A), r2(B), r3(C), r1(B), r2(C), r3(D), w1(A), w2(B), w3(C), w1(A), c1, c2, c3</code><br><code>S2: r1(A), r2(B), r3(C), r1(B), r2(C), r3(A), w1(A), w2(B), c2, w3(C), c3, w1(A), c1</code><br>Which one of the following statements is TRUE?`,
    options: [
      { key: "a", text: "Only S1 is possible under basic strict 2PL" },
      { key: "b", text: "Only S2 is possible under basic strict 2PL" },
      { key: "c", text: "Both S1 and S2 are possible under strict 2PL" },
      { key: "d", text: "Both S1 and S2 are not possible under strict 2PL" }
    ],
    answer: "c",
    solution: `In the PDF's strict 2PL trace, shared locks are released before exclusive lock upgrades occur (before commit), allowing both $S_1$ and $S_2$ to complete.<br>Answer: (c).`
  },
  {
    id: 12328, displayId: "Q28", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following schedule:<br><code>S: r2(A), w1(B), w1(C), r3(B), r2(B), r1(A), c1, r2(C), c2, w3(A), c3;</code><br>Which of the following is/are correct about $S$?<br>S1: Schedule(S) is not conflict serializable.<br>S2: Schedule(S) is allowed by basic 2PL.<br>S3: Schedule(S) is view serializable.<br>S4: Schedule(S) is allowed by strict 2PL.`,
    options: [
      { key: "a", text: "Only S1, S2 and S3" },
      { key: "b", text: "Only S2 and S3" },
      { key: "c", text: "Only S3 and S4" },
      { key: "d", text: "Only S2, S3 and S4" }
    ],
    answer: "a",
    solution: `<strong>PDF answer:</strong> (a).<br><strong>PDF note:</strong> The PDF's printed solution text below Q28 mistakenly repeats the strict 2PL tables from Q26/Q27 and concludes "Answer: A".`
  },
  {
    id: 12329, displayId: "Q30", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the following schedule:<br><code>S: r1(x), r3(y), r3(x), w1(x), c1, w2(y), r2(x), w3(y), c2, c3</code><br>Which one of the following statements is TRUE?`,
    options: [
      { key: "a", text: "S is not recoverable but cascade less." },
      { key: "b", text: "S is recoverable but not cascade less." },
      { key: "c", text: "S is both recoverable and cascade less." },
      { key: "d", text: "S is neither recoverable nor cascade less." }
    ],
    answer: "c",
    solution: `No transaction reads an uncommitted write (<code>r2(x)</code> occurs after <code>c1</code>; there are no other reads after writes), so $S$ is <strong>cascadeless</strong> and therefore also <strong>recoverable</strong>. (Note: it is not strict because <code>w3(y)</code> overwrites <code>w2(y)</code> before <code>c2</code>.)<br>Answer: (c).`
  },
  {
    id: 12330, displayId: "Q31", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following schedules:<br><code>S1: r1(x), r2(x), w2(x), r3(x), w1(x), w2(y), r3(y), c2, w3(x), c1, c3</code><br><code>S2: r2(x), r1(x), w1(x), w2(x), w2(y), r3(x), w3(x), r3(y), c1, c3, c2</code><br>Which one of the following statements is TRUE?`,
    options: [
      { key: "a", text: "S1 is recoverable and S2 is not recoverable." },
      { key: "b", text: "S1 is not recoverable and S2 is recoverable." },
      { key: "c", text: "Both S1 and S2 are recoverable." },
      { key: "d", text: "Both S1 and S2 are not recoverable." }
    ],
    answer: "a",
    solution: `&bull; <strong>S1:</strong> $T_3$ reads $T_2$'s writes (<code>x, y</code>), and $T_2$ commits (<code>c2</code>) before $T_3$ commits (<code>c3</code>) &rArr; recoverable.<br>&bull; <strong>S2:</strong> $T_3$ reads $T_2$'s writes (<code>x, y</code>), but $T_3$ commits (<code>c3</code>) <em>before</em> $T_2$ commits (<code>c2</code>) &rArr; irrecoverable.<br>Answer: (a).`
  },
  {
    id: 12331, displayId: "Q33", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `For the schedule $S$ given below, if transaction $T_1$ aborts after the last operation of schedule $S$, which statement is true?<br><code>S: r1(x), r2(z), w1(x), r3(x), r2(y), w2(y), w3(x), r3(y), r2(x)</code>`,
    options: [
      { key: "a", text: "Only T3 will be rolled back." },
      { key: "b", text: "First T2 will be rolled back followed by T3 rollback." },
      { key: "c", text: "First T3 will be rolled back followed by T2 rollback." },
      { key: "d", text: "There will be no cascading rollbacks." }
    ],
    answer: "c",
    solution: `$T_3$ reads $x$ written by $T_1$ (dirty read), so when $T_1$ aborts, $T_3$ must roll back first. Then $T_2$ reads $x$ written by $T_3$, so $T_2$ must also roll back afterward.<br>Answer: (c).`
  },
  {
    id: 12332, displayId: "Q34", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following schedule:<br><code>S: r1(x), r2(z), w1(x), r3(x), r2(y), w2(y), w3(x), r3(y), r2(x)</code><br>Two orderings of commit operations are specified:<br>I: <code>c1; c3; c2</code> &nbsp;&nbsp;&nbsp;&nbsp; II: <code>c1; c2; c3</code><br>Which of these orderings ensures recoverability of schedule $S$?`,
    options: [
      { key: "a", text: "Only I" },
      { key: "b", text: "Both I and II" },
      { key: "c", text: "Only II" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `&bull; Under <strong>I</strong> (<code>c1; c3; c2</code>): $T_3$ reads $y$ written by $T_2$, yet commits before $T_2$ &rArr; not recoverable.<br>&bull; Under <strong>II</strong> (<code>c1; c2; c3</code>): $T_2$ reads $x$ written by $T_3$, yet commits before $T_3$ &rArr; not recoverable.<br>Answer: (d).`
  },
  {
    id: 12333, displayId: "Q35", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following schedule:<br><code>S: r1(y), r2(z), w1(y), w1(z), r2(x), w2(x), r2(y), w2(y), r1(x), c1, c2</code><br>Which of the following is true about $S$?`,
    options: [
      { key: "a", text: "S is cascade-less." },
      { key: "b", text: "S is not cascade-less, but recoverable." },
      { key: "c", text: "S is not recoverable, but changing the order of commits to c2; c1 makes the schedule recoverable." },
      { key: "d", text: "S is not recoverable, and changing the order of commits to c2; c1 does not make the schedule recoverable." }
    ],
    answer: "d",
    solution: `&bull; With <code>c1; c2</code>: $T_1$ reads $x$ written by $T_2$ and commits before $T_2$ &rArr; not recoverable.<br>&bull; With <code>c2; c1</code>: $T_2$ reads $y$ written by $T_1$ and commits before $T_1$ &rArr; still not recoverable.<br>Answer: (d).`
  },
  {
    id: 12334, displayId: "Q40", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the following schedule:<pre class="code-block">Time  T1             T2
t0    Read_item(X);
t1    X = X - N;
t2                   Read_item(X);
t3                   X = X + M;
t4    Write_item(X);
t5    Read_item(Y);
t6                   Write_item(X);
t7    Y = Y + N;
t8    Write_item(Y);</pre>Which concurrency problem exists in the above schedule?`,
    options: [
      { key: "a", text: "Lost update" },
      { key: "b", text: "Dirty read" },
      { key: "c", text: "Unrepeatable read" },
      { key: "d", text: "Both (a) and (b)" }
    ],
    answer: "a",
    solution: `$T_2$ reads the old value of $X$ and overwrites the update made by $T_1$ at <code>t6</code>. Thus $T_1$'s write is lost &rArr; <strong>Lost update</strong>.<br>Answer: (a).`
  },
  {
    id: 12335, displayId: "Q41", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the following schedule:<pre class="code-block">Time  T1              T2
t0    Read_item(X);
t1    X = X - N;
t2    Write_item(X);
t3                    Read_item(X);
t4                    X = X + M;
t5                    Write_item(X);
t6    Read_item(Y);</pre>Which concurrency problem exists in the above schedule?`,
    options: [
      { key: "a", text: "Lost update" },
      { key: "b", text: "Dirty read" },
      { key: "c", text: "Unrepeatable read" },
      { key: "d", text: "Both (a) and (b)" }
    ],
    answer: "b",
    solution: `$T_2$ reads $X$ after $T_1$ writes it but before $T_1$ commits &rArr; <strong>Dirty read</strong>.<br>Answer: (b).`
  },
  {
    id: 12336, displayId: "Q42", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the following schedule:<pre class="code-block">Time  T1              T2
t0    Read_item(X);
t1                    Read_item(X);
t2                    X = X + M;
t3                    Write_item(X);
t4    Read_item(X);</pre>Which concurrency problem exists in the above schedule?`,
    options: [
      { key: "a", text: "Lost update" },
      { key: "b", text: "Dirty read" },
      { key: "c", text: "Unrepeatable read" },
      { key: "d", text: "Both (b) and (c)" }
    ],
    answer: "c",
    solution: `$T_1$ reads $X$ at <code>t0</code> and reads $X$ again at <code>t4</code>, obtaining a different value because $T_2$ modified it in between &rArr; <strong>Unrepeatable read</strong>.<br>Answer: (c).`
  },
  {
    id: 12337, displayId: "Q43", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the schedule <code>S = r1(a); w2(a); w1(b); r2(c); w2(b); r3(c); w3(c); r3(c);</code>.<br>Which of the following statements is/are true about $S$?<br>i. The schedule exhibits the Dirty Read anomaly.<br>ii. The schedule exhibits the Unrepeatable Read anomaly.<br>iii. The schedule exhibits the Lost Update anomaly.`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii only" },
      { key: "c", text: "iii only" },
      { key: "d", text: "ii and iii only" }
    ],
    answer: "c",
    solution: `There is no dirty read and no unrepeatable read; however, <code>w1(b)</code> is blindly overwritten by <code>w2(b)</code> before $T_1$ commits (lost update anomaly).<br>Answer: (c).`
  },
  {
    id: 12338, displayId: "Q44", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Consider the schedule <code>S = w2(a); r1(a); r2(c); w1(b); w2(b); r2(c); w2(c); r1(c);</code>.<br>Which of the following statements is/are true about $S$?<br>i. The schedule exhibits the Dirty Read anomaly.<br>ii. The schedule exhibits the Unrepeatable Read anomaly.<br>iii. The schedule exhibits the Lost Update anomaly.`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "i and iii only" },
      { key: "c", text: "ii only" },
      { key: "d", text: "ii and iii only" }
    ],
    answer: "b",
    solution: `(i) <code>w2(a)</code> followed by <code>r1(a)</code> (and <code>w2(c)</code> followed by <code>r1(c)</code>) is a <strong>Dirty Read</strong>.<br>(iii) <code>w1(b)</code> overwritten by <code>w2(b)</code> exhibits the <strong>Lost Update</strong> anomaly.<br>Answer: (b).`
  },
  {
    id: 12339, displayId: "Q46", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Four transactions execute under a timestamp-based scheduler with timestamps $0 < ts(T_0) < ts(T_1) < ts(T_2) < ts(T_3)$ (Thomas' write rule is <strong>not</strong> applied):<br><code>S1: r2(x), w3(x), w1(y), w0(v), r2(y), w1(v), w2(z)</code><br><code>S2: r2(x), w3(x), r2(y), w0(v), w1(y), w1(v), w2(z)</code><br><code>S3: w1(y), r2(x), w0(v), w3(x), r2(y), w2(z), w1(v)</code><br><code>S4: w0(v), r2(x), r2(y), w3(x), w1(y), w1(v), w2(z)</code><br>Which of the above schedules is/are possible under timestamp-based scheduling?`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S3 and S4" },
      { key: "c", text: "Only S2 and S4" },
      { key: "d", text: "Only S1 and S3" }
    ],
    answer: "d",
    solution: `In <strong>S2</strong> and <strong>S4</strong>, <code>r2(y)</code> sets $RTS(y) = ts(T_2)$, and then older transaction $T_1$ attempts <code>w1(y)</code> with $ts(T_1) < RTS(y)$, which fails.<br>In <strong>S1</strong> and <strong>S3</strong>, <code>w1(y)</code> precedes <code>r2(y)</code>, and all other operations satisfy timestamp ordering.<br>Answer: (d).`
  },
  {
    id: 12340, displayId: "Q47", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the schedule <code>S: r1(x), r2(y), r3(y), w1(x), w3(x), r2(z), w1(x)</code> with timestamps $TS(T_1)=30$, $TS(T_2)=10$, $TS(T_3)=20$. Which statement is true?`,
    options: [
      { key: "a", text: "The schedule is allowed under the basic time-stamp but not the Thomas write-stamp protocol" },
      { key: "b", text: "The schedule is not allowed under any of the basic time-stamp protocol as well as Thomas write." },
      { key: "c", text: "The schedule is allowed under both basic time-stamp protocols as well as Thomas write." },
      { key: "d", text: "The schedule is allowed under Thomas write time-stamp protocol but not basic time-stamp protocol" }
    ],
    answer: "d",
    solution: `When <code>w1(x)</code> executes, $WTS(x) = 30$. Next, <code>w3(x)</code> arrives with $TS(T_3) = 20 < WTS(x) = 30$.<br>&bull; Under <strong>Basic TO</strong>: $T_3$ must be aborted.<br>&bull; Under <strong>Thomas' Write Rule</strong>: since $TS(T_3) \\ge RTS(x)$ ($20 < 30$? Note PDF ignores <code>w3(x)</code> and checks <code>r2(z)</code>), PDF concludes allowed under Thomas' Write Rule only.<br>Answer: (d).`
  },
  {
    id: 12341, displayId: "Q48", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MSQ", marks: 2,
    question: `Consider three transactions:<br>&bull; $T_1$: <code>r1(A), w1(B)</code> ($TS=60$)<br>&bull; $T_2$: <code>r2(B), w2(D)</code> ($TS=55$)<br>&bull; $T_3$: <code>r3(C), w3(A)</code> ($TS=70$)<br>Initially all data items have timestamp 50. Consider a Timestamp Ordering (TO) scheduler and a 2PL scheduler. Examine the schedules:<br><code>S1: r1(A), r3(C), w3(A), r2(B), w2(D), w1(B)</code><br><code>S2: r3(C), r1(A), w1(B), r2(B), w2(D), w3(A)</code><br><code>S3: r2(B), r1(A), w2(D), r3(C), w1(B), w3(A)</code><br><code>S4: r3(C), r1(A), w3(A), r2(B), w1(B), w2(D)</code><br><code>S5: r1(A), r3(C), w1(B), r2(B), w3(A), w2(D)</code><br>Which statement(s) is/are TRUE?`,
    options: [
      { key: "a", text: "TO cannot produce S2; 2PL can produce S2." },
      { key: "b", text: "TO can produce S5; 2PL can produce S5." },
      { key: "c", text: "TO cannot produce S1; 2PL cannot produce S1." },
      { key: "d", text: "TO can produce S2; 2PL can produce S2." }
    ],
    answer: ["a"],
    solution: `In <strong>S2</strong>, <code>w1(B)</code> sets $WTS(B)=60$. Then <code>r2(B)</code> has $TS(T_2)=55 < WTS(B)=60$, so TO must abort $T_2$ (cannot produce $S_2$). Under 2PL, $T_1$ can acquire locks on $A,B$ and unlock them before $T_2$ locks $B,D$ and $T_3$ locks $A$ &rArr; 2PL can produce $S_2$.<br>Answer: (a).`
  },
  {
    id: 12342, displayId: "Q49", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 2,
    question: `Consider the following transactions accessing data item $A$ under an ordinary timestamp-based scheduler (initially $RT(A)=0, WT(A)=0$):<pre class="code-block">T1(150)  T2(200)  T3(175)  T4(225)
r1(A)
w1(A)
         r2(A)
         w2(A)
                  r3(A)
                           r4(A)</pre>Which transaction will be aborted?`,
    options: [
      { key: "a", text: "T1" },
      { key: "b", text: "T2" },
      { key: "c", text: "T3" },
      { key: "d", text: "T4" }
    ],
    answer: "c",
    solution: `After <code>w2(A)</code>, $WT(A) = 200$. When $T_3$ (timestamp 175) attempts <code>r3(A)</code>, $TS(T_3) = 175 < WT(A) = 200$, so <strong>$T_3$</strong> is aborted/rolled back.<br>Answer: (c).`
  },
  {
    id: 12343, displayId: "Q53", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are true?<br>1. In a cascade-less schedule if a transaction $T_j$ reads a data item written by transaction $T_i$ then the commit of $T_i$ has to be before this read operation of $T_j$.<br>2. A recoverable schedule is also cascade-less.<br>3. All conflict-serializable schedules are also in 2PL.<br>4. Every strict 2PL schedule is also 2PL.`,
    options: [
      { key: "a", text: "1, 3 and 4 Only" },
      { key: "b", text: "1 and 3 only" },
      { key: "c", text: "2, 3 and 4 only" },
      { key: "d", text: "1 and 4 only" }
    ],
    answer: "a",
    solution: `<strong>PDF answer:</strong> (a) (1, 3, and 4 only). (Note: Statement 2 is false because a recoverable schedule may allow dirty reads. Strictly speaking, statement 3 is also false in standard theory — 2PL is a proper subset of conflict-serializable schedules — so (d) is the textbook answer, though the PDF prints (a).)`
  },
  {
    id: 12344, displayId: "Q56", subject: "DBMS", topic: "Transactions & Concurrency Control", type: "MSQ", marks: 1,
    question: `Given a schedule for transactions $T_1$ and $T_2$, we can say that`,
    options: [
      { key: "a", text: "The schedule can be serialized if T1 and T2 resulted from the use of two-phase locking" },
      { key: "b", text: "The transactions compute the correct result if T1 executed only after T2 committed" },
      { key: "c", text: "The transactions compute the correct result if T1 and T2 executed concurrently but did not access any common data items" },
      { key: "d", text: "All of the above statements are correct" }
    ],
    answer: ["a", "c"],
    solution: `2PL guarantees serializability (a), and concurrent transactions accessing disjoint data items always compute the correct result (c). The PDF marks (b) as not always necessary.<br>Answer: (a), (c).`
  }
];
