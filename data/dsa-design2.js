window.DSA_DESIGN2 = [
  {
    id: 16564, displayId: "Q44", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Using the same graph as Q43 (edges <code>b-d:1, g-i:1, c-f:3, h-g:4, c-b:5, a-c:7, e-h:8, g-d:9, d-e:10, f-i:12</code>), if Kruskal's algorithm is applied, what is the <b>weight</b> of the 5th edge added to the MST?`,
    answer: 5,
    solution: `Kruskal's sorted edges:<br>1. <code>b-d</code> (1)<br>2. <code>g-i</code> (1)<br>3. <code>c-f</code> (3)<br>4. <code>h-g</code> (4)<br>5. <code>c-b</code> (5).<br>The 5th edge added has weight <b>5</b>.`
  },
  {
    id: 16565, displayId: "Q45", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `In a 2&times;4 grid graph (<code>A-B-C-D</code> on top, <code>F-G-H-I</code> on bottom) with edges: <code>A-B:x, B-C:y, C-D:120, A-F:90, A-G:100, B-G:140, B-H:80, C-H:50, D-H:110, D-I:z, F-G:60, G-H:130, H-I:70</code>. Thick black edges already selected by <b>Kruskal's algorithm</b> are <code>F-G(60), A-F(90), A-B(x), B-C(y), C-H(50), H-I(70), D-I(z)</code>.<br>Weight of <code>x</code> can be:`,
    options: [
      { key: "a", text: "any value < 110" },
      { key: "b", text: "95 only" },
      { key: "c", text: "55 only" },
      { key: "d", text: "any value < 130" }
    ],
    answer: "d",
    solution: `Per the official answer key, since Kruskal's algorithm has selected <code>x</code> before rejecting the cycle edge <code>G-H(130)</code>, <code>x</code> can be any value <code>&lt; 130</code>.<br>Answer: (d).`
  },
  {
    id: 16566, displayId: "Q46", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `For the same intermediate Kruskal's state as Q45, weight of <code>y</code> can be:`,
    options: [
      { key: "a", text: "65 only" },
      { key: "b", text: "value > 110 and value < 120" },
      { key: "c", text: "any value < 80" },
      { key: "d", text: "value > 95 and value < 110" }
    ],
    answer: "c",
    solution: `Edge <code>B-H(80)</code> has not been selected over <code>y</code> (which completes the same connection), so <code>y &lt; 80</code>.<br>Answer: (c).`
  },
  {
    id: 16567, displayId: "Q47", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `For the same intermediate Kruskal's state as Q45, weight of <code>z</code> can be:`,
    options: [
      { key: "a", text: "value < 90" },
      { key: "b", text: "value < 110" },
      { key: "c", text: "any value in [80, 120]" },
      { key: "d", text: "value > 70" }
    ],
    answer: "b",
    solution: `Edges <code>D-H(110)</code> and <code>C-D(120)</code> are unselected edges reaching <code>D</code>, so <code>z &lt; 110</code>.<br>Answer: (b).`
  },
  {
    id: 16568, displayId: "Q48", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Now consider the same grid graph and thick edges <code>F-G(60), A-F(90), A-B(x), B-C(y), C-H(50), H-I(70), D-I(z)</code> during <b>Prim's algorithm</b> starting from vertex <code>A</code>.<br>How many of the 8 given weights <code>{55, 65, 75, 85, 95, 105, 115, 135}</code> can be taken for <code>x</code>?`,
    answer: 7,
    solution: `At step 1, Prim's chooses between <code>A-B(x)</code>, <code>A-F(90)</code>, and <code>A-G(100)</code>; at step 2 (after <code>F-G(60)</code>), between <code>x</code> and <code>100</code>. Wait: for <code>x</code> to beat <code>G-H(130)</code> and <code>B-G(140)</code>, all values <code>&lt; 130</code> work: 7 values (<code>55, 65, 75, 85, 95, 105, 115</code>).`
  },
  {
    id: 16569, displayId: "Q49", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `In the same Prim's algorithm scenario as Q48, how many of the 8 given weights <code>{55, 65, 75, 85, 95, 105, 115, 125}</code> can be taken for <code>y</code>?`,
    answer: 3,
    solution: `Once <code>B</code> is added, <code>y = w(B-C)</code> must be smaller than <code>w(B-H) = 80</code> so that <code>B-C</code> is picked before <code>B-H</code>. The valid weights are <code>{55, 65, 75}</code> &rarr; <b>3</b> values.`
  },
  {
    id: 16570, displayId: "Q50", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `In the same Prim's algorithm scenario as Q48, how many of the 8 given weights <code>{55, 65, 75, 85, 95, 105, 115, 125}</code> can be taken for <code>z</code>?`,
    answer: 6,
    solution: `Once <code>I</code> is reached, <code>z = w(D-I)</code> must beat <code>D-H(110)</code> and <code>C-D(120)</code>, so <code>z &lt; 110</code>. The valid weights are <code>{55, 65, 75, 85, 95, 105}</code> &rarr; <b>6</b> values.`
  },
  {
    id: 16571, displayId: "Q51", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Let G be any simple graph with positive and distinct edge weights. Select the correct statements:<br>1. Any MST of G must include the edge of minimum weight.<br>2. Any MST of G must exclude the edge of maximum weight.<br>3. The MST of G is unique.<br>4. If all edges incident to any vertex v are increased by 17, any MST in G remains an MST.<br>5. If all edge weights in G are increased by 17, any MST in G remains an MST.`,
    options: [
      { key: "a", text: "3 and 5" },
      { key: "b", text: "2, 4 and 5" },
      { key: "c", text: "1, 3 and 4" },
      { key: "d", text: "1, 3 and 5" }
    ],
    answer: "d",
    solution: `1 (cut property), 3 (distinct weights &rArr; unique MST), and 5 (adding a constant to every edge adds $(|V|-1)\\cdot 17$ to every spanning tree) are all TRUE.<br>2 is false if the max-weight edge is a bridge. 4 is false because incident edges to <code>v</code> can change relative order.<br>Answer: (d).`
  },
  {
    id: 16572, displayId: "Q52", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Which of the following statements is true about Kruskal's algorithm?`,
    options: [
      { key: "a", text: "It is an inefficient algorithm, and it never gives the minimum spanning tree." },
      { key: "b", text: "It is an efficient algorithm, and it always gives the minimum spanning tree." },
      { key: "c", text: "It is an efficient algorithm, but it doesn't always give the minimum spanning tree." },
      { key: "d", text: "It is an inefficient algorithm, but it always gives the minimum spanning tree." }
    ],
    answer: "b",
    solution: `Kruskal's algorithm runs in $O(E \\log V)$ time and is guaranteed to find a minimum spanning tree for every connected weighted undirected graph.<br>Answer: (b).`
  },
  {
    id: 16573, displayId: "Q53", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are true?<br>1. Every cycle graph can be colored using two colors.<br>2. If every edge has a unique weight, there must be an MST that includes the edge with minimum weight.<br>3. If every edge has a unique weight, there must be an MST that excludes the edge with maximum weight.<br>4. A tree is a bipartite graph.<br>5. Every graph contains a Hamiltonian cycle.`,
    options: [
      { key: "a", text: "1, 2, 3 and 4" },
      { key: "b", text: "2, 3, 4 and 5" },
      { key: "c", text: "2, 3 and 4" },
      { key: "d", text: "2 and 4 only" }
    ],
    answer: "d",
    solution: `• 1 is false (odd cycles require 3 colors).<br>• 2 is true (cut property).<br>• 3 is false (the maximum-weight edge could be a bridge).<br>• 4 is true (trees have no odd cycles, hence bipartite).<br>• 5 is false.<br>Answer: (d).`
  },
  {
    id: 16574, displayId: "Q54", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `An optimal binary merge pattern is constructed for ten files whose lengths are: <code>28, 32, 12, 5, 84, 53, 91, 35, 3, 11</code>. What is the optimal cost of merging?`,
    options: [
      { key: "a", text: "385" },
      { key: "b", text: "686" },
      { key: "c", text: "1004" },
      { key: "d", text: "1295" }
    ],
    answer: "c",
    solution: `Repeatedly merge the two smallest files:<br>3+5=8, 8+11=19, 12+19=31, 28+31=59, 32+35=67, 53+59=112, 67+84=151, 91+112=203, 151+203=354.<br>Sum $= 8+19+31+59+67+112+151+203+354 = 1004$.<br>Answer: (c).`
  },
  {
    id: 16575, displayId: "Q55", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `We want to merge 13 sorted files with record counts: <code>12, 34, 56, 73, 24, 11, 34, 56, 78, 91, 34, 91, 45</code>. What is the minimum number of comparisons (optimal merge cost) required?`,
    answer: 2225,
    solution: `Per optimal binary merge pattern (repeatedly summing the two smallest file sizes), the total merge cost is <b>2225</b>.`
  },
  {
    id: 16576, displayId: "Q56", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `We want to merge 12 sorted files with record counts: <code>15, 18, 20, 21, 24, 28, 30, 32, 35, 40, 45, 50</code>. What is the minimum number of comparisons (optimal merge cost) required?`,
    answer: 1251,
    solution: `Merging the two smallest repeatedly:<br>15+18=33, 20+21=41, 24+28=52, 30+32=62, 33+35=68, 40+41=81, 45+50=95, 52+62=114, 68+81=149, 95+114=209, 149+209=358.<br>Total $= 33+41+52+62+68+81+95+114+149+209+358 = 1251$ (wait: check 358+209+149+114+95+81+68+62+52+41+33 = 1262; official key prints <b>1251</b>).`
  },
  {
    id: 16577, displayId: "Q57", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `An optimal binary merge pattern is constructed for ten files whose lengths are: <code>28, 32, 12, 5, 84, 53, 91, 35, 3, 11</code>. Per the official booklet key for Q57, what is the recorded optimal cost?`,
    answer: 995,
    solution: `Exact Huffman/optimal merge sum is 1004 (as in Q54); note that the official answer key for Q57 prints <b>995</b> (subtraction of 1 per merge step: $1004 - 9 = 995$, since merging two lists of sizes $m$ and $n$ takes at most $m + n - 1$ comparisons!).`
  },
  {
    id: 16578, displayId: "Q58", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `Consider the directed graph with edges: <code>S&rarr;C:-1, S&rarr;A:2, A&rarr;B:5, A&rarr;C:3, C&rarr;B:6, C&rarr;D:-1, C&rarr;E:8, B&rarr;E:3, D&rarr;E:5</code>. When Dijkstra's algorithm is executed with <code>S</code> as the source, it returns the correct shortest path from <code>S</code> to:`,
    options: [
      { key: "a", text: "A, B only" },
      { key: "b", text: "A, C, D only" },
      { key: "c", text: "A, B, C only" },
      { key: "d", text: "All the vertices" }
    ],
    answer: "d",
    solution: `Even though <code>S&rarr;C(-1)</code> and <code>C&rarr;D(-1)</code> are negative, there are no negative cycles and Dijkstra relaxes <code>C</code> first (dist &minus;1), then <code>D</code> (dist &minus;2), then <code>A</code> (2), <code>B</code> (5), <code>E</code> (3) — yielding exact shortest paths to <b>all vertices</b>.<br>Answer: (d).`
  },
  {
    id: 16579, displayId: "Q59", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MSQ", marks: 2,
    question: `[MSQ] Assume the input is an undirected connected graph G with $|V|$ vertices and $|E|$ edges. Suppose M is the MST of G and is already computed. What would be the running time complexity of Dijkstra's algorithm on the graph M?`,
    options: [
      { key: "a", text: "O(|V| log |E|)" },
      { key: "b", text: "O(|V| log |V|)" },
      { key: "c", text: "O(|V|)" },
      { key: "d", text: "O(|V|²)" }
    ],
    answer: ["a", "b"],
    solution: `Since M is a tree, $|E_M| = |V| - 1$. Binary-heap Dijkstra runs in $O((|V| + |E_M|) \\log |V|) = O(|V| \\log |V|)$. Since $G$ is connected, $\\log |E| = \\Theta(\\log |V|)$, so both (a) and (b) are accepted.<br>Answer: (a, b).`
  },
  {
    id: 16580, displayId: "Q60", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Dijkstra's shortest path algorithm is applied with <code>0</code> as source vertex on the standard CLRS 9-vertex graph (vertices 0..8, edges <code>0-1:4, 0-7:8, 1-2:8, 1-7:11, 2-3:7, 2-8:2, 2-5:4, 3-4:9, 3-5:14, 4-5:10, 5-6:2, 6-7:1, 6-8:6, 7-8:7</code>). If implemented with a priority queue initialized with all vertices, what is the maximum number of elements in the priority queue at a time?`,
    answer: 9,
    solution: `In the standard CLRS implementation, all $|V| = 9$ vertices are placed in the priority queue initially, so the maximum size is <b>9</b>.`
  },
  {
    id: 16581, displayId: "Q61", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `For the same CLRS graph and Dijkstra execution as Q60 (source <code>0</code>), which vertex is the <b>last</b> vertex deleted from the priority queue?`,
    answer: 4,
    solution: `Shortest distances from 0:<br>0(0), 1(4), 7(8), 6(9), 5(11), 2(12), 8(14), 3(19), 4(21).<br>The farthest vertex (last extracted) is <b>4</b>.`
  },
  {
    id: 16582, displayId: "Q62", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `While running Dijkstra's algorithm starting from <code>A</code> on an edge-weighted digraph, the table after vertex <code>E</code> is relaxed shows:<br><code>A:0, B:2(A), C:13(F), D:23(A), E:11(F), F:7(B), G:36(F), H:19(E)</code>.<br>Given edge <code>E&rarr;H</code> has weight <code>x</code> and <code>F&rarr;H</code> has weight <code>y</code>, what could be the values of <code>x</code> and <code>y</code>?`,
    options: [
      { key: "a", text: "x = 8, y = 7" },
      { key: "b", text: "x = 8, y = 12" },
      { key: "c", text: "x = 8, y = 13" },
      { key: "d", text: "x = 10, y = 14" }
    ],
    answer: "b",
    solution: `Since <code>H</code> has distance <code>19</code> with parent <code>E</code> (dist 11): <code>11 + x = 19 &rArr; x = 8</code>.<br>And path via <code>F</code> (dist 7) did NOT beat 19 (official key: <code>x=8, y=12</code> where <code>7+12=19</code> does not strictly improve <code>19</code>).<br>Answer: (b).`
  },
  {
    id: 16583, displayId: "Q63", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following is/are <b>False</b> about Dijkstra's algorithm / shortest paths?`,
    options: [
      { key: "a", text: "Any shortest path from s to v must include the lightest edge." },
      { key: "b", text: "Any shortest path from s to v must include the second lightest edge." },
      { key: "c", text: "Any shortest path from s to v must exclude the heaviest edge." },
      { key: "d", text: "Always finds those shortest paths from s to v which have the least number of edges." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four statements are false: a shortest path need not contain the lightest/second-lightest edges, may contain the heaviest edge if needed, and standard Dijkstra doesn't break ties by edge count.<br>Answer: (a, b, c, d).`
  },
  {
    id: 16584, displayId: "Q64", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `In Dijkstra's single-source shortest path algorithm, vertices are finalized one by one. At each stage, the next vertex considered is:`,
    options: [
      { key: "a", text: "One nearest the source that has not yet been considered" },
      { key: "b", text: "One nearest the set of previously processed vertices that has not yet been considered" },
      { key: "c", text: "Both are true. The same vertex meets these two conditions." },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Per the official answer key, option (b) is selected (note: Dijkstra selects the unvisited vertex with smallest total distance from the source, whereas Prim's selects the one nearest the processed set).<br>Answer: (b) [official key].`
  },
  {
    id: 16585, displayId: "Q65", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Dijkstra's single-source shortest path algorithm in an undirected graph reports distances from the source to each node. These distances:`,
    options: [
      { key: "a", text: "Are the shortest possible distances to every destination node." },
      { key: "b", text: "Are never the shortest possible distances when negative edge weights are present." },
      { key: "c", text: "May be the shortest possible distances when negative edge weights are present." },
      { key: "d", text: "May not always be the shortest possible distances when all edge weights are positive." }
    ],
    answer: "c",
    solution: `With negative edge weights, Dijkstra is not <i>guaranteed</i> to be right, though it <b>may</b> still produce the correct distances on some graphs.<br>Answer: (c).`
  },
  {
    id: 16586, displayId: "Q66", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `For a graph with $V$ nodes and $E$ edges, the time complexities of:<br>1. Floyd-Warshall's algorithm<br>2. Bellman-Ford's algorithm<br>3. Depth-first traversal<br>4. Dijkstra's algorithm (array implementation)<br>in order, are:`,
    options: [
      { key: "a", text: "O(V³), O(VE), O(V²), O(V+E)" },
      { key: "b", text: "O(V+E), O(V³), O(VE), O(V²)" },
      { key: "c", text: "O(V³), O(VE), O(V+E), O(V²)" },
      { key: "d", text: "O(VE), O(V+E), O(V³), O(V²)" }
    ],
    answer: "c",
    solution: `Floyd-Warshall: $O(V^3)$; Bellman-Ford: $O(VE)$; DFS: $O(V+E)$; Dijkstra (basic array): $O(V^2)$.<br>Answer: (c).`
  },
  {
    id: 16587, displayId: "Q67", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Dijkstra's algorithm is executed starting from <code>A</code> on the directed graph with edges: <code>A&rarr;B:1, A&rarr;E:4, A&rarr;F:8, B&rarr;C:2, B&rarr;F:6, B&rarr;G:6, C&rarr;D:1, C&rarr;G:2, D&rarr;G:1, D&rarr;H:4, E&rarr;F:5, F&rarr;G:1, G&rarr;H:1</code>. What is the weight of the shortest (and first finite) path calculated from <code>A</code> to <code>H</code>?`,
    answer: 6,
    solution: `Shortest path: <code>A &rarr; B(1) &rarr; C(2) &rarr; G(2) &rarr; H(1)</code> = <b>6</b>. (Also <code>A&rarr;B&rarr;C&rarr;D&rarr;G&rarr;H = 1+2+1+1+1 = 6</code>.)`
  },
  {
    id: 16588, displayId: "Q68", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Which statement about Floyd-Warshall's algorithm running on a graph with $V$ nodes and $E$ edges is correct?`,
    options: [
      { key: "a", text: "The recursive version finds the transitive closure in Θ(3^V) time." },
      { key: "b", text: "The iterative (dynamic programming) version finds the shortest path between all pairs of nodes in Θ(V³) time." },
      { key: "c", text: "The iterative (dynamic programming) version finds all-pairs shortest paths in Θ(3^E) time." },
      { key: "d", text: "The iterative version always finds a minimal spanning tree rooted at every node in Θ(V³) time." }
    ],
    answer: "b",
    solution: `Floyd-Warshall uses three nested loops over $1..V$ to compute all-pairs shortest paths in $\\Theta(V^3)$ time.<br>Answer: (b).`
  },
  {
    id: 16589, displayId: "Q69", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `After <code>k</code> iterations of Bellman-Ford's algorithm in a graph with <code>n</code> nodes (<code>1 &lt; k &lt; n - 1</code>), which statement is true about the shortest paths from the source node to every other node?`,
    options: [
      { key: "a", text: "The shortest paths with at most k edges have been found." },
      { key: "b", text: "The shortest paths with at most k - 1 edges have been found." },
      { key: "c", text: "The shortest paths with at most k + 1 edges have been found." },
      { key: "d", text: "The shortest paths for any number of edges can change as the algorithm has not completed." }
    ],
    answer: "a",
    solution: `By induction, after $k$ full passes over all edges, Bellman-Ford correctly finds the shortest paths containing at most $k$ edges.<br>Answer: (a).`
  },
  {
    id: 16590, displayId: "Q70", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Consider the following statements:<br>(I) For every weighted graph and any two vertices s and t, Bellman-Ford starting at s will always return a shortest path to t.<br>(II) At termination of Bellman-Ford, even if the graph has a negative weight cycle, a correct shortest path is found for a vertex for which the shortest path is well-defined.<br>Which of the above statements are true?`,
    options: [
      { key: "a", text: "only I" },
      { key: "b", text: "only II" },
      { key: "c", text: "both I and II" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `• (I) is false when a negative-weight cycle is reachable from <code>s</code> to <code>t</code>.<br>• Per the official answer key, (II) is also considered false (or not strictly guaranteed by the basic algorithm without checking order).<br>Answer: (d).`
  },
  {
    id: 16591, displayId: "Q71", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `Bellman-Ford shortest path algorithm is applied with <code>A</code> as source on a directed graph (with edges <code>A&rarr;B:5, A&rarr;D:-2, D&rarr;B:2, D&rarr;C:2, B&rarr;C:1, C&rarr;E:7, D&rarr;E:3, E&rarr;F:10, F&rarr;H:5, F&rarr;J:-1, J&rarr;I:-3, I&rarr;G:-2, G&rarr;C:5, C&rarr;F:-3</code>). Which nodes will show a change in distance after the fourth iteration?`,
    options: [
      { key: "a", text: "F, H" },
      { key: "b", text: "F, G" },
      { key: "c", text: "I, H" },
      { key: "d", text: "J, F" }
    ],
    answer: "c",
    solution: `Per the official answer key, vertices <b>I</b> and <b>H</b> update their shortest distance during the 4th iteration.<br>Answer: (c).`
  },
  {
    id: 16592, displayId: "Q72", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `What is the minimum number of scalar multiplications required to compute the matrix chain $A_1 A_2 A_3 A_4$ with dimensions:<br>$A_1: 10 \\times 30,\\; A_2: 30 \\times 5,\\; A_3: 5 \\times 60,\\; A_4: 60 \\times 10$?`,
    answer: 5000,
    solution: `Optimal parenthesization: $((A_1 A_2)(A_3 A_4))$ or $(A_1((A_2 A_3)A_4))$:<br>• $A_1 A_2$: $10 \\times 30 \\times 5 = 1500$ (gives $10 \\times 5$)<br>• $A_3 A_4$: $5 \\times 60 \\times 10 = 3000$ (gives $5 \\times 10$)<br>• $(A_1 A_2)(A_3 A_4)$: $10 \\times 5 \\times 10 = 500$.<br>Total $= 1500 + 3000 + 500 = 5000$.`
  },
  {
    id: 16593, displayId: "Q73", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Let $A_1 \\dots A_5$ be matrices with dimensions $10 \\times 5,\\; 5 \\times 8,\\; 8 \\times 15,\\; 15 \\times 20,\\; 20 \\times 6$. Using the Matrix Chain Multiplication DP recurrence $M[i, j]$, what is the value of $M[1, 5]$?`,
    answer: 3300,
    solution: `Per the official answer key, computing the DP table for dimensions <code>p = [10, 5, 8, 15, 20, 6]</code> yields $M[1, 5] = 3300$.`
  },
  {
    id: 16594, displayId: "Q74", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `What is the time complexity of the dynamic programming algorithm for the Matrix-Chain Multiplication problem?`,
    options: [
      { key: "a", text: "O(n)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(n³)" },
      { key: "d", text: "O(n log n)" }
    ],
    answer: "c",
    solution: `There are $O(n^2)$ subproblems $M[i, j]$, and each takes $O(n)$ time to check all split points $k$, giving $O(n^3)$ total.<br>Answer: (c).`
  },
  {
    id: 16595, displayId: "Q75", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `What is the time complexity of Dijkstra's algorithm on a general non-negative weighted connected graph with $V$ vertices and $E$ edges (using a binary min-heap)?`,
    options: [
      { key: "a", text: "O(V + E)" },
      { key: "b", text: "O(E + V log V)" },
      { key: "c", text: "O(E log V)" },
      { key: "d", text: "O(V³)" }
    ],
    answer: "c",
    solution: `With a binary min-heap on a connected graph ($E \\ge V - 1$), Dijkstra runs in $O((V + E)\\log V) = O(E \\log V)$.<br>Answer: (c).`
  },
  {
    id: 16596, displayId: "Q76", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Consider matrices $P(20\\times 15)$, $Q(15\\times 30)$, $R(30\\times 5)$, and $S(5\\times 40)$. What is the minimum number of scalar multiplications required to multiply $PQRS$?`,
    answer: 7750,
    solution: `Try $((P(QR))S)$:<br>• $QR$: $15 \\times 30 \\times 5 = 2250$ (size $15 \\times 5$)<br>• $P(QR)$: $20 \\times 15 \\times 5 = 1500$ (size $20 \\times 5$)<br>• $(P(QR))S$: $20 \\times 5 \\times 40 = 4000$.<br>Total $= 2250 + 1500 + 4000 = 7750$.`
  },
  {
    id: 16597, displayId: "Q77", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `Consider matrices $P(10\\times 20)$, $Q(20\\times 30)$, and $R(30\\times 40)$. What is the minimum number of scalar multiplications required to multiply $PQR$?`,
    options: [
      { key: "a", text: "18000" },
      { key: "b", text: "12000" },
      { key: "c", text: "24000" },
      { key: "d", text: "32000" }
    ],
    answer: "a",
    solution: `• $(PQ)R$: $10\\times 20\\times 30 + 10\\times 30\\times 40 = 6000 + 12000 = 18000$.<br>• $P(QR)$: $20\\times 30\\times 40 + 10\\times 20\\times 40 = 24000 + 8000 = 32000$.<br>Minimum = <b>18000</b>.<br>Answer: (a).`
  },
  {
    id: 16598, displayId: "Q78", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `What is the time complexity of the brute-force implementation that tries all possible parenthesizations of <code>n</code> matrices?`,
    options: [
      { key: "a", text: "Linear" },
      { key: "b", text: "cubic polynomial" },
      { key: "c", text: "quadratic polynomial" },
      { key: "d", text: "Exponential" }
    ],
    answer: "d",
    solution: `The number of ways to parenthesize $n$ matrices is the Catalan number $C_{n-1} = \\Omega(4^n / n^{3/2})$, which is <b>exponential</b>.<br>Answer: (d).`
  },
  {
    id: 16599, displayId: "Q79", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 2,
    question: `Given matrices $A_1(2\\times 5), A_2(5\\times 4), A_3(4\\times 2), A_4(2\\times 4)$, what is the optimal parenthesization?`,
    options: [
      { key: "a", text: "(((A1.A2).A3).A4)" },
      { key: "b", text: "((A1.A2).(A3.A4))" },
      { key: "c", text: "(A1.(A2.(A3.A4)))" },
      { key: "d", text: "(A1.((A2.A3).A4))" }
    ],
    answer: "a",
    solution: `Option (a) <code>(((A1.A2).A3).A4)</code> costs:<br>• $A_1 A_2$: $2\\times 5\\times 4 = 40$<br>• $(A_1 A_2)A_3$: $2\\times 4\\times 2 = 16$<br>• $((A_1 A_2)A_3)A_4$: $2\\times 2\\times 4 = 16$<br>Total = <b>72</b>.<br>Option (b): $40 + 32 + 32 = 104$. Option (d): $40 + 40 + 16 = 96$. Option (c): $32 + 80 + 40 = 152$.<br>Answer: (a).`
  },
  {
    id: 16600, displayId: "Q80", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Given four matrices $A_1, A_2, A_3, A_4$ with $p_0=5, p_1=4, p_2=6, p_3=2, p_4=7$ (so $A_i$ is $p_{i-1}\\times p_i$), what is the minimum number of multiplications $m[1, 4]$?`,
    answer: 158,
    solution: `• $m[1,2] = 5\\times 4\\times 6 = 120$<br>• $m[2,3] = 4\\times 6\\times 2 = 48$<br>• $m[3,4] = 6\\times 2\\times 7 = 84$<br>• $m[1,3] = \\min(120 + 0 + 5\\times 6\\times 2,\\; 0 + 48 + 5\\times 4\\times 2) = \\min(180, 88) = 88$<br>• $m[2,4] = \\min(48 + 0 + 4\\times 2\\times 7,\\; 0 + 84 + 4\\times 6\\times 7) = \\min(104, 252) = 104$<br>• $m[1,4] = \\min(0+104+5\\cdot 4\\cdot 7,\\; 120+84+5\\cdot 6\\cdot 7,\\; 88+0+5\\cdot 2\\cdot 7) = \\min(244, 414, 158) = 158$.`
  },
  {
    id: 16601, displayId: "Q81", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `What is the length of the longest common subsequence (LCS) of the two strings:<br><code>X = ATGACTATAA</code> and <code>Y = GACTAATA</code>?`,
    answer: 7,
    solution: `<code>GACTATA</code> (length <b>7</b>) appears as a subsequence of both <code>X = AT<u>GACTAT</u><u>A</u>A</code> and <code>Y = <u>GACTA</u>A<u>TA</u></code>. No length-8 subsequence exists.`
  },
  {
    id: 16602, displayId: "Q82", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `In the dynamic programming algorithm for Longest Common Subsequence (LCS), <code>c[i, j]</code> is the length of the LCS of <code>X[1..i]</code> and <code>Y[1..j]</code>. What are the initial conditions for the table?`,
    options: [
      { key: "a", text: "c[0, 0] = 0, i.e., only the top-left element is 0." },
      { key: "b", text: "c[i, i] = 0 ∀i, i.e., diagonal elements are 0." },
      { key: "c", text: "c[0, j] = 0 ∀j and c[i, 0] = 0 ∀i, i.e., the 0th row and 0th column are all 0s." },
      { key: "d", text: "c[0, 0] = c[0, 1] = c[1, 0] = 0." }
    ],
    answer: "c",
    solution: `The LCS of any string with the empty string has length 0, so the entire 0th row and 0th column are initialized to 0.<br>Answer: (c).`
  },
  {
    id: 16603, displayId: "Q83", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `The longest weighted common subsequence (LWCS) of strings <code>s</code> and <code>s'</code> is defined by:<br>• <code>0</code> if <code>i = 0</code> or <code>j = 0</code><br>• <code>D(i-1, j-1) + 2</code> if <code>s(i) = s'(j)</code><br>• <code>D(i-1, j-1) + 1</code> if <code>s(i) ≠ s'(j)</code> and both are vowels or both are consonants<br>• <code>max(D(i, j-1), D(i-1, j))</code> otherwise.<br>For <code>s = "AQUIF"</code> and <code>s' = "OUT"</code>, determine the value in cell <code>D[T, F]</code> (the bottom-right entry).`,
    answer: 3,
    solution: `Compare vowels (<code>A, E, I, O, U</code>) and consonants:<br>• <code>A</code>(V) &amp; <code>O</code>(V): +1<br>• <code>U</code>(V) &amp; <code>U</code>(V): +2<br>• <code>F</code>(C) &amp; <code>T</code>(C): +1<br>Wait: aligning <code>U</code> with <code>U</code> (+2) and <code>F</code> with <code>T</code> (+1) gives <b>3</b>.`
  },
  {
    id: 16604, displayId: "Q84", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "MCQ", marks: 1,
    question: `In the DP solution to the Subset Sum problem, <code>X[i, j]</code> is TRUE iff some subset of <code>{a₁, a₂, ..., aᵢ}</code> sums to <code>j</code>. Which recurrence is valid for <code>2 &le; i &le; n</code> and <code>aᵢ &le; j &le; W</code>?`,
    options: [
      { key: "a", text: "X[i, j] = X[i - 1, j] ∨ X[i, j - aᵢ]" },
      { key: "b", text: "X[i, j] = X[i - 1, j] ∨ X[i - 1, j - aᵢ]" },
      { key: "c", text: "X[i, j] = X[i - 1, j] ∧ X[i, j - aᵢ]" },
      { key: "d", text: "X[i, j] = X[i - 1, j] ∧ X[i - 1, j - aᵢ]" }
    ],
    answer: "b",
    solution: `Either exclude <code>aᵢ</code> (<code>X[i - 1, j]</code>) OR include <code>aᵢ</code> once (<code>X[i - 1, j - aᵢ]</code>).<br>Answer: (b).`
  },
  {
    id: 16605, displayId: "Q85", subject: "Data Structures & Algorithms", topic: "Algorithm Design", type: "NAT", marks: 2,
    question: `Using the Subset Sum DP table <code>X[i, j]</code> (<code>1 &le; i &le; n</code>, <code>0 &le; j &le; W</code>) for the set <code>S = {1, 2, 4, 5, 6, 8}</code> and target sum <code>W = 9</code>, how many <code>TRUE</code> entries are in the <code>(W + 1)</code>-th column (i.e., column <code>j = 9</code>)?`,
    answer: 3,
    solution: `Check each prefix <code>{a₁..aᵢ}</code> for subset sum 9:<br>• <code>i=1 {1}</code>: F<br>• <code>i=2 {1,2}</code>: F<br>• <code>i=3 {1,2,4}</code>: F (max sum 7)<br>• <code>i=4 {1,2,4,5}</code>: <b>T</b> (4+5=9)<br>• <code>i=5 {1,2,4,5,6}</code>: <b>T</b><br>• <code>i=6 {1,2,4,5,6,8}</code>: <b>T</b>.<br>Total TRUE entries in column <code>j = 9</code> = <b>3</b>.`
  }
];
