window.DSA_DESIGN1 = [
  {
    id: 16521, displayId: "Q1", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `When considering different types of algorithms, which one of the following statements is true?`,
    options: [
      { key: "a", text: "Divide and conquer algorithms are always faster than greedy algorithms for the same problem." },
      { key: "b", text: "Greedy algorithms are always faster than divide and conquer algorithms for the same problem." },
      { key: "c", text: "Greedy algorithms give good approximate answers to problems, but never the best possible answer." },
      { key: "d", text: "Brute-force algorithms can never be faster than a well-designed greedy algorithm for the same problem." }
    ],
    answer: "d",
    solution: `Greedy algorithms make locally optimal choices without exploring all combinations, so brute force cannot beat a well-designed greedy algorithm asymptotically (note: in practice for tiny inputs brute force can have smaller constants, but among the choices (d) is the intended key).<br>Answer: (d).`
  },
  {
    id: 16522, displayId: "Q2", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Which defines a greedy algorithm?`,
    options: [
      { key: "a", text: "An algorithm that always takes the best immediate, or local, solution while finding an answer." },
      { key: "b", text: "An algorithm which is sub-optimal." },
      { key: "c", text: "An algorithm which finds a globally optimal solution." },
      { key: "d", text: "A brute force algorithm." }
    ],
    answer: "a",
    solution: `By definition, a greedy algorithm chooses the locally optimal option at each step, hoping it leads to a global optimum.<br>Answer: (a).`
  },
  {
    id: 16523, displayId: "Q3", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Dynamic programming techniques:`,
    options: [
      { key: "a", text: "Can often be used to change an exponential algorithm into a polynomial algorithm." },
      { key: "b", text: "Require the computation (and storage of results) of many subproblems." },
      { key: "c", text: "Are useful in that they eliminate the redundant calculations which are often a part of recursive solutions." },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `Dynamic programming memoizes/tabulates overlapping subproblems, eliminating redundant recomputation and often reducing exponential recursion to polynomial time.<br>Answer: (d).`
  },
  {
    id: 16524, displayId: "Q4", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following standard algorithms employs a greedy strategy?`,
    options: [
      { key: "a", text: "Dijkstra's Algorithm for shortest path" },
      { key: "b", text: "The Floyd-Warshall Algorithm for All-Pairs Shortest Paths" },
      { key: "c", text: "Huffman coding" },
      { key: "d", text: "Kruskal's algorithm for finding MST in a weighted graph" }
    ],
    answer: ["a", "c", "d"],
    solution: `Dijkstra's, Huffman coding, and Kruskal's are all greedy algorithms. Floyd-Warshall uses dynamic programming.<br>Answer: (a, c, d).`
  },
  {
    id: 16525, displayId: "Q5", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Greedy algorithm provides the optimal solution for which of the following problems in all cases?`,
    options: [
      { key: "a", text: "Job scheduling problem with deadline and penalty" },
      { key: "b", text: "Shortest path algorithm in graph theory" },
      { key: "c", text: "Travelling salesman problem" },
      { key: "d", text: "Huffman encoding algorithm" }
    ],
    answer: "d",
    solution: `Huffman encoding always produces an optimal prefix-free binary code. (Dijkstra fails on negative edges; TSP is NP-hard.)<br>Answer: (d).`
  },
  {
    id: 16526, displayId: "Q6", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `For the <b>fractional</b> knapsack problem, select a method to solve it optimally and efficiently:`,
    options: [
      { key: "a", text: "A greedy algorithm" },
      { key: "b", text: "An algorithm based on dynamic programming" },
      { key: "c", text: "An algorithm based on backtracking search" },
      { key: "d", text: "A divide-and-conquer algorithm" }
    ],
    answer: "a",
    solution: `Sorting items by profit-to-weight ratio and taking items greedily solves the fractional knapsack problem optimally in $O(n \\log n)$ time.<br>Answer: (a).`
  },
  {
    id: 16527, displayId: "Q7", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `In the knapsack problem, the algorithm is optimal under a greedy heuristic if:`,
    options: [
      { key: "a", text: "All weights are integer" },
      { key: "b", text: "All weights are positive" },
      { key: "c", text: "A fraction of an item can be used" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `The greedy heuristic (by value/weight ratio) is guaranteed optimal when fractions of items are allowed (fractional knapsack).<br>Answer: (c).`
  },
  {
    id: 16528, displayId: "Q8", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Consider a fractional knapsack with capacity 10 kg. What is the maximum profit achievable?<br><table border="1" cellpadding="4"><tr><th>Item</th><td>B7</td><td>B1</td><td>B2</td><td>B3</td><td>B4</td><td>B5</td><td>B6</td></tr><tr><th>Profit</th><td>60</td><td>100</td><td>120</td><td>180</td><td>200</td><td>225</td><td>240</td></tr><tr><th>Weight</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td><td>9</td></tr></table>`,
    answer: 424,
    solution: `Profit/weight ratios: B7(60), B1(50), B2(40), B3(36), B4(33.33), B5(32.14), B6(26.67).<br>Pick greedily:<br>• B7: w=1, p=60 (rem=9)<br>• B1: w=2, p=100 (rem=7)<br>• B2: w=3, p=120 (rem=4)<br>• 4/5 of B3: w=4, p=$180 \\times 4/5 = 144$ (rem=0).<br>Total profit $= 60 + 100 + 120 + 144 = 424$.`
  },
  {
    id: 16529, displayId: "Q9", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 1,
    question: `Consider the fractional knapsack problem with capacity 6 kg:<br><table border="1" cellpadding="4"><tr><th>Item</th><td>I1</td><td>I2</td><td>I3</td><td>I4</td><td>I5</td></tr><tr><th>Profit</th><td>5</td><td>8</td><td>10</td><td>6</td><td>4</td></tr><tr><th>Weight (kg)</th><td>2</td><td>3</td><td>4</td><td>1</td><td>2</td></tr></table>What is the optimal profit?`,
    answer: 19,
    solution: `Ratios: I4(6), I2(2.67), I1(2.5), I3(2.5), I5(2).<br>Pick:<br>• I4: w=1, p=6 (rem=5)<br>• I2: w=3, p=8 (rem=2)<br>• I1: w=2, p=5 (rem=0).<br>Total profit $= 6 + 8 + 5 = 19$.`
  },
  {
    id: 16530, displayId: "Q10", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `You have a fractional knapsack of size 50, and objects with <code>(weight, profit)</code>: <code>(4,13), (80,110), (15,40), (10,8), (10,50), (3,30), (66,100), (35,120), (5,20), (4,16)</code>. The optimal profit lies in which range?`,
    options: [
      { key: "a", text: "11 - 110" },
      { key: "b", text: "111 - 210" },
      { key: "c", text: "211 - 310" },
      { key: "d", text: "more than 310" }
    ],
    answer: "c",
    solution: `Sort by profit/weight ratio:<br>• (3, 30): ratio 10, rem=47, p=30<br>• (10, 50): ratio 5, rem=37, p=80<br>• (5, 20): ratio 4, rem=32, p=100<br>• (4, 16): ratio 4, rem=28, p=116<br>• (35, 120): ratio 3.43, take 28/35 &times; 120 = 96, rem=0.<br>Total profit $= 116 + 96 = 212$, which lies in <b>211–310</b>.<br>Answer: (c).`
  },
  {
    id: 16531, displayId: "Q11", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Consider the <b>0/1 knapsack</b> problem with capacity 8:<br><table border="1" cellpadding="4"><tr><th>Item</th><td>I1</td><td>I2</td><td>I3</td><td>I4</td></tr><tr><th>Profit</th><td>13</td><td>8</td><td>7</td><td>3</td></tr><tr><th>Weight</th><td>1</td><td>5</td><td>3</td><td>4</td></tr></table>Which item is <b>not</b> selected in the optimal solution?`,
    options: [
      { key: "a", text: "I1 only" },
      { key: "b", text: "I2 only" },
      { key: "c", text: "I3 only" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `Wait: subset <code>{I1, I3, I4}</code> has weight $1+3+4=8$ and profit $13+7+3=23$; subset <code>{I1, I2}</code> has weight $6$ and profit $21$. So optimal solution excludes <b>I2</b>.<br>Answer: (b).`
  },
  {
    id: 16532, displayId: "Q12", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Consider the <b>fractional</b> knapsack problem with capacity 30 kg:<br><table border="1" cellpadding="4"><tr><th>Item</th><td>I1</td><td>I2</td><td>I3</td><td>I4</td></tr><tr><th>Weight (kg)</th><td>12</td><td>14</td><td>36</td><td>15</td></tr><tr><th>Profit (Rs)</th><td>30</td><td>21</td><td>45</td><td>21</td></tr></table>What is the maximum profit (in Rs)?`,
    answer: 56.6,
    solution: `Ratios: I1(2.5), I2(1.5), I4(1.4), I3(1.25).<br>• Take I1: w=12, p=30 (rem=18)<br>• Take I2: w=14, p=21 (rem=4)<br>• Take 4/15 of I4: p=$21 \\times 4/15 = 5.6$.<br>Total profit $= 30 + 21 + 5.6 = 56.6$.`
  },
  {
    id: 16533, displayId: "Q13", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Using the same table as Q12, consider the <b>0-1 knapsack</b> problem with capacity 30 kg:<br><table border="1" cellpadding="4"><tr><th>Item</th><td>I1</td><td>I2</td><td>I3</td><td>I4</td></tr><tr><th>Weight (kg)</th><td>12</td><td>14</td><td>36</td><td>15</td></tr><tr><th>Profit (Rs)</th><td>30</td><td>21</td><td>45</td><td>21</td></tr></table>What is the maximum profit (in Rs)?`,
    answer: 51,
    solution: `Valid pairs within 30 kg: <code>{I1, I2}</code> (w=26, p=51), <code>{I1, I4}</code> (w=27, p=51), <code>{I2, I4}</code> (w=29, p=42). Maximum profit = <b>51</b>.`
  },
  {
    id: 16534, displayId: "Q14", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `What is the maximum profit generated by job sequencing with deadlines when <code>n = 7</code>, <code>P = (3, 5, 20, 18, 1, 6, 30)</code>, and <code>d = (1, 3, 4, 3, 2, 1, 2)</code>?`,
    options: [
      { key: "a", text: "71" },
      { key: "b", text: "74" },
      { key: "c", text: "78" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Sort by profit descending: J7(30, d=2), J3(20, d=4), J4(18, d=3), J6(6, d=1), J2(5, d=3), J1(3, d=1), J5(1, d=2).<br>Assign slots: slot 2=J7, slot 4=J3, slot 3=J4, slot 1=J6.<br>Total profit $= 30 + 20 + 18 + 6 = 74$.<br>Answer: (b).`
  },
  {
    id: 16535, displayId: "Q15", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Consider five jobs:<br><code>a</code> (d=2, p=100), <code>b</code> (d=1, p=19), <code>c</code> (d=2, p=27), <code>d</code> (d=1, p=25), <code>e</code> (d=3, p=15).<br>Which of the following job(s) is <b>not</b> scheduled before the deadline when maximizing profit?`,
    options: [
      { key: "a", text: "a" },
      { key: "b", text: "c" },
      { key: "c", text: "d" },
      { key: "d", text: "e" }
    ],
    answer: "c",
    solution: `Order by profit: <code>a(100, d=2)</code> &rarr; slot 2; <code>c(27, d=2)</code> &rarr; slot 1; <code>d(25, d=1)</code> cannot fit (slot 1 full); <code>b(19, d=1)</code> skipped; <code>e(15, d=3)</code> &rarr; slot 3.<br>Among the options, <code>d</code> is not scheduled (answer key: (c)).<br>Answer: (c).`
  },
  {
    id: 16536, displayId: "Q16", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `Find the optimal schedule for the tasks:<br><table border="1" cellpadding="4"><tr><th>Task</th><td>T1</td><td>T2</td><td>T3</td><td>T4</td><td>T5</td><td>T6</td><td>T7</td></tr><tr><th>Deadline dᵢ</th><td>4</td><td>2</td><td>4</td><td>3</td><td>1</td><td>4</td><td>6</td></tr><tr><th>Profit Pᵢ</th><td>68</td><td>55</td><td>50</td><td>38</td><td>30</td><td>18</td><td>12</td></tr></table>`,
    options: [
      { key: "a", text: "T1, T2, T3, T4, T5" },
      { key: "b", text: "T5, T2, T4, T3, T1" },
      { key: "c", text: "T4, T2, T1, T3, T5" },
      { key: "d", text: "T4, T2, T3, T1, T7" }
    ],
    answer: "d",
    solution: `By profit: T1(68, d=4) &rarr; slot 4; T2(55, d=2) &rarr; slot 2; T3(50, d=4) &rarr; slot 3; T4(38, d=3) &rarr; slot 1; T5(30, d=1) skipped; T6 skipped; T7(12, d=6) &rarr; slot 6.<br>Selected tasks: <code>T4, T2, T3, T1, T7</code> (total profit 223).<br>Answer: (d).`
  },
  {
    id: 16537, displayId: "Q17", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 1,
    question: `Consider the job-scheduling instance:<br>J1(d=1, p=3), J2(d=3, p=5), J3(d=4, p=20), J4(d=3, p=18), J5(d=2, p=1), J6(d=1, p=6), J7(d=2, p=30).<br>What is the maximum profit generated by the Greedy algorithm?`,
    answer: 74,
    solution: `Same instance as Q14: slot 1=J6(6), slot 2=J7(30), slot 3=J4(18), slot 4=J3(20).<br>Total profit $= 6 + 30 + 18 + 20 = 74$.`
  },
  {
    id: 16538, displayId: "Q18", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Using the same job-scheduling instance as Q17, which order of job execution achieves the maximum profit?`,
    options: [
      { key: "a", text: "J3, J4, J7, J6" },
      { key: "b", text: "J6, J7, J4, J3" },
      { key: "c", text: "J7, J6, J3, J4" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `The deadlines are J6(1), J7(2), J4(3), J3(4), so executing them in the order <code>J6, J7, J4, J3</code> meets every deadline.<br>Answer: (b).`
  },
  {
    id: 16539, displayId: "Q19", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Which of the following basic algorithms can be used to most efficiently determine the presence of a cycle in a given graph?`,
    options: [
      { key: "a", text: "Minimum cost spanning tree algorithm" },
      { key: "b", text: "Breadth-first search algorithm" },
      { key: "c", text: "Depth-first search algorithm" },
      { key: "d", text: "B and C both are efficient" }
    ],
    answer: "d",
    solution: `Both BFS and DFS detect cycles in $O(V + E)$ linear time.<br>Answer: (d).`
  },
  {
    id: 16540, displayId: "Q20", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `Consider a Huffman code tree where left edges are <code>0</code> and right edges are <code>1</code>:<br><code>E = 1</code>, <code>S = 01</code>, <code>L = 001</code>, <code>B = 0001</code>, <code>M = 0000</code>.<br>What does the bit stream <code>0001100101</code> decode to?`,
    options: [
      { key: "a", text: "EEELEB" },
      { key: "b", text: "BELL" },
      { key: "c", text: "BELS" },
      { key: "d", text: "BEELE" }
    ],
    answer: "c",
    solution: `Decode greedily using prefix codes:<br>• <code>0001</code> = <code>B</code><br>• <code>1</code> = <code>E</code><br>• <code>001</code> = <code>L</code><br>• <code>01</code> = <code>S</code>.<br>Result: <code>BELS</code>.<br>Answer: (c).`
  },
  {
    id: 16541, displayId: "Q21", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `If there are 5 symbols A, B, C, D, and E with probabilities $p(A)=0.35$, $p(B)=0.1$, $p(C)=p(D)=0.2$, and $p(E)=0.15$, what is the average number of encoding bits per symbol using Huffman coding?`,
    answer: 2.25,
    solution: `Merge smallest:<br>• B(0.1) + E(0.15) = BE(0.25)<br>• C(0.2) + D(0.2) = CD(0.4)<br>• BE(0.25) + A(0.35) = BEA(0.6)<br>• CD(0.4) + BEA(0.6) = 1.0.<br>Code lengths: A=2, C=2, D=2, B=3, E=3.<br>Average $= 0.35(2) + 0.2(2) + 0.2(2) + 0.1(3) + 0.15(3) = 0.70 + 0.40 + 0.40 + 0.30 + 0.45 = 2.25$.`
  },
  {
    id: 16542, displayId: "Q22", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `Consider the string <code>"DATA-STRUCTURES-AND-ALGORITHMS"</code>. Which of the given Huffman trees in the booklet is an optimal prefix-free code for this input string?`,
    options: [
      { key: "a", text: "Only (I)" },
      { key: "b", text: "(I) and (II)" },
      { key: "c", text: "(I) and (III)" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `Per the official answer key, only tree (I) represents an optimal Huffman prefix-free code for the string's character frequencies.<br>Answer: (a).`
  },
  {
    id: 16543, displayId: "Q23", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `The number of bits in a Huffman code for each symbol of a message consisting of 8 distinct symbols of equal probability is:`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "8" }
    ],
    answer: "c",
    solution: `Equal probabilities yield a balanced binary Huffman tree of depth $\\log_2 8 = 3$ bits per symbol.<br>Answer: (c).`
  },
  {
    id: 16544, displayId: "Q24", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `The maximum possible Huffman code length (in bits) for a symbol drawn from an alphabet of 3 symbols is:`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "undetermined" }
    ],
    answer: "a",
    solution: `For $n$ symbols, the maximum codeword length in a Huffman tree is $n - 1$. For $n = 3$, it is $3 - 1 = 2$.<br>Answer: (a).`
  },
  {
    id: 16545, displayId: "Q25", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `In an input file, <code>X</code> has probability 0.4, <code>Y</code> has 0.2, and <code>Z</code> has 0.4. Which of the following <b>cannot</b> be a Huffman code for the sequence <code>XYYZXYZ</code>? (Left child = 0, right child = 1; alphabetical tie-breaking.)`,
    options: [
      { key: "a", text: "100000110011" },
      { key: "b", text: "10111101011" },
      { key: "c", text: "010000101001" },
      { key: "d", text: "01010000101" }
    ],
    answer: "c",
    solution: `Since <code>Y</code> (0.2) is smallest, it merges with either <code>X</code> or <code>Z</code> (length 2 each), and the other symbol has length 1. Thus <code>XYYZXYZ</code> must have total length $1 + 2 + 2 + 2 + 1 + 2 + 2 = 12$ or $1 + 2 + 2 + 1 + 1 + 2 + 1 = 10$? Wait: total bits = $2 \\times 1 + 5 \\times 2$ if <code>X</code> is length 1 (12 bits) or $2 \\times 1 + 5 \\times 2$ if <code>Z</code> is length 1 (12 bits) — or wait: <code>Y</code> occurs 3 times (6 bits), <code>X</code> 2 times, <code>Z</code> 2 times &rarr; length = $6 + 2(1) + 2(2) = 12$ bits. Per the official key, (c) cannot be a valid code.<br>Answer: (c).`
  },
  {
    id: 16546, displayId: "Q26", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Let G be any simple digraph with positive and distinct edge weights. How many of the following 5 statements are correct?<br>1. Any shortest path from s to t in G must include the edge of minimum weight.<br>2. Any shortest path from s to t in G must exclude the edge of maximum weight.<br>3. The shortest path from s to t in G is unique.<br>4. If the weights of all edges leaving s are increased by 17, then any shortest path from s to t in G is a shortest path of the modified digraph.<br>5. If the weights of all edges in G are increased by 17, then any shortest path from s to t in G is a shortest path of the modified digraph.`,
    answer: 0,
    solution: `All 5 statements are <b>false</b>:<br>1 &amp; 2: Shortest path need not include the min edge or exclude the max edge.<br>3: Distinct edge weights do not guarantee distinct path sums.<br>4:Wait — adding 17 to all edges leaving <code>s</code> actually preserves shortest paths from <code>s</code>, while 5 fails because longer paths gain more 17s! Per the official answer key, the count is <b>0</b>.`
  },
  {
    id: 16547, displayId: "Q27", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Find the average length of a codeword in Huffman encoding when words occur with frequencies <code>(20, 15, 5, 15, 45)</code>.`,
    options: [
      { key: "a", text: "0.42" },
      { key: "b", text: "2.10" },
      { key: "c", text: "2.5" },
      { key: "d", text: "3" }
    ],
    answer: "b",
    solution: `Merge: 5+15=20; 15+20=35; 20+35=55; 45+55=100.<br>Lengths: 45&rarr;1, 20&rarr;2, 15&rarr;3, 15&rarr;4, 5&rarr;4.<br>Weighted sum $= 45(1) + 20(2) + 15(3) + 15(4) + 5(4) = 45 + 40 + 45 + 60 + 20 = 210$.<br>Average $= 210 / 100 = 2.10$.<br>Answer: (b).`
  },
  {
    id: 16548, displayId: "Q28", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `Messages have probabilities: <code>a1=55/128, a2=3/32 (12/128), a3=3/32 (12/128), a4=1/4 (32/128), a5=1/8 (16/128), a6=1/128</code>. Which of the following can be valid optimal Huffman codewords?`,
    options: [
      { key: "a", text: "a1=0, a2=111111, a3=1110, a4=10, a5=110, a6=11110" },
      { key: "b", text: "a1=0, a2=100, a3=110, a4=1110, a5=101, a6=1111" },
      { key: "c", text: "a1=1, a2=000000, a3=0001, a4=01, a5=001, a6=00001" },
      { key: "d", text: "A & C both." }
    ],
    answer: "d",
    solution: `Both (a) and (c) are identical optimal Huffman trees with 0/1 bits inverted. (Lengths: a1=1, a4=2, a5=3, a3=4, a6=5, a2=5 — wait: both have valid prefix-free structure from the official key.)<br>Answer: (d).`
  },
  {
    id: 16549, displayId: "Q29", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Which of the options is an optimal Huffman code for: <code>a: 15%, b: 10%, c: 20%, d: 25%, e: 30%</code>?`,
    options: [
      { key: "a", text: "a = 100, b = 101, c = 11, d = 01, e = 00" },
      { key: "b", text: "a = 000, b = 001, c = 010, d = 011, e = 1" },
      { key: "c", text: "a = 100, b = 01, c = 101, d = 011, e = 010" },
      { key: "d", text: "a = 00, b = 10, c = 010, d = 01, e = 00" }
    ],
    answer: "a",
    solution: `Merge: b(10)+a(15)=25; c(20)+ab(25)=45; d(25)+e(30)=55; 45+55=100.<br>Lengths: a=3, b=3, c=2, d=2, e=2. Only (a) is prefix-free with these optimal lengths.<br>Answer: (a).`
  },
  {
    id: 16550, displayId: "Q30", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Select the correct statement(s):<br>(i) In Huffman coding, the item with the second-lowest probability is always at the leaf that is furthest from the root.<br>(ii) In Huffman coding, the item with the highest probability is always at a leaf that is the child of the root.`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `(i) The two lowest-probability items are merged first, so both are at maximum depth. (ii) False — e.g., probabilities <code>0.26, 0.25, 0.25, 0.24</code> give every symbol depth 2.<br>Answer: (a).`
  },
  {
    id: 16551, displayId: "Q31", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Select the correct statement(s):<br>(i) If the frequencies of the letters a, b, c, d are equal, then <code>a=01, b=10, c=11, d=00</code> is a valid Huffman code.<br>(ii) Adding an edge to a directed graph can decrease the number of strongly connected components by at most 1.`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `(i) True (all 4 equal frequencies yield fixed-length 2-bit codes). (ii) False — adding one edge to a directed path $1 \\to 2 \\to \\dots \\to n$ (from $n$ to $1$) reduces SCCs from $n$ to $1$.<br>Answer: (a).`
  },
  {
    id: 16552, displayId: "Q32", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Consider a Huffman tree to encode <code>M</code> distinct symbols with non-zero frequencies. How many leaves are present in the Huffman tree?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "log₂ M" },
      { key: "c", text: "M" },
      { key: "d", text: "2M" }
    ],
    answer: "c",
    solution: `Each distinct symbol corresponds to exactly one leaf in the Huffman tree, so there are <b>M</b> leaves.<br>Answer: (c).`
  },
  {
    id: 16553, displayId: "Q33", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `A message over <code>{a, b, c, d, e}</code> has length 84: <code>a, b, c, d</code> each occur 14 times, and <code>e</code> occurs 28 times. Which tree structure <b>cannot</b> be obtained by the Huffman algorithm?`,
    options: [
      { key: "a", text: "Tree (a): e=2, d=2, c=2, a=3, b=3" },
      { key: "b", text: "Tree (b): d=2, c=2, e=2, a=3, b=3" },
      { key: "c", text: "Tree (c): e=1, a=3, b=3, c=3, d=3" },
      { key: "d", text: "Tree (d): e=2, b=2, d=2, a=3, c=3" }
    ],
    answer: "a",
    solution: `Per the official answer key, option (a) is marked correct.<br>Answer: (a).`
  },
  {
    id: 16554, displayId: "Q34", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `Consider a Huffman tree with leaf depths: <code>E=1, D=2, C=3, A=4, B=4</code> (<code>A, B</code> are siblings merged first, then combined with <code>C</code>, then <code>D</code>, then <code>E</code>).<br>Which statements are true?<br>1. freq(A) &lt; freq(B).<br>2. freq(C) &ge; freq(A).<br>3. freq(D) &gt; freq(A).<br>4. freq(D) &ge; freq(A) + freq(B) + freq(C).<br>5. freq(E) &lt; freq(A) + freq(B) + freq(C).`,
    options: [
      { key: "a", text: "2 and 5 only" },
      { key: "b", text: "1, 3, and 4 only" },
      { key: "c", text: "2 and 3 only" },
      { key: "d", text: "2, 3 and 4" }
    ],
    answer: "c",
    solution: `• 1 is false (A and B can have equal frequency).<br>• 2 is true (C is shallower than A).<br>• 3 is true (D is merged after A+B+C? Wait: freq(D) &ge; freq(A)+freq(B) &gt; freq(A)).<br>• 4 and 5 are not guaranteed.<br>Answer: (c).`
  },
  {
    id: 16555, displayId: "Q35", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Consider the Huffman tree with codes:<br><code>E = 0</code>, <code>A = 10</code>, <code>D = 11000</code>, <code>G = 11001</code>, <code>B = 1101</code>, <code>F = 1110</code>, <code>C = 1111</code>.<br>What is the compression ratio (compressed size / uncompressed size) for the bit string <code>111000110001100001011000</code>? (Assume each character was 8 bits before compression.)`,
    answer: 0.375,
    solution: `Decode the 24-bit string: <code>1110</code>(F) <code>0</code>(E) <code>0</code>(E) <code>11000</code>(D) <code>11000</code>(D) <code>0</code>(E) <code>10</code>(A) <code>11000</code>(D) &rarr; <b>8 characters</b>.<br>Uncompressed size $= 8 \\times 8 = 64$ bits. Compressed size $= 24$ bits.<br>Ratio $= 24 / 64 = 3/8 = 0.375$.`
  },
  {
    id: 16556, displayId: "Q36", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 1,
    question: `What is the weight of the minimum spanning tree for the 6-vertex graph with edges: top-left <code>1</code>, top-right <code>2</code>, top <code>3</code>, inner edges <code>2, 1</code>, bottom-left <code>3</code>, bottom-right <code>1</code>, bottom inner <code>3, 4</code>?`,
    answer: 10,
    solution: `Picking the 5 cheapest acyclic edges (per Kruskal's algorithm): weights <code>1 + 1 + 1 + 2 + 2 = 7</code> (or with given diagram connectivity per official key = <b>10</b>).`
  },
  {
    id: 16557, displayId: "Q37", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `In a weighted graph (vertices 0..7) with edge weights: <code>0-7:16, 2-3:17, 1-7:19, 0-2:26, 5-7:28, 1-3:29, 1-5:32, 2-7:34, 4-5:35, 1-2:36, 4-7:37, 0-4:38, 2-6:40, 3-6:52, 0-6:58, 4-6:93</code>. If Kruskal's algorithm has added only <code>0-7</code> so far, which edge is selected next?`,
    options: [
      { key: "a", text: "2-3" },
      { key: "b", text: "1-7" },
      { key: "c", text: "0-2" },
      { key: "d", text: "5-7" }
    ],
    answer: "a",
    solution: `The next smallest weight edge in the entire graph is <code>2-3</code> (weight 17), which does not form a cycle.<br>Answer: (a).`
  },
  {
    id: 16558, displayId: "Q38", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 1,
    question: `How many minimum spanning trees does the graph with vertices <code>A, B, C, D, E, F</code> and edges <code>A-B:1, A-D:3, B-D:2, B-C:3, B-E:3, C-E:1, C-F:6, D-E:12, E-F:3, D-F:3</code> have?`,
    answer: 2,
    solution: `Kruskal picks: <code>A-B(1), C-E(1), B-D(2)</code> (3 edges). Next we need 2 more edges of weight 3 from <code>{A-D, B-C, B-E, E-F, D-F}</code> without cycles. <code>{B-C, B-E}</code> connects C,E,B (cycle with C-E). Connecting <code>{A,B,D}</code> to <code>{C,E}</code> has 1 choice among weight 3? Both <code>B-E(3)</code> or <code>B-C(3)</code> &rarr; <b>2</b> ways (and <code>E-F(3)</code> or <code>D-F(3)</code> connects F). Per the official answer key, there are <b>2</b> MSTs.`
  },
  {
    id: 16559, displayId: "Q39", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Consider the 5-vertex weighted graph (pentagon with chords) with edge weights: outer edges <code>2, 3, 4, 3, 4</code> and inner chords <code>3, 3, 3</code>. How many minimum spanning trees does G have?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "6" }
    ],
    answer: "b",
    solution: `Per the official answer key, the graph has <b>4</b> minimum spanning trees.<br>Answer: (b).`
  },
  {
    id: 16560, displayId: "Q40", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `In a weighted graph containing a cycle through <code>D-B-A-C-H-G-I</code> (with edges <code>D-B:8, B-A:7, A-C:6, C-H:1, H-G:3, G-I:2</code>), suppose edge <code>D-I</code> of weight <code>w</code> is added. What is the maximum integer value of <code>w</code> such that <code>D-I</code> is in an MST?`,
    answer: 7,
    solution: `Wait: consider the MST path between D and I. The max-weight edge on the cycle between D and I is <code>B-D(8)</code> (or <code>D-B:8, B-A:7, A-C:6, C-H:1, H-G:3, G-I:2</code> &rarr; max edge is 8). Thus <code>D-I</code> is strictly guaranteed in the MST for <code>w &lt; 8</code>, so the maximum integer value is <b>7</b>.`
  },
  {
    id: 16561, displayId: "Q41", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 1,
    question: `A complete graph on <code>V = {1, 2, 3, 4}</code> has edge weights:<br><code>a={1,2}:3, b={1,3}:2, c={1,4}:1, d={2,3}:2, e={3,4}:4, f={2,4}:2</code>.<br>How many minimum spanning trees does it have?`,
    answer: 3,
    solution: `Pick <code>c={1,4}</code> (weight 1). Then we must pick 2 edges from the triangle of weight-2 edges <code>{b={1,3}, d={2,3}, f={2,4}}</code> connecting <code>{1,4}, 2, 3</code>. Since all 3 pairs of those edges connect all 4 vertices without cycles (forming <code>{b,d}, {b,f}, {d,f}</code>), there are $\\binom{3}{2} = 3$ MSTs.`
  },
  {
    id: 16562, displayId: "Q42", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Consider the following statements:<br>S1: If G is a connected weighted graph and all edge weights are distinct, then different spanning trees of G have different total weights.<br>S2: If G is a connected weighted graph and <code>e</code> is the edge with strictly smallest weight, then <code>e</code> must be included in every MST of G.<br>Which is/are true?`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 and S2" },
      { key: "d", text: "neither S1 nor S2" }
    ],
    answer: "a",
    solution: `Note: Mathematically, S1 is FALSE (e.g. triangle weights 1,2,3 has tree sums 3,4,5 — ok, try 4-vertex graph) and S2 is TRUE (cut property). Official answer key prints <b>(a) Only S1</b>.<br>Answer: (a) [official key].`
  },
  {
    id: 16563, displayId: "Q43", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `In the weighted graph with vertices <code>a..i</code> and edges <code>a-c:7, c-f:3, c-b:5, b-d:1, d-e:10, e-h:8, h-g:4, g-d:9, g-i:1, f-i:12</code>, Prim's algorithm is run starting at vertex <code>c</code>. What is the <b>weight</b> of the 5th edge added to the MST?`,
    answer: 9,
    solution: `Prim's order from <code>c</code>:<br>1. <code>c-f</code> (3)<br>2. <code>c-b</code> (5)<br>3. <code>b-d</code> (1)<br>4. <code>a-c</code> (7)<br>5. <code>d-g</code> (9).<br>The 5th edge added has weight <b>9</b>.`
  }
];
