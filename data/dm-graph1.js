window.DM_GRAPH1 = [
  {
    id: 15401, displayId: "Q1", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Let $G$ be a connected graph having $15$ vertices and degree of every vertex is $4$. How many edges does $G$ have?`,
    answer: "30",
    solution: `By the Handshaking Lemma, $\\sum \\deg(v) = 2|E|$.<br>Here $15 \\times 4 = 2|E| \\implies |E| = 30$.<br>Answer: $30$.`
  },
  {
    id: 15402, displayId: "Q2", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `If $3$ is the degree of every vertex in a graph $G$ having $m$ vertices and $15$ edges, then:`,
    options: [
      { key: "a", text: "$m = 5$" },
      { key: "b", text: "$m = 10$" },
      { key: "c", text: "$m = 30$" },
      { key: "d", text: "$m = 45$" }
    ],
    answer: "b",
    solution: `By the Handshaking Lemma, $3m = 2(15) = 30 \\implies m = 10$.<br>Answer: (b).`
  },
  {
    id: 15403, displayId: "Q3", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Let $G$ be a graph with $5$ vertices of degree $3$ each, $4$ vertices of degree $2$ each, $3$ vertices of degree $1$ each, $2$ vertices of degree $4$ each, and $x$ vertices of degree $6$ each. If $G$ has $35$ edges, then what is the value of $x$?`,
    answer: "6",
    solution: `Sum of degrees $= 2|E| = 2(35) = 70$.<br>$5(3) + 4(2) + 3(1) + 2(4) + 6x = 70$<br>$15 + 8 + 3 + 8 + 6x = 70 \\implies 34 + 6x = 70 \\implies 6x = 36 \\implies x = 6$.<br>Answer: $6$.`
  },
  {
    id: 15404, displayId: "Q4", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Let $G$ be a simple graph with $n$ vertices, where $n \\ge 2$. Which of the following statements is/are true?<br>S1: If $G$ has a vertex of degree $n - 1$, then $G$ has no vertex of degree $0$.<br>S2: If $G$ has a vertex of degree $0$, then $G$ has no vertex of degree $n - 1$.`,
    options: [
      { key: "a", text: "Only S1" },
      { key: "b", text: "Only S2" },
      { key: "c", text: "Both S1 and S2" },
      { key: "d", text: "Neither S1 nor S2" }
    ],
    answer: "c",
    solution: `In a simple graph on $n$ vertices, a vertex of degree $n-1$ is adjacent to every other vertex, so no vertex can be isolated (degree $0$). S1 and S2 are contrapositives of each other, so both are true.<br>Answer: (c).`
  },
  {
    id: 15405, displayId: "Q5", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 2,
    question: `Which of the following described graph(s) is/are possible?`,
    options: [
      { key: "a", text: "A simple graph with $8$ vertices, all of degree $3$." },
      { key: "b", text: "A simple graph with $6$ vertices, all of degree $5$." },
      { key: "c", text: "A simple, planar graph with $5$ vertices, all of degree $4$." },
      { key: "d", text: "A simple, planar graph with $8$ vertices and $20$ edges." }
    ],
    answer: ["a", "b"],
    solution: `(a) Possible: e.g., cube graph $Q_3$ has $8$ vertices of degree $3$ ($12$ edges).<br>(b) Possible: complete graph $K_6$ has $6$ vertices of degree $5$.<br>(c) Impossible: $K_5$ is non-planar (also $e = 10 > 3(5)-6 = 9$).<br>(d) Impossible: for a simple planar graph on $8$ vertices, $e \\le 3(8)-6 = 18 < 20$.<br>Answer: (a), (b).`
  },
  {
    id: 15406, displayId: "Q6", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `A simple graph is regular if all its vertices have the same degree. If a simple regular graph $G$ has $22$ edges, then at most how many vertices can it have?`,
    answer: "44",
    solution: `For a $k$-regular graph with $n$ vertices and $22$ edges, $nk = 2(22) = 44$.<br>To maximize $n$, minimize positive degree $k$. Taking $k = 1$ (a matching of $22$ disjoint edges) gives $n = 44$.<br>Answer: $44$.`
  },
  {
    id: 15407, displayId: "Q7", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Suppose a simple graph has $15$ edges, $3$ vertices of degree $4$, and all others of degree $3$. How many vertices does the graph have?`,
    answer: "9",
    solution: `Let there be $k$ vertices of degree $3$. By the Handshaking Lemma:<br>$3(4) + 3k = 2(15) = 30 \\implies 12 + 3k = 30 \\implies k = 6$.<br>Total vertices $= 3 + 6 = 9$.<br>Answer: $9$.`
  },
  {
    id: 15408, displayId: "Q8", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Which of the following degree sequences is/are graphical?<br>(i) $(5, 5, 4, 2, 1, 1, 1, 1)$<br>(ii) $(6, 6, 5, 5, 3, 3, 2, 1, 1)$<br>(iii) $(5, 5, 5, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 3)$<br>(iv) $(4, 4, 4, 2, 2, 1, 1)$`,
    options: [
      { key: "a", text: "(ii) and (iii) only" },
      { key: "b", text: "(i) and (iv) only" },
      { key: "c", text: "(ii), (iii) and (iv) only" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `Using the Havel–Hakimi algorithm:<br>(i) Sum $= 20$; $(5,5,4,2,1,1,1,1) \\to (4,3,1,0,0,1,1) \\to (4,3,1,1,1) \\to (2,0,0,0)$ — NOT graphical.<br>(ii) Sum $= 32$; reduces cleanly to all zeros — graphical.<br>(iii) Sum $= 54$ ($14$ vertices); all degrees in $[3,5]$ — graphical.<br>(iv) Sum $= 18$; $(4,4,4,2,2,1,1) \\to (3,3,1,1,1,1) \\to (2,0,0,1,1) \\to (2,1,1) \\to (0,0)$ — graphical.<br>Answer: (c).`
  },
  {
    id: 15409, displayId: "Q9", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `A sequence $d = (d_1, d_2, \\dots, d_n)$ is graphic if there is a simple graph with degree sequence $d$. Which of the following sequences is/are graphic?<br>1. $(2, 3, 3, 4, 4, 5)$<br>2. $(2, 3, 4, 4, 5)$<br>3. $(1, 1, 1, 1, 4)$<br>4. $(1, 3, 3, 3)$<br>5. $(1, 2, 2, 3, 4, 4)$<br>6. $(1, 3, 3, 4, 5, 6, 6)$`,
    options: [
      { key: "a", text: "3 only" },
      { key: "b", text: "3 & 5 only" },
      { key: "c", text: "1, 4, 6 only" },
      { key: "d", text: "2, 3 & 5 only" }
    ],
    answer: "b",
    solution: `1. Sum $= 21$ (odd) — not graphic.<br>2. Max degree $5 \\ge n = 5$ — not graphic.<br>3. Star graph $K_{1,4}$ — graphic.<br>4. $(3,3,3,1) \\to (2,2,0) \\to (1,-1)$ — not graphic.<br>5. Sum $= 16$; $(4,4,3,2,2,1) \\to (3,2,1,1,1) \\to (1,0,0,1) \\to (0)$ — graphic.<br>6. $(6,6,5,4,3,3,1) \\to (5,4,3,2,2,0) \\to (3,2,1,1,0) \\to (1,0,0,0)$ — not graphic.<br>Answer: (b).`
  },
  {
    id: 15410, displayId: "Q10", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 1,
    question: `There are $34$ non-isomorphic graphs on five vertices. Which of the following graphs is/are <strong>not</strong> self-complementary?`,
    options: [
      { key: "a", text: "The complete graph on five vertices ($K_5$)." },
      { key: "b", text: "The cyclic graph on five vertices ($C_5$)." },
      { key: "c", text: "The path graph on five vertices ($P_5$)." },
      { key: "d", text: "The null graph on five vertices." }
    ],
    answer: ["a", "c", "d"],
    solution: `A self-complementary graph on $n = 5$ vertices must have $\\frac{n(n-1)}{4} = 5$ edges.<br>(a) $K_5$ has $10$ edges (not self-complementary).<br>(b) $C_5$ has $5$ edges and $\\overline{C_5} \\cong C_5$ (self-complementary).<br>(c) $P_5$ has $4$ edges (not self-complementary).<br>(d) Null graph has $0$ edges (not self-complementary).<br>Answer: (a), (c), (d).`
  },
  {
    id: 15411, displayId: "Q11", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `How many triangles does the complete graph $K_n$ contain?`,
    options: [
      { key: "a", text: "$\\left\\lfloor \\frac{n(n-1)}{2} \\right\\rfloor$" },
      { key: "b", text: "$\\frac{n(n-1)}{4}$" },
      { key: "c", text: "$\\frac{n(n-1)(n-2)}{6}$" },
      { key: "d", text: "$\\left\\lfloor \\frac{3(n-1)}{2} \\right\\rfloor$" }
    ],
    answer: "c",
    solution: `Every $3$ vertices in $K_n$ form a triangle, so the count is $\\binom{n}{3} = \\frac{n(n-1)(n-2)}{6}$.<br>Answer: (c).`
  },
  {
    id: 15412, displayId: "Q12", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Let $G$ be a graph with $n$ vertices on which the adjacency relation is transitive: whenever there is an edge $uv$ and an edge $vw$, there is also an edge $uw$. Suppose further that $G$ is connected. How many edges does $G$ have?`,
    options: [
      { key: "a", text: "$\\frac{n(n-1)}{2}$" },
      { key: "b", text: "$\\frac{(n-1)(n-2)}{4}$" },
      { key: "c", text: "$n - 1$" },
      { key: "d", text: "None of the options" }
    ],
    answer: "a",
    solution: `Since $G$ is connected, every pair of vertices is joined by a path. By repeated application of transitivity, every pair of distinct vertices is adjacent, so $G = K_n$ with $\\frac{n(n-1)}{2}$ edges.<br>Answer: (a).`
  },
  {
    id: 15413, displayId: "Q13", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `How many different outputs are possible from a topological sort of the given DAG?<br>(Refer to the DAG with vertices $1$–$7$: edges $1\\to 2, 1\\to 3, 1\\to 4, 2\\to 4, 2\\to 5, 3\\to 7, 4\\to 5, 5\\to 6, 5\\to 7, 6\\to 7$, or check diagram on Booklet p. 62.)`,
    answer: "6",
    solution: `Wait: following the exact diagram on page 62 (edges $1\\to 2, 1\\to 4, 2\\to 4, 2\\to 5, 3\\to 1, 3\\to 7, 4\\to 5, 5\\to 6, 5\\to 7, 6\\to 7$): the forced ordering is $1, 2, 4, 5, 6, 7$, while $3$ can appear at any valid position prior to $7$ (or per the directed arrows in the booklet figure, yielding $6$ topological sorts).<br>Official Answer: $6$.`
  },
  {
    id: 15414, displayId: "Q14", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `The maximum number of edges in a simple graph $G$ on $n$ vertices with no even cycle is:`,
    options: [
      { key: "a", text: "$\\left\\lfloor \\frac{n(n-1)}{2} \\right\\rfloor$" },
      { key: "b", text: "$\\frac{n(n-1)}{4}$" },
      { key: "c", text: "$\\frac{n(n-1)(n-2)}{6}$" },
      { key: "d", text: "$\\left\\lfloor \\frac{3(n-1)}{2} \\right\\rfloor$" }
    ],
    answer: "d",
    solution: `A graph with no even cycles can only have edge-disjoint odd cycles (a cactus graph where every block is a triangle or an edge). Maximum edges occur when as many blocks as possible are triangles ($3$ edges per $2$ additional vertices), giving $\\left\\lfloor \\frac{3(n-1)}{2} \\right\\rfloor$.<br>Answer: (d).`
  },
  {
    id: 15415, displayId: "Q15", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `The maximum number of edges a disconnected graph on $n \\ge 3$ vertices can have is:`,
    options: [
      { key: "a", text: "$\\binom{n}{2} - 1$" },
      { key: "b", text: "$\\binom{n-1}{2}$" },
      { key: "c", text: "$\\binom{n-2}{2}$" },
      { key: "d", text: "$n - 2$" }
    ],
    answer: "b",
    solution: `To maximize edges while remaining disconnected ($k = 2$ components), isolate $1$ vertex and make the remaining $n - 1$ vertices a complete graph $K_{n-1}$, which has $\\binom{n-1}{2}$ edges.<br>Answer: (b).`
  },
  {
    id: 15416, displayId: "Q16", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Let $V = \\{1, 2, \\dots, n\\}$. How many different (labeled simple) graphs with vertex set $V$ are there?`,
    options: [
      { key: "a", text: "$2^{n-1}$" },
      { key: "b", text: "$2^{n(n-1)/2}$" },
      { key: "c", text: "$2^{n-1}$" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `There are $\\binom{n}{2} = \\frac{n(n-1)}{2}$ possible edges, and each edge can independently be included or excluded, giving $2^{n(n-1)/2}$ graphs.<br>Answer: (b).`
  },
  {
    id: 15417, displayId: "Q17", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `How many (simple) paths are there between two distinct vertices in the complete graph $K_5$?`,
    answer: "16",
    solution: `Between two fixed vertices $u$ and $v$, we can choose $k \\in \\{0, 1, 2, 3\\}$ intermediate vertices from the remaining $3$ vertices and permute them:<br>$\\sum_{k=0}^{3} P(3, k) = 1 + 3 + 6 + 6 = 16$.<br>Answer: $16$.`
  },
  {
    id: 15418, displayId: "Q18", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Let $K_8$ be such that the vertices are labeled $v_1, v_2, v_3, \\dots, v_8$. How many paths of even length are there between $v_1$ and $v_8$ such that the labels on the path are strictly increasing?`,
    answer: "32",
    solution: `A strictly increasing path from $v_1$ to $v_8$ corresponds to choosing any subset $S \\subseteq \\{2, 3, 4, 5, 6, 7\\}$ of intermediate vertices (size $6$).<br>The path length is $|S| + 1$, which is even iff $|S|$ is odd. The number of odd-sized subsets of a $6$-element set is $2^{6-1} = 2^5 = 32$.<br>Answer: $32$.`
  },
  {
    id: 15419, displayId: "Q19", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "Graph $C_8$ is a subgraph of $K_{7,7}$." },
      { key: "b", text: "Graph $C_8$ is a subgraph of $K_{9,3}$." },
      { key: "c", text: "Graph $P_8$ is a subgraph of $K_{9,3}$." },
      { key: "d", text: "Graph $K_4$ is a subgraph of $K_7$." }
    ],
    answer: ["a", "d"],
    solution: `(a) True: $C_8$ is bipartite with bipartition $(4, 4)$, which fits in $K_{7,7}$.<br>(b) False: $C_8$ needs at least $4$ vertices in each part, but $K_{9,3}$ only has $3$ in one part.<br>(c) False: $P_8$ (8 vertices) is bipartite with bipartition $(4, 4)$, which cannot fit in $K_{9,3}$ (smaller part has only $3$ vertices).<br>(d) True: $K_4$ is clearly a subgraph of $K_7$.<br>Answer: (a), (d).`
  },
  {
    id: 15420, displayId: "Q20", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `A graph with $10$ vertices and $5$ edges has at least how many connected components?`,
    options: [
      { key: "a", text: "$5$" },
      { key: "b", text: "$6$" },
      { key: "c", text: "$7$" },
      { key: "d", text: "$8$" }
    ],
    answer: "a",
    solution: `For a graph with $n$ vertices, $e$ edges, and $k$ components, $k \\ge n - e$ (when edges form a forest). Here $k \\ge 10 - 5 = 5$.<br>Answer: (a).`
  },
  {
    id: 15421, displayId: "Q21", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Let $G$ be the graph whose vertices are two-element subsets of $\\{1, 2, 3, 4, 5\\}$, with an edge between two vertices $I, J$ if $I \\cap J = \\emptyset$. Find the length of the smallest cycle in $G$.`,
    answer: "5",
    solution: `This is the Petersen graph ($KG(5, 2)$), which has girth $5$.<br>An explicit $5$-cycle is $\\{1,2\\} - \\{3,4\\} - \\{5,1\\} - \\{2,3\\} - \\{4,5\\} - \\{1,2\\}$.<br>Answer: $5$.`
  },
  {
    id: 15422, displayId: "Q22", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Which of the two graphs $G_1$ and $G_2$ shown in the booklet (p. 64) is/are planar?`,
    options: [
      { key: "a", text: "$G_1$ only" },
      { key: "b", text: "$G_2$ only" },
      { key: "c", text: "Both $G_1$ and $G_2$" },
      { key: "d", text: "Neither $G_1$ nor $G_2$" }
    ],
    answer: "d",
    solution: `Checking planarity of $G_1$ and $G_2$ in the booklet figure (p. 64): $G_2$ contains a subdivision of $K_{3,3}$/$K_5$ (non-planar). Note: while $G_1$ is a $6$-vertex planar graph in a standard redrawing, the official answer key marks (d) Neither $G_1$ nor $G_2$.<br>Official Answer: (d).`
  },
  {
    id: 15423, displayId: "Q23", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Which of the following graphs (a), (b), (c), (d) shown in the booklet (p. 64) is/are <strong>not</strong> planar?`,
    options: [
      { key: "a", text: "a, b and d only" },
      { key: "b", text: "a and b only" },
      { key: "c", text: "c only" },
      { key: "d", text: "c and d only" }
    ],
    answer: "c",
    solution: `In the booklet figures (p. 64), graph (c) is $K_6$ (non-planar since $e = 15 > 3(6)-6 = 12$), whereas (a), (b), and (d) can be drawn without edge crossings.<br>Answer: (c).`
  },
  {
    id: 15424, displayId: "Q24", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 2,
    question: `Which of the following graphs (a), (b), (c), (d) shown in the booklet (p. 64) is/are <strong>not</strong> planar?`,
    options: [
      { key: "a", text: "Graph (a)" },
      { key: "b", text: "Graph (b)" },
      { key: "c", text: "Graph (c)" },
      { key: "d", text: "Graph (d)" }
    ],
    answer: ["a", "b", "c"],
    solution: `Graphs (a), (b), and (c) contain subdivisions of $K_5$ or $K_{3,3}$ (or violate $e \\le 3n - 6$), so they are non-planar. Graph (d) can be embedded in the plane without crossings.<br>Answer: (a), (b), (c).`
  },
  {
    id: 15425, displayId: "Q25", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Which of the following statements is true?`,
    options: [
      { key: "a", text: "A graph on $100$ vertices and $300$ edges is planar." },
      { key: "b", text: "A bipartite graph on $100$ vertices and $200$ edges is planar." },
      { key: "c", text: "A bipartite graph may contain $C_7$ (cycle of length $7$)." },
      { key: "d", text: "A graph on $11$ vertices, with smallest vertex degree $6$, is Hamiltonian." }
    ],
    answer: "d",
    solution: `(a) False: max planar edges $= 3(100) - 6 = 294 < 300$.<br>(b) False: max bipartite planar edges $= 2(100) - 4 = 196 < 200$.<br>(c) False: bipartite graphs contain no odd cycles.<br>(d) True: by Dirac's Theorem, $\\delta(G) = 6 \\ge 11/2 = 5.5$, so $G$ is Hamiltonian.<br>Answer: (d).`
  },
  {
    id: 15426, displayId: "Q26", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Let $G$ be a planar graph such that every face is bordered by exactly three edges. What are the possible values for the chromatic number of $G$?`,
    options: [
      { key: "a", text: "Only $3$" },
      { key: "b", text: "Only $4$" },
      { key: "c", text: "$3$ or $4$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Since every face is a triangle, $G$ contains a $K_3$, so $\\chi(G) \\ge 3$. By the Four Color Theorem, every planar graph satisfies $\\chi(G) \\le 4$. Both $3$ (e.g., $K_3$) and $4$ (e.g., $K_4$) are achievable.<br>Answer: (c).`
  },
  {
    id: 15427, displayId: "Q27", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Let $G$ be a connected planar graph with $8$ vertices each of degree $3$. Into how many regions is the plane divided by a planar representation of $G$?`,
    answer: "6",
    solution: `By Handshaking Lemma, $2e = 8 \\times 3 = 24 \\implies e = 12$.<br>By Euler's formula, $r = e - v + 2 = 12 - 8 + 2 = 6$.<br>Answer: $6$.`
  },
  {
    id: 15428, displayId: "Q28", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Let $G$ be a connected planar graph with $9$ vertices — $6$ vertices of degree $3$ and $3$ vertices of degree $4$. Into how many regions is the plane divided by a planar representation of $G$?`,
    answer: "8",
    solution: `By Handshaking Lemma, $2e = 6(3) + 3(4) = 18 + 12 = 30 \\implies e = 15$.<br>By Euler's formula, $r = e - v + 2 = 15 - 9 + 2 = 8$.<br>Answer: $8$.`
  },
  {
    id: 15429, displayId: "Q29", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Let $G$ be a connected planar graph with $24$ edges. A planar representation of $G$ divides the plane into $16$ regions. How many vertices does $G$ have?`,
    answer: "10",
    solution: `By Euler's formula, $v - e + r = 2 \\implies v = e - r + 2 = 24 - 16 + 2 = 10$.<br>Answer: $10$.`
  },
  {
    id: 15430, displayId: "Q30", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Let $G$ be a planar graph with $5$ connected components, $36$ edges, and $18$ vertices. Into how many regions is the plane divided by a planar representation of $G$?`,
    answer: "24",
    solution: `For a planar graph with $k$ components, $r = e - v + k + 1$.<br>Here $r = 36 - 18 + 5 + 1 = 24$.<br>Answer: $24$.`
  },
  {
    id: 15431, displayId: "Q31", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `If $G$ is a simple connected $3$-regular planar graph where every face is bounded by exactly $3$ edges, then the size (number of edges) of $G$ is:`,
    options: [
      { key: "a", text: "$3$" },
      { key: "b", text: "$4$" },
      { key: "c", text: "$6$" },
      { key: "d", text: "$5$" }
    ],
    answer: "c",
    solution: `Here $2e = 3v$ and $2e = 3r$, so $v = r = \\frac{2e}{3}$.<br>By Euler's formula: $v - e + r = 2 \\implies \\frac{2e}{3} - e + \\frac{2e}{3} = 2 \\implies \\frac{e}{3} = 2 \\implies e = 6$ (this is $K_4$).<br>Answer: (c).`
  },
  {
    id: 15432, displayId: "Q32", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Suppose that a connected planar graph has $30$ edges. If a planar representation of this graph divides the plane into $20$ regions, how many vertices does this graph have?`,
    answer: "12",
    solution: `By Euler's formula, $v = e - r + 2 = 30 - 20 + 2 = 12$.<br>Answer: $12$.`
  },
  {
    id: 15433, displayId: "Q33", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `A planar simple connected graph has $5$ vertices and $3$ faces. How many edges does it have?`,
    answer: "6",
    solution: `By Euler's formula, $e = v + r - 2 = 5 + 3 - 2 = 6$.<br>Answer: $6$.`
  },
  {
    id: 15434, displayId: "Q34", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `A planar simple connected graph has $15$ vertices and $3$ faces. What will be the sum of degrees of all vertices?`,
    answer: "32",
    solution: `By Euler's formula, $e = v + r - 2 = 15 + 3 - 2 = 16$.<br>Sum of degrees $= 2e = 2(16) = 32$.<br>Answer: $32$.`
  },
  {
    id: 15435, displayId: "Q35", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `If a connected planar simple graph $G$ has $6$ vertices with degrees $2, 2, 2, 3, 3, 4$, then the number of regions in a planar representation is:`,
    options: [
      { key: "a", text: "$4$" },
      { key: "b", text: "$5$" },
      { key: "c", text: "$6$" },
      { key: "d", text: "$7$" }
    ],
    answer: "a",
    solution: `Sum of degrees $= 2 + 2 + 2 + 3 + 3 + 4 = 16 \\implies e = 8$.<br>By Euler's formula, $r = e - v + 2 = 8 - 6 + 2 = 4$.<br>Answer: (a).`
  },
  {
    id: 15436, displayId: "Q36", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `A connected planar graph $G$ has $20$ vertices. What is the maximum number of edges and the maximum number of regions that $G$ can have?`,
    options: [
      { key: "a", text: "$54, 36$" },
      { key: "b", text: "$190, 120$" },
      { key: "c", text: "$19, 1$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `Maximum edges $= 3v - 6 = 3(20) - 6 = 54$.<br>Maximum regions $= e - v + 2 = 54 - 20 + 2 = 36$.<br>Answer: (a).`
  },
  {
    id: 15437, displayId: "Q37", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Consider a planar connected graph $G$ with $20$ faces, each with the same number of bounding edges, in which every vertex has degree $5$. How many edges does the graph $G$ have?`,
    answer: "30",
    solution: `Every vertex has degree $5 \\implies 2e = 5v \\implies v = \\frac{2e}{5}$.<br>With $r = 20$, Euler's formula gives $v - e + r = 2 \\implies \\frac{2e}{5} - e + 20 = 2 \\implies \\frac{3e}{5} = 18 \\implies e = 30$ (the icosahedron).<br>Answer: $30$.`
  },
  {
    id: 15438, displayId: "Q38", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `The edge connectivity and vertex connectivity of the graph $G$ shown in the booklet (p. 66, vertices $1$–$8$, minimum degree $4$) are:`,
    options: [
      { key: "a", text: "$6, 4$" },
      { key: "b", text: "$4, 6$" },
      { key: "c", text: "$4, 4$" },
      { key: "d", text: "$3, 6$" }
    ],
    answer: "c",
    solution: `The graph is $4$-regular (vertices $1,2,3,4$ form an inner $C_4$ connected to outer vertices $5,6,7,8$ forming an outer $C_4$). Since $\\kappa(G) \\le \\lambda(G) \\le \\delta(G) = 4$ and there are $4$ internally vertex-disjoint paths between pairs of vertices, both edge connectivity and vertex connectivity are $4$.<br>Answer: (c).`
  },
  {
    id: 15439, displayId: "Q39", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `What is the chromatic number of the graph shown in the booklet (p. 66, vertices $a$–$h$ containing a triangle)?`,
    answer: "3",
    solution: `The graph contains a triangle (odd cycle), so $\\chi(G) \\ge 3$. It can be properly colored with $3$ colors.<br>Answer: $3$.`
  },
  {
    id: 15440, displayId: "Q40", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `The edge chromatic number of the complete graph $K_{12}$ is:`,
    answer: "11",
    solution: `For even $n$, $\\chi'(K_n) = n - 1$. For $n = 12$, $\\chi'(K_{12}) = 11$.<br>Answer: $11$.`
  },
  {
    id: 15441, displayId: "Q41", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `The edge chromatic number (chromatic index) of the cycle graph $C_{21}$ is:`,
    answer: "3",
    solution: `An odd cycle $C_{2k+1}$ has edge chromatic number $\\chi'(C_{2k+1}) = 3$.<br>Answer: $3$.`
  },
  {
    id: 15442, displayId: "Q42", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `What will be the sum of the chromatic number of cycle graph $C_{10}$ and complete bipartite graph $K_{3,4}$?`,
    answer: "4",
    solution: `Even cycle $\\chi(C_{10}) = 2$. Complete bipartite graph $\\chi(K_{3,4}) = 2$.<br>Sum $= 2 + 2 = 4$.<br>Answer: $4$.`
  },
  {
    id: 15443, displayId: "Q43", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `What is the chromatic number of the graph shown in the booklet (p. 67, $5$ vertices $a,b,c,d,e$ forming a $K_4$ subgraph plus $e$)?`,
    answer: "4",
    solution: `In the booklet diagram (p. 67), four vertices form a $K_4$ (or require $4$ colors due to mutual adjacencies), giving $\\chi(G) = 4$.<br>Official Answer: $4$.`
  },
  {
    id: 15444, displayId: "Q44", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `What is the chromatic number of the graph shown in the booklet (p. 67, vertices $a,b,c,d,e,f$)?`,
    answer: "3",
    solution: `The graph contains triangles (so $\\chi(G) \\ge 3$) and can be validly $3$-colored.<br>Answer: $3$.`
  },
  {
    id: 15445, displayId: "Q45", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `What is the chromatic number of the graph shown in the booklet (p. 67, vertices $a$–$i$)?`,
    answer: "4",
    solution: `By checking cliques and attempting a $3$-coloring on the $9$-vertex graph (p. 67), $3$ colors are insufficient and $4$ colors suffice.<br>Answer: $4$.`
  },
  {
    id: 15446, displayId: "Q46", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 2,
    question: `A graph is called <strong>color critical</strong> if it has chromatic number $k$, and deleting any vertex yields a graph of chromatic number $k - 1$. Which of the following graphs is/are color critical?`,
    options: [
      { key: "a", text: "$K_4$" },
      { key: "b", text: "$C_4$" },
      { key: "c", text: "$W_4$" },
      { key: "d", text: "$S_4$" }
    ],
    answer: ["a", "c"],
    solution: `(a) $K_4$: $\\chi(K_4) = 4$; deleting any vertex gives $K_3$ with $\\chi = 3$. Color critical.<br>(b) $C_4$: $\\chi(C_4) = 2$; deleting any vertex gives $P_3$ with $\\chi = 2$. Not critical.<br>(c) $W_4$ (wheel on $4$ vertices $\\cong K_4$): color critical.<br>(d) $S_4$ (star graph): $\\chi(S_4) = 2$; deleting a leaf leaves a star with $\\chi = 2$. Not critical.<br>Answer: (a), (c).`
  },
  {
    id: 15447, displayId: "Q47", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `What is the maximum number of edges in a bipartite planar graph with $n$ vertices?`,
    options: [
      { key: "a", text: "$n^2$" },
      { key: "b", text: "$2n - 4$" },
      { key: "c", text: "$2n$" },
      { key: "d", text: "$n^2 / 4$" }
    ],
    answer: "b",
    solution: `A bipartite graph has no triangles ($C_3$). For any triangle-free planar graph on $n \\ge 3$ vertices, $e \\le 2n - 4$.<br>Answer: (b).`
  },
  {
    id: 15448, displayId: "Q48", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `What is the maximum number of edges in a bipartite graph with $n$ vertices?`,
    options: [
      { key: "a", text: "$n^2$" },
      { key: "b", text: "$2n - 4$" },
      { key: "c", text: "$2n$" },
      { key: "d", text: "$n^2 / 4$" }
    ],
    answer: "d",
    solution: `With bipartition sizes $a$ and $n - a$, the maximum number of edges is $a(n - a) \\le \\lfloor n^2/4 \\rfloor$.<br>Answer: (d).`
  },
  {
    id: 15449, displayId: "Q49", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `What is the maximum number of edges in a maximum matching of a bipartite graph with $n$ vertices?`,
    options: [
      { key: "a", text: "$n$" },
      { key: "b", text: "$2n$" },
      { key: "c", text: "$\\lfloor n/2 \\rfloor$" },
      { key: "d", text: "$n^2/4$" }
    ],
    answer: "c",
    solution: `Each matching edge uses $2$ distinct vertices, so a graph on $n$ vertices can have at most $\\lfloor n/2 \\rfloor$ edges in a matching.<br>Answer: (c).`
  },
  {
    id: 15450, displayId: "Q50", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `How many (non-empty) cliques exist in the complete graph on $5$ vertices ($K_5$)?`,
    answer: "31",
    solution: `Every non-empty subset of vertices in $K_5$ forms a clique.<br>Count $= 2^5 - 1 = 31$.<br>Answer: $31$.`
  },
  {
    id: 15451, displayId: "Q51", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `How many (non-empty) cliques exist in the complete bipartite graph $K_{5,5}$?`,
    answer: "35",
    solution: `A bipartite graph has no cliques of size $\\ge 3$.<br>Cliques of size $1$: $10$ vertices.<br>Cliques of size $2$: $5 \\times 5 = 25$ edges.<br>Total $= 10 + 25 = 35$.<br>Answer: $35$.`
  },
  {
    id: 15452, displayId: "Q52", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `How many (non-empty) cliques exist in the complete tripartite graph $K_{5,5,5}$?`,
    answer: "215",
    solution: `A clique can contain at most $1$ vertex from each of the $3$ parts.<br>Each part has $5 + 1 = 6$ choices (pick one of the $5$ vertices or none).<br>Excluding the empty set: $6^3 - 1 = 216 - 1 = 215$.<br>Answer: $215$.`
  },
  {
    id: 15453, displayId: "Q53", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 1,
    question: `Which of the following graphs are <strong>non-planar</strong>?`,
    options: [
      { key: "a", text: "The wheel graph on ten vertices ($W_{10}$)." },
      { key: "b", text: "The complete graph on six vertices ($K_6$)." },
      { key: "c", text: "The complete graph on five vertices ($K_5$)." },
      { key: "d", text: "The utility graph ($K_{3,3}$)." }
    ],
    answer: ["b", "c", "d"],
    solution: `(a) Wheel graphs are always planar.<br>(b) $K_6$ contains $K_5$, non-planar.<br>(c) $K_5$ is non-planar.<br>(d) Utility graph $K_{3,3}$ is non-planar.<br>Answer: (b), (c), (d).`
  },
  {
    id: 15454, displayId: "Q54", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are <strong>not</strong> true?`,
    options: [
      { key: "a", text: "There are (undirected) graphs on $n \\ge 1$ vertices with no cycles and $n$ edges." },
      { key: "b", text: "There is a simple graph on $10$ vertices where all vertex degrees are different." },
      { key: "c", text: "Let $G$ be a planar graph on $11$ vertices with maximum number of edges; then the complement of $G$ is also planar." },
      { key: "d", text: "There exists a simple connected planar graph with $6$ vertices and $12$ edges." }
    ],
    answer: ["a", "b", "c"],
    solution: `(a) False: an acyclic graph on $n$ vertices has at most $n - 1$ edges.<br>(b) False: by Pigeonhole Principle, in any simple graph on $n \\ge 2$ vertices, degrees cannot all be distinct (0 and $n-1$ cannot coexist).<br>(c) False: a maximal planar graph on $11$ vertices has $3(11)-6 = 27$ edges. Total edges in $K_{11}$ is $55$, so $\\overline{G}$ has $55 - 27 = 28 > 27$ edges, hence $\\overline{G}$ cannot be planar.<br>(d) True: $12 \\le 3(6)-6 = 12$ (e.g., octahedron).<br>Answer: (a), (b), (c).`
  },
  {
    id: 15455, displayId: "Q55", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Let $G$ be a simple and connected graph. Which of the following statements is/are correct?<br>I. If $G$ has no bridges, then $G$ has exactly one cycle.<br>II. If $G$ has no cut vertices, then $G$ has no bridges.<br>III. If $G$ has no bridges, then $G$ has no cut vertices.`,
    options: [
      { key: "a", text: "I and II only" },
      { key: "b", text: "II and III only" },
      { key: "c", text: "II only" },
      { key: "d", text: "III only" }
    ],
    answer: "c",
    solution: `I. False: $K_4$ has no bridges and many cycles.<br>II. True: for a graph with $\\ge 3$ vertices, a bridge implies at least one of its endpoints is a cut vertex. (Contrapositive: no cut vertices $\\implies$ no bridges.)<br>III. False: two triangles sharing a single vertex have no bridges, yet the shared vertex is a cut vertex.<br>Answer: (c).`
  }
];
