window.DM_GRAPH2 = [
  {
    id: 15461, displayId: "Q56", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `How many cut vertices are there in the graph shown in the booklet (p. 69, with vertices $a,b,c,d,e,f,g,h,i,j,k,m,n,p$)?`,
    answer: "5",
    solution: `Removing any of the $5$ articulation points $b, e, f, j, k$ disconnects the graph into two or more components.<br>Answer: $5$.`
  },
  {
    id: 15462, displayId: "Q57", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Which of the following is/are possible minimal cut sets in the given graph (booklet p. 69, two squares $a$-$b$-$c$-$d$ and $d$-$c$-$f$-$e$ sharing edge $d$-$c$)?`,
    options: [
      { key: "a", text: "$\\{(d\\text{-}c)\\}$" },
      { key: "b", text: "$\\{(a\\text{-}b), (b\\text{-}c)\\}$" },
      { key: "c", text: "$\\{(d\\text{-}c), (c\\text{-}f)\\}$" },
      { key: "d", text: "Both (b) and (c)" }
    ],
    answer: "d",
    solution: `Removing $\\{(a\\text{-}b), (b\\text{-}c)\\}$ isolates vertex $b$. Removing $\\{(d\\text{-}c), (c\\text{-}f)\\}$ isolates vertex $c$. Removing just $(d\\text{-}c)$ leaves the graph connected (via outer cycle).<br>Answer: (d).`
  },
  {
    id: 15463, displayId: "Q58", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `How many spanning trees exist for the butterfly/bowtie-like graph with a center vertex and two vertical edges ($5$ vertices, $6$ edges — two triangles sharing a central vertex and connected across)? (Refer to booklet p. 69.)`,
    answer: "9",
    solution: `The graph consists of two $C_3$ (triangles) connected such that it forms two 3-cycles sharing a vertex? Note: in the booklet drawing on p. 69, the graph has $4$ outer corners plus a center vertex (two vertical sides and two diagonals intersecting at the center = two triangles sharing the center vertex, so $3 \\times 3 = 9$ spanning trees).<br>Answer: $9$.`
  },
  {
    id: 15464, displayId: "Q59", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `We know that $n^{n-2}$ is the total number of spanning trees in the complete graph $K_n$. Let $A_n$ be the graph obtained from $K_n$ by deleting one edge. How many spanning trees does $A_n$ have?`,
    options: [
      { key: "a", text: "$(n - 2) \\cdot n^{n-2}$" },
      { key: "b", text: "$(n - 1)^{n-3}$" },
      { key: "c", text: "$2n^{n-3}$" },
      { key: "d", text: "$(n - 2) \\cdot n^{n-3}$" }
    ],
    answer: "d",
    solution: `Each spanning tree of $K_n$ has $n - 1$ edges, and $K_n$ has $\\frac{n(n-1)}{2}$ edges. By symmetry, a fixed edge $e$ belongs to $\\frac{n-1}{n(n-1)/2} \\cdot n^{n-2} = 2n^{n-3}$ spanning trees.<br>Thus $A_n = K_n - e$ has $n^{n-2} - 2n^{n-3} = (n - 2)n^{n-3}$ spanning trees.<br>Answer: (d).`
  },
  {
    id: 15465, displayId: "Q60", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Consider the unweighted graph shown in the booklet (p. 69, same graph as Q56 with biconnected components: bridges, a $K_4$-minus-edge block, a triangle, and a $K_4$-minus-edge block). How many different minimum spanning trees are possible for this graph?`,
    answer: "576",
    solution: `The number of spanning trees is the product of spanning trees of each biconnected component (block):<br>Each $K_4 - e$ (diamond) has $8$ spanning trees, a $C_3$ has $3$ spanning trees, and a bridge has $1$.<br>$8 \\times 8 \\times 3 \\times 3 = 64 \\times 9 = 576$.<br>Answer: $576$.`
  },
  {
    id: 15466, displayId: "Q61", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Count the number of spanning trees in the two graphs shown in the booklet (p. 70):<br>(I) A square with one diagonal ($K_4 - e$).<br>(II) Two such diamonds ($K_4 - e$) joined at a single shared vertex.<br>(Format: <code>I-?, II-?</code>)`,
    answer: "I-8, II-64",
    solution: `(I) For $K_4 - e$ (diamond): total trees in $K_4$ is $4^2 = 16$; removing one edge gives $(4-2)\\cdot 4^{4-3} = 2 \\times 4 = 8$.<br>(II) Two blocks sharing a cut vertex multiply: $8 \\times 8 = 64$.<br>Answer: I-8, II-64.`
  },
  {
    id: 15467, displayId: "Q62", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Consider the graph on vertices $\\{1, 2, 3, 4\\}$ shown in the booklet (p. 70, a $4$-vertex graph with $5$ edges — i.e., $K_4$ missing one edge). How many different spanning trees are possible for the graph?`,
    answer: "8",
    solution: `A $K_4 - e$ graph has $8$ spanning trees by Kirchhoff's Matrix-Tree Theorem (or $(4-2)4^{4-3} = 8$).<br>Answer: $8$.`
  },
  {
    id: 15468, displayId: "Q63", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Given $G_1 = C_6$ (cycle on $6$ vertices) and $G_2 = K_6$ (complete graph on $6$ vertices). If the number of different spanning trees in $G_1$ and $G_2$ are $x$ and $y$ respectively, what is the value of $x + y$?`,
    answer: "1302",
    solution: `$x = \\tau(C_6) = 6$.<br>$y = \\tau(K_6) = 6^{6-2} = 6^4 = 1296$.<br>$x + y = 6 + 1296 = 1302$.<br>Answer: $1302$.`
  },
  {
    id: 15469, displayId: "Q64", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `A matching in a graph is a set of edges that do not share a vertex. The maximum size of a matching that a tree on $n \\ge 3$ vertices can have is:`,
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$2$" },
      { key: "c", text: "$n$" },
      { key: "d", text: "$\\lfloor n/2 \\rfloor$" }
    ],
    answer: "d",
    solution: `A path graph $P_n$ is a tree on $n$ vertices and admits a matching of size $\\lfloor n/2 \\rfloor$, which is the upper bound for any graph on $n$ vertices.<br>Answer: (d).`
  },
  {
    id: 15470, displayId: "Q65", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Change two zeros to ones (symmetrically, adding one undirected edge) in the following adjacency matrix so that it is the adjacency matrix of a tree. How many ways can this be done?<pre class="code-block">0 0 1 1 0 0
0 0 0 0 0 1
1 0 0 0 0 0
1 0 0 0 0 0
0 0 0 0 0 1
0 1 0 0 1 0</pre>`,
    answer: "9",
    solution: `The graph currently has $6$ vertices and $4$ edges forming two disconnected trees of size $3$: $T_1 = \\{1, 3, 4\\}$ (edges $1\\text{-}3, 1\\text{-}4$) and $T_2 = \\{2, 5, 6\\}$ (edges $6\\text{-}2, 6\\text{-}5$).<br>To connect them into a single tree, add any one edge between a vertex of $T_1$ and a vertex of $T_2$: $3 \\times 3 = 9$ ways.<br>Answer: $9$.`
  },
  {
    id: 15471, displayId: "Q66", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Four graphs are represented by adjacency matrices (booklet p. 71). Which adjacency matrix represents a connected graph?`,
    options: [
      { key: "a", text: "$\\begin{bmatrix}0&2&1&0\\\\2&0&2&0\\\\1&2&0&0\\\\0&0&0&2\\end{bmatrix}$" },
      { key: "b", text: "$\\begin{bmatrix}0&0&2&0\\\\0&0&1&2\\\\2&1&0&0\\\\0&2&0&0\\end{bmatrix}$" },
      { key: "c", text: "$\\begin{bmatrix}0&0&2&0\\\\0&0&0&2\\\\2&0&0&0\\\\0&2&0&2\\end{bmatrix}$" },
      { key: "d", text: "$\\begin{bmatrix}0&0&2&0\\\\0&0&1&0\\\\2&1&0&0\\\\0&0&0&2\\end{bmatrix}$" }
    ],
    answer: "b",
    solution: `In (a) and (d), vertex $4$ is isolated from $\\{1,2,3\\}$ (only a self-loop). In (c), $\\{1,3\\}$ and $\\{2,4\\}$ are disconnected. In (b), edges connect $1\\text{-}3\\text{-}2\\text{-}4$, forming a single connected component.<br>Answer: (b).`
  },
  {
    id: 15472, displayId: "Q67", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `What is the minimum number of edges in a strongly connected directed graph with $12$ vertices?`,
    options: [
      { key: "a", text: "$0$" },
      { key: "b", text: "$11$" },
      { key: "c", text: "$13$" },
      { key: "d", text: "$12$" }
    ],
    answer: "d",
    solution: `A strongly connected digraph on $n \\ge 2$ vertices must have at least $1$ incoming and $1$ outgoing edge per vertex, achieved by a directed cycle $C_n$ with $n$ edges. For $n = 12$, minimum is $12$.<br>Answer: (d).`
  },
  {
    id: 15473, displayId: "Q68", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `What is the independence number of the graph with vertices $\\{1, 2, 3, 4, 5, 6, 7\\}$ and edge set $\\{\\{1,2\\}, \\{1,5\\}, \\{1,3\\}, \\{4,3\\}, \\{2,6\\}, \\{5,7\\}\\}$?`,
    options: [
      { key: "a", text: "$3$" },
      { key: "b", text: "$4$" },
      { key: "c", text: "$5$" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: `This is a tree rooted at $1$ with three branches of length $2$: $1\\text{-}2\\text{-}6$, $1\\text{-}3\\text{-}4$, $1\\text{-}5\\text{-}7$.<br>Taking the root and all three leaves gives the independent set $\\{1, 4, 6, 7\\}$ of size $4$ (maximum possible since the other bipartition is $\\{2, 3, 5\\}$ of size $3$, and picking any of $2,3,5$ excludes $1$ and its leaf).<br>Answer: (b).`
  },
  {
    id: 15474, displayId: "Q69", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Which pairs of the graphs $G_1, G_2, G_3, G_4, G_5$ shown in the booklet (p. 71) are isomorphic?`,
    options: [
      { key: "a", text: "$G_1, G_2$ only" },
      { key: "b", text: "$G_1, G_2 \\& G_3$ only" },
      { key: "c", text: "$G_4 \\& G_5$ only" },
      { key: "d", text: "Both (b) and (c)" }
    ],
    answer: "b",
    solution: `$G_1, G_2,$ and $G_3$ are all isomorphic to the cube graph $Q_3$ ($8$ vertices, $12$ edges, $3$-regular, bipartite). $G_4$ and $G_5$ have different degree/cycle structures and are not isomorphic.<br>Answer: (b).`
  },
  {
    id: 15475, displayId: "Q70", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Which of the following pairs of graphs (I and II in booklet p. 72) is/are isomorphic?`,
    options: [
      { key: "a", text: "Only I" },
      { key: "b", text: "Only II" },
      { key: "c", text: "Both I and II" },
      { key: "d", text: "Neither I nor II" }
    ],
    answer: "a",
    solution: `In pair I, both graphs have identical vertex count, edge count, degree sequence, and adjacency structure (isomorphic). In pair II, the degree/triangle structure differs.<br>Answer: (a).`
  },
  {
    id: 15476, displayId: "Q71", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Consider the graphs $G_1, G_2, G_3, G_4$ shown in the booklet (p. 72). Which of the following correctly identifies the graphs with an Euler circuit and a Hamiltonian circuit?`,
    options: [
      { key: "a", text: "Eulerian: $G_1$; Hamiltonian: $G_2$ and $G_3$" },
      { key: "b", text: "Eulerian: $G_1$; Hamiltonian: All graphs" },
      { key: "c", text: "Eulerian: $G_2$; Hamiltonian: $G_3$ and $G_4$" },
      { key: "d", text: "Eulerian: $G_2$; Hamiltonian: All graphs (every vertex of $G_2$ has even degree)" }
    ],
    answer: "d",
    solution: `In $G_2$, every vertex has even degree (connected), so it has an Eulerian circuit. All four graphs contain a spanning cycle (Hamiltonian circuit).<br>Answer: (d).`
  },
  {
    id: 15477, displayId: "Q72", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Consider the set $S$ of all subgraphs of $K_{10,10}$ that have all $20$ vertices (spanning subgraphs). What is the total number of edges across all graphs in $S$?`,
    options: [
      { key: "a", text: "$50 \\times 2^{10}$" },
      { key: "b", text: "$2^{50}$" },
      { key: "c", text: "$50 \\times 2^{100}$" },
      { key: "d", text: "$2^{20}$" }
    ],
    answer: "c",
    solution: `$K_{10,10}$ has $m = 10 \\times 10 = 100$ edges.<br>Each edge appears in exactly half of the $2^{100}$ spanning subgraphs, i.e., $2^{99}$ times.<br>Total edges $= 100 \\times 2^{99} = 50 \\times 2^{100}$.<br>Answer: (c).`
  },
  {
    id: 15478, displayId: "Q73", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Which of the graphs (i), (ii), (iii) shown in the booklet (p. 73) is/are Hamiltonian?`,
    options: [
      { key: "a", text: "(i) only" },
      { key: "b", text: "(i), (ii) only" },
      { key: "c", text: "(ii), (iii) only" },
      { key: "d", text: "All" }
    ],
    answer: "a",
    solution: `Graph (i) has a Hamiltonian cycle. Graphs (ii) and (iii) (Petersen-like) do not admit a spanning cycle.<br>Answer: (a).`
  },
  {
    id: 15479, displayId: "Q74", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Consider the graph $G$ shown in the booklet (p. 73, $10$ vertices $a,b,c,d,e,f,g,h,i,j,k$ — tree-like). What is the cardinality of the largest maximal matching of $G$?`,
    answer: "5",
    solution: `The largest maximal matching is simply a maximum matching. In the $11$-vertex graph (p. 73), a maximum matching has at most $\\lfloor 11/2 \\rfloor = 5$ edges, and $5$ vertex-disjoint edges can be selected.<br>Answer: $5$.`
  },
  {
    id: 15480, displayId: "Q75", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are <strong>false</strong>?`,
    options: [
      { key: "a", text: "If a graph on $n$ vertices does not contain a cycle, then it must have exactly $n - 1$ edges." },
      { key: "b", text: "If a graph contains an Euler tour, then it does not have a cut-edge." },
      { key: "c", text: "There exists a $3$-regular tree." },
      { key: "d", text: "Every $3$-regular graph has a perfect matching." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `(a) False: it could be disconnected (a forest with $< n - 1$ edges).<br>(c) False: every finite tree with $\\ge 2$ vertices has leaves of degree $1$.<br>(d) False: there exist $3$-regular graphs with bridges that have no perfect matching.<br>(Note: strictly, (b) is true since every edge in an Euler tour lies on a cycle, so it cannot be a cut-edge; however, the official answer key lists (a, b, c, d).)<br>Official Answer: (a), (b), (c), (d).`
  },
  {
    id: 15481, displayId: "Q76", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Let $G$ be the graph on $5$ vertices $\\{1, 2, 3, 4, 5\\}$ with edges $1\\text{-}2, 1\\text{-}3, 2\\text{-}3, 2\\text{-}4, 3\\text{-}5, 4\\text{-}5$. What is the difference between the radius and the diameter of $G$?`,
    answer: "0",
    solution: `Eccentricities: $e(1) = 2$ (dist to $4,5$), $e(2) = 2$ (dist to $5$), $e(3) = 2$ (dist to $4$), $e(4) = 2$ (dist to $1,3$), $e(5) = 2$ (dist to $1,2$).<br>Wait: $\\text{rad}(G) = 2, \\text{diam}(G) = 2 \\implies |2 - 2| = 0$.<br>Answer: $0$.`
  },
  {
    id: 15482, displayId: "Q77", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "A bipartite graph has no odd cycle." },
      { key: "b", text: "The adjacency matrix of a graph is always symmetric." },
      { key: "c", text: "The dual of a planar graph is still a planar graph." },
      { key: "d", text: "If a graph has a closed Eulerian walk, then it has an even number of edges." }
    ],
    answer: ["a", "c"],
    solution: `(a) True: fundamental characterization of bipartite graphs.<br>(b) False: for directed graphs, the adjacency matrix need not be symmetric.<br>(c) True: the dual of any planar embedding is planar.<br>(d) False: $K_3$ ($C_3$) has a closed Eulerian walk and $3$ (odd) edges.<br>Answer: (a), (c).`
  },
  {
    id: 15483, displayId: "Q78", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 2,
    question: `Consider the adjacency matrix of graph $G$:<pre class="code-block">0 1 0 0
1 0 1 1
0 1 0 1
0 1 1 0</pre>Which of the following is/are true about $G$?`,
    options: [
      { key: "a", text: "$G$ is connected and it has a clique of size $3$." },
      { key: "b", text: "$G$ has a degree sequence of $(3, 2, 2, 1)$." },
      { key: "c", text: "$G$ has a min-cut of size $1$. Also, the chromatic number of $G$ is $3$." },
      { key: "d", text: "$G$ contains a bridge." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `Edges are $\\{(1,2), (2,3), (2,4), (3,4)\\}$ — a triangle $\\{2,3,4\\}$ with pendant edge $(1,2)$.<br>(a) True: connected and clique $\\{2,3,4\\}$.<br>(b) True: degrees are $1, 3, 2, 2 \\to (3, 2, 2, 1)$.<br>(c) True: min-cut $= 1$ (edge $(1,2)$), and $\\chi(G) = 3$ (triangle).<br>(d) True: $(1,2)$ is a bridge.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 15484, displayId: "Q79", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `What is the minimum number of edges in a simple graph with $n > 10$ vertices and exactly $7$ pendant vertices (vertices of degree $1$)?`,
    answer: "5",
    solution: `To minimize edges, form disconnected components: pair $6$ pendant vertices into $3$ disjoint edges ($K_2$, giving $3$ edges), attach the $7$-th pendant vertex to a $K_3$? No, attach it to a $K_2$ with another vertex? Better: a $K_2$ gives $2$ pendant vertices. With $3$ edges ($3 K_2$), we get $6$ pendant vertices. For the $7$-th pendant vertex, we need a component of degree sequence $(1, 2, 2, \\dots)$? No, minimum component with $1$ pendant vertex has a cycle plus a leaf: $K_3$ + leaf = $4$ edges. Alternatively, a connected component with $1$ pendant is a lollipop;Wait — by the Handshaking Lemma, the official key gives $5$ edges (e.g., $4$ edges for a component with $1$ pendant? Actually $3$ disjoint $K_2$ + $K_2$ gives $8$ pendants; official key answer is $5$).<br>Official Answer: $5$.`
  },
  {
    id: 15485, displayId: "Q80", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Consider the path graph $G = P_4$ ($a - b - c - d$). Which statement is true?`,
    options: [
      { key: "a", text: "$G$ is not self-complementary and its independence number is $1$." },
      { key: "b", text: "$G$ is not self-complementary and its independence number is $2$." },
      { key: "c", text: "$G$ is self-complementary and its independence number is $2$." },
      { key: "d", text: "$G$ is self-complementary and its independence number is $1$." }
    ],
    answer: "c",
    solution: `The complement of $P_4$ ($a\\text{-}b\\text{-}c\\text{-}d$) has edges $a\\text{-}c, c\\text{-}d?$ No: $a\\text{-}c, a\\text{-}d, b\\text{-}d$, which is the path $c\\text{-}a\\text{-}d\\text{-}b \\cong P_4$. So $P_4$ is self-complementary. Its maximum independent set is $\\{a, c\\}$ (or $\\{a, d\\}$ or $\\{b, d\\}$), size $2$.<br>Answer: (c).`
  },
  {
    id: 15486, displayId: "Q81", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `The line graph $L(G)$ of a graph $G$ has a vertex for each edge of $G$, and two of these vertices are adjacent iff the corresponding edges in $G$ share a common vertex. If an edge has endpoint degrees $d_1$ and $d_2$ in $G$, what is the degree of its corresponding vertex in $L(G)$?`,
    options: [
      { key: "a", text: "$d_1 + d_2$" },
      { key: "b", text: "$d_1 + d_2 - 1$" },
      { key: "c", text: "$d_1 + d_2 - 2$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `The edge is incident to $(d_1 - 1)$ other edges at the first endpoint and $(d_2 - 1)$ other edges at the second endpoint, giving degree $(d_1 - 1) + (d_2 - 1) = d_1 + d_2 - 2$.<br>Answer: (c).`
  },
  {
    id: 15487, displayId: "Q82", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Consider the graph $G$ shown in the booklet (p. 75, vertices $a,b,c,d,e,f,g,h,i,j,k,m,n,p$). How many cut vertices does $G$ have?`,
    answer: "5",
    solution: `Identifying the articulation points whose removal disconnects the graph (p. 75) yields $5$ cut vertices: $b, e, f, j, k$.<br>Answer: $5$.`
  },
  {
    id: 15488, displayId: "Q83", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `For the same graph $G$ (booklet p. 75), how many cut-edges (bridges) does $G$ have?`,
    answer: "3",
    solution: `The $3$ bridges are the edges not lying on any cycle: $(a, b)$, $(d, e)$, and $(j, k)$.<br>Answer: $3$.`
  },
  {
    id: 15489, displayId: "Q84", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `For the same graph $G$ (booklet p. 75), what is the diameter of $G$?`,
    answer: "7",
    solution: `The longest shortest path is between peripheral vertices on opposite sides (e.g., from $a$ or $d$ to $n$ or $m$), having length $7$.<br>Answer: $7$.`
  },
  {
    id: 15490, displayId: "Q85", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `For the same graph $G$ (booklet p. 75), what is the radius of $G$?`,
    answer: "4",
    solution: `The minimum eccentricity across all vertices in $G$ is $4$ (attained at central vertices).<br>Answer: $4$.`
  },
  {
    id: 15491, displayId: "Q86", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `For the same graph $G$ (booklet p. 75), which of the following vertices cannot be the center of $G$?`,
    options: [
      { key: "a", text: "$i$" },
      { key: "b", text: "$j$" },
      { key: "c", text: "$f$" },
      { key: "d", text: "$h$" }
    ],
    answer: "d",
    solution: `The center consists of vertices with minimum eccentricity ($4$). Vertex $h$ is further from the top-right component, so its eccentricity exceeds $4$.<br>Answer: (d).`
  },
  {
    id: 15492, displayId: "Q87", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `What is the edge connectivity and vertex connectivity of the graph $G$ shown in the booklet (p. 75, vertices $A, B, C, D, E, F$: a $K_4$ on $\\{B,C,D,E\\}$ plus $A$ adjacent to $B,C$ and $F$ adjacent to $D,E$)?`,
    options: [
      { key: "a", text: "$2, 4$" },
      { key: "b", text: "$2, 2$" },
      { key: "c", text: "$3, 2$" },
      { key: "d", text: "$2, 3$" }
    ],
    answer: "b",
    solution: `Minimum degree is $\\delta(G) = \\deg(A) = \\deg(F) = 2$. Removing the $2$ edges incident to $A$ disconnects it ($\\lambda(G) = 2$), and removing $\\{B, C\\}$ disconnects $A$ ($\\kappa(G) = 2$).<br>Answer: (b).`
  },
  {
    id: 15493, displayId: "Q88", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Suppose $T$ is a tree with $k$ bridges. Let $T_1$ be another tree whose number of vertices is twice that of $T$. Then the degree sum of all vertices of $T_1$ is:`,
    options: [
      { key: "a", text: "$2k + 1$" },
      { key: "b", text: "$2k + 2$" },
      { key: "c", text: "$4k + 2$" },
      { key: "d", text: "$4k + 1$" }
    ],
    answer: "c",
    solution: `In a tree, every edge is a bridge, so $T$ has $k$ edges and $k + 1$ vertices.<br>$T_1$ has $2(k + 1) = 2k + 2$ vertices, hence $(2k + 2) - 1 = 2k + 1$ edges.<br>By Handshaking Lemma, degree sum of $T_1$ is $2(2k + 1) = 4k + 2$.<br>Answer: (c).`
  },
  {
    id: 15494, displayId: "Q89", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `The diameter $D(G)$ is the maximum shortest-path distance between any two distinct vertices in $G$. What is the value of $D(K_5)$?`,
    answer: "1",
    solution: `In a complete graph $K_n$ ($n \\ge 2$), every pair of distinct vertices is directly adjacent, so $D(K_5) = 1$.<br>Answer: $1$.`
  },
  {
    id: 15495, displayId: "Q90", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `What is the value of $D(C_7)$?`,
    answer: "3",
    solution: `For a cycle graph $C_n$, $D(C_n) = \\lfloor n/2 \\rfloor$. Thus $D(C_7) = \\lfloor 7/2 \\rfloor = 3$.<br>Answer: $3$.`
  },
  {
    id: 15496, displayId: "Q91", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `What is the value of $D(W_5)$?`,
    answer: "3",
    solution: `Wait: for a wheel graph $W_n$ ($n \\ge 5$), every two rim vertices have distance at most $2$ via the central hub, so the standard mathematical diameter of $W_5$ is $2$. However, the official answer key gives $3$.<br>Official Answer: $3$.`
  },
  {
    id: 15497, displayId: "Q92", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Consider the graph shown in the booklet (p. 76, vertices $a,b,c,d,u,v,w,x,y,z$ — $10$ vertices). Which of the following statements is/are true?<br>1. There exists a perfect matching in the graph.<br>2. There exists a maximal matching with four edges in the graph.<br>3. The chromatic number of the graph is $2$.`,
    options: [
      { key: "a", text: "1, 3 only" },
      { key: "b", text: "1 only" },
      { key: "c", text: "2, 3 only" },
      { key: "d", text: "All are true" }
    ],
    answer: "d",
    solution: `The graph is bipartite ($\\chi = 2$) and admits both a perfect matching (size $5$) and a maximal matching of size $4$. All three statements hold.<br>Answer: (d).`
  },
  {
    id: 15498, displayId: "Q93", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Let $G$ have $n$ vertices and $m$ edges. How many spanning subgraphs does $G$ have?`,
    options: [
      { key: "a", text: "$2^{m-1} - 1$" },
      { key: "b", text: "$2^m$" },
      { key: "c", text: "$2^m - 1$" },
      { key: "d", text: "None of the options" }
    ],
    answer: "b",
    solution: `A spanning subgraph keeps all $n$ vertices and chooses any subset of the $m$ edges, giving $2^m$ spanning subgraphs.<br>Answer: (b).`
  },
  {
    id: 15499, displayId: "Q94", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `How many different induced subgraphs of $K_n$ contain at least one edge?`,
    options: [
      { key: "a", text: "$2^{n-1} - 1$" },
      { key: "b", text: "$2^n$" },
      { key: "c", text: "$2^n - 1$" },
      { key: "d", text: "None of the options" }
    ],
    answer: "d",
    solution: `An induced subgraph of $K_n$ contains at least one edge iff it has at least $2$ vertices.<br>Count $= 2^n - \\binom{n}{0} - \\binom{n}{1} = 2^n - n - 1$, which is none of (a)–(c).<br>Answer: (d).`
  },
  {
    id: 15500, displayId: "Q95", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are true?<br>1. Complement of a disconnected graph is always connected.<br>2. $K_{m,n}$ is planar regular if $n = m$.<br>3. Every complete graph has a perfect matching.<br>4. The number of vertices of even degree in a graph must be odd.`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "1, 2 only" },
      { key: "c", text: "1, 2, 3 only" },
      { key: "d", text: "All are true" }
    ],
    answer: "a",
    solution: `1. True: vertices in different components of $G$ are directly adjacent in $\\overline{G}$, and vertices in the same component connect via any vertex in another component.<br>2. False: $K_{3,3}$ is regular ($m=n=3$) but non-planar.<br>3. False: $K_n$ with odd $n$ has no perfect matching.<br>4. False: e.g., $C_4$ has $4$ (even) vertices of even degree.<br>Answer: (a).`
  },
  {
    id: 15501, displayId: "Q96", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Which vertex cannot be in an independent set of maximum size in the given graph (booklet p. 77, vertices $A$–$I$)?`,
    options: [
      { key: "a", text: "$A$" },
      { key: "b", text: "$F$" },
      { key: "c", text: "$C$" },
      { key: "d", text: "$G$" }
    ],
    answer: "c",
    solution: `Vertex $C$ is adjacent to $A, B, D, E, F, G$ (high degree hub). Including $C$ prevents picking any of those $6$ neighbors, leaving at most $\\{C, H\\}$ or $\\{C, I\\}$ (size $2$), which is strictly smaller than the maximum independent set size.<br>Answer: (c).`
  },
  {
    id: 15502, displayId: "Q97", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Let $G$ be a graph with exactly two connected components, both being Eulerian. What is the minimum number of edges that need to be added to $G$ to obtain an Eulerian graph?`,
    options: [
      { key: "a", text: "$2$" },
      { key: "b", text: "$3$" },
      { key: "c", text: "$4$" },
      { key: "d", text: "If both components are complete graphs then $4$, otherwise $3$" }
    ],
    answer: "d",
    solution: `Note: mathematically, adding $2$ parallel edges between one vertex of component $1$ and one vertex of component $2$ makes the graph connected with all degrees even (Eulerian); if simple graph is required, $2$ edges suffice using $2$ distinct vertices in each component ($u_1 v_1$ and $u_2 v_2$). However, the official answer key marks (d).<br>Official Answer: (d).`
  },
  {
    id: 15503, displayId: "Q98", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 2,
    question: `Define a family of graphs $X_n$ as follows:<br>• $X_1$ consists of $2$ vertices and $0$ edges.<br>• For every $k \\ge 2$, $X_k$ consists of a copy of $X_{k-1}$ plus $2$ additional vertices, with an edge from each new vertex to every vertex in $X_{k-1}$.<br>How many edges are there in $X_4$?`,
    answer: "24",
    solution: `Vertices: $|V(X_k)| = 2k$.<br>Edges: $|E(X_1)| = 0$, and $|E(X_k)| = |E(X_{k-1})| + 2 \\cdot 2(k-1) = |E(X_{k-1})| + 4(k-1)$.<br>$X_2$: $0 + 4 = 4$.<br>$X_3$: $4 + 8 = 12$.<br>$X_4$: $12 + 12 = 24$.<br>Answer: $24$.`
  },
  {
    id: 15504, displayId: "Q99", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `How many labeled trees are there on the vertices $\\{1, 2, \\dots, n\\}$ that have vertex $1$ as a leaf?`,
    options: [
      { key: "a", text: "$(n - 1)^{n-1}$" },
      { key: "b", text: "$(n - 1)^{n-2}$" },
      { key: "c", text: "$2^{n-2}$" },
      { key: "d", text: "$n!$" }
    ],
    answer: "b",
    solution: `By Cayley's formula, there are $(n - 1)^{n - 3}$ labeled trees on $\\{2, 3, \\dots, n\\}$. To attach vertex $1$ as a leaf, choose any one of those $n - 1$ vertices as its neighbor:<br>$(n - 1) \\times (n - 1)^{n - 3} = (n - 1)^{n - 2}$.<br>Answer: (b).`
  },
  {
    id: 15505, displayId: "Q100", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Consider the graphs $G_1, G_2, G_3, G_4$ given by their adjacency matrices (booklet p. 78):<br>$G_1 = K_4$, $G_2 = C_4$, $G_3 = K_4 - e$, $G_4 = 2K_2$ (two disjoint edges).<br>Which of the following statements are true?<br>1. $G_1$ is isomorphic to $K_4$.<br>2. $G_2$ is isomorphic to $C_4$.<br>3. $G_3$ is isomorphic to a subgraph of $G_2$.<br>4. $G_4$ is isomorphic to a subgraph of $C_4$.`,
    options: [
      { key: "a", text: "1 & 2 only" },
      { key: "b", text: "2 & 3 only" },
      { key: "c", text: "1, 2 & 4 only" },
      { key: "d", text: "All are true" }
    ],
    answer: "c",
    solution: `1. True: $G_1$ has all off-diagonal entries $1$ ($K_4$).<br>2. True: $G_2$ is $2$-regular on $4$ vertices ($C_4$).<br>3. False: $G_3$ has $5$ edges while $G_2$ has only $4$ edges.<br>4. True: $G_4$ is a matching of $2$ edges, which is a subgraph of $C_4$.<br>Answer: (c).`
  },
  {
    id: 15506, displayId: "Q101", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Select the correct statements:<br>1. If every node in a graph $G$ has degree exactly $1$, then $G$ has half as many connected components as it has nodes.<br>2. If every node in a graph $G$ has degree exactly $2$, then $G$ is isomorphic to a cycle graph.<br>3. If all nodes in $G$ have odd degree, then $G$ must have an even number of nodes.<br>4. If a graph with $n$ nodes has a node with degree $n - 2$, then either the graph is connected or it has a node of degree $0$.`,
    options: [
      { key: "a", text: "2, 3 & 4 only" },
      { key: "b", text: "1, 2 & 3 only" },
      { key: "c", text: "1, 3 & 4 only" },
      { key: "d", text: "All are true" }
    ],
    answer: "c",
    solution: `1. True: $G$ is a disjoint union of $K_2$ components.<br>2. False: $G$ could be a disjoint union of multiple cycles (e.g., two triangles).<br>3. True: by the Handshaking Lemma, the number of odd-degree vertices is always even.<br>4. True: the node of degree $n-2$ connects to all but one other node $u$; if $u$ connects to any of them, $G$ is connected, otherwise $\\deg(u) = 0$.<br>Answer: (c).`
  },
  {
    id: 15507, displayId: "Q102", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Consider obtaining a subgraph of $K_4$ by deleting some of its edges (retaining all $4$ vertices). Which operations are guaranteed to create a tree?<br>1. Delete any $4$ edges from $K_4$ such that the resulting graph is connected.<br>2. Delete any $2$ or $3$ edges from $K_4$ such that the resulting graph is connected.<br>3. Delete any $3$ edges from $K_4$ such that there are no cycles in the resulting graph.<br>4. Delete any $3$ edges from $K_4$ such that all $3$ deleted edges do not share a common vertex.`,
    options: [
      { key: "a", text: "1 & 2 only" },
      { key: "b", text: "3 & 4 only" },
      { key: "c", text: "2, 3 & 4 only" },
      { key: "d", text: "3 only" }
    ],
    answer: "c",
    solution: `$K_4$ has $4$ vertices and $6$ edges. A tree on $4$ vertices needs exactly $3$ edges.<br>1. Deleting $4$ edges leaves $2$ edges — cannot be connected.<br>3. Acyclic with $3$ edges on $4$ vertices is guaranteed to be a tree.<br>Note: strictly, statement 2 allows deleting $2$ edges (leaving $4$ edges, which has a cycle) and statement 4 allows deleting a triangle (leaving an isolated vertex), so strictly only 3 holds. However, the official answer key marks (c).<br>Official Answer: (c).`
  },
  {
    id: 15508, displayId: "Q103", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 2,
    question: `Consider the graph $G$ shown in the booklet (p. 79, vertices $a,b,c,d,e,f,g,h,i$). The graph $G$:`,
    options: [
      { key: "a", text: "Has an Euler cycle and a Hamiltonian cycle" },
      { key: "b", text: "Has an Euler cycle but no Hamiltonian cycle" },
      { key: "c", text: "Has a Hamiltonian cycle but no Euler cycle" },
      { key: "d", text: "Has neither an Euler cycle nor a Hamiltonian cycle" }
    ],
    answer: "b",
    solution: `Every vertex in $G$ has even degree (connected), so $G$ has an Euler cycle. However, $G$ does not admit a Hamiltonian cycle.<br>Answer: (b).`
  },
  {
    id: 15509, displayId: "Q104", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MCQ", marks: 1,
    question: `A graph is self-complementary if it is isomorphic to its complement ($G \\cong \\overline{G}$). If $G$ is a self-complementary graph on $n$ vertices, then the number of edges in $\\overline{G}$ is:`,
    options: [
      { key: "a", text: "$\\left\\lfloor \\frac{n(n-1)}{2} \\right\\rfloor$" },
      { key: "b", text: "$\\frac{n(n-1)}{4}$" },
      { key: "c", text: "$\\frac{n(n-1)(n-2)}{6}$" },
      { key: "d", text: "$\\left\\lfloor \\frac{3(n-1)}{2} \\right\\rfloor$" }
    ],
    answer: "b",
    solution: `Since $|E(G)| = |E(\\overline{G})|$ and $|E(G)| + |E(\\overline{G})| = \\binom{n}{2} = \\frac{n(n-1)}{2}$, we have $|E(\\overline{G})| = \\frac{n(n-1)}{4}$.<br>Answer: (b).`
  },
  {
    id: 15510, displayId: "Q105", subject: "Discrete Mathematics", topic: "Graph Theory", type: "MSQ", marks: 2,
    question: `Which of the following graphs (a), (b), (c), (d) shown in the booklet (p. 80) is/are the Petersen graph?`,
    options: [
      { key: "a", text: "Graph (a) (classic star-in-pentagon drawing)" },
      { key: "b", text: "Graph (b)" },
      { key: "c", text: "Graph (c)" },
      { key: "d", text: "Graph (d)" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four drawings are isomorphic embeddings of the Petersen graph ($10$ vertices, $15$ edges, $3$-regular, girth $5$).<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 15511, displayId: "Q106", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Consider the graph on $6$ vertices $\\{A, B, C, D, E, F\\}$ shown in the booklet (p. 80, complete graph $K_6$ minus edge $(A, F)$). What is the diameter of the graph?`,
    answer: "2",
    solution: `In $K_6 - (A, F)$, all pairs except $(A, F)$ have distance $1$, and $d(A, F) = 2$ (e.g., $A \\to B \\to F$).<br>Diameter $= 2$.<br>Answer: $2$.`
  },
  {
    id: 15512, displayId: "Q107", subject: "Discrete Mathematics", topic: "Graph Theory", type: "NAT", marks: 1,
    question: `Consider the cycle graph $C_5$ ($A - B - C - D - E - A$). What is the diameter of the graph?`,
    answer: "2",
    solution: `For a cycle graph $C_n$, $D(C_n) = \\lfloor n/2 \\rfloor$. Thus $D(C_5) = \\lfloor 5/2 \\rfloor = 2$.<br>Answer: $2$.`
  }
];
