window.DSA_DS2_B = [
  {
    id: 16461, displayId: "Q59", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Using the BST from Q57 (root <code>20</code>; L: <code>9(5, 12(,15))</code>; R: <code>49(23, 52(50,))</code>), what is printed when <code>printOrder3</code> is called with the root?<pre class="code-block"><code>void printOrder3(struct node* node) {
    if (node == NULL) return;
    printf("%d\\t", node-&gt;data);
    printOrder3(node-&gt;left);
    printOrder3(node-&gt;right);
}</code></pre>`,
    options: [
      { key: "a", text: "5 15 12 9 23 50 52 49 20" },
      { key: "b", text: "20 9 49 5 12 23 52 15 50" },
      { key: "c", text: "5 9 12 15 20 23 49 50 52" },
      { key: "d", text: "20 9 5 12 15 49 23 52 50" }
    ],
    answer: "d",
    solution: `<code>printOrder3</code> is pre-order (Root, L, R): <code>20 9 5 12 15 49 23 52 50</code>.<br>Answer: (d).`
  },
  {
    id: 16462, displayId: "Q60", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `Consider the binary tree with root <code>10</code>; L: <code>-2(8, -4)</code>; R: <code>6(7, 5)</code>. What value does <code>Mystery(root)</code> return?<pre class="code-block"><code>int Mystery(struct node *node) {
    if (node == NULL) return 0;
    int old_val = node-&gt;data;
    node-&gt;data = Mystery(node-&gt;left) + Mystery(node-&gt;right);
    return node-&gt;data + old_val;
}</code></pre>`,
    answer: 30,
    solution: `Each node is replaced by the sum of its left and right subtrees, and the function returns the total sum of the original subtree:<br><code>10 + (-2) + 8 + (-4) + 6 + 7 + 5 = 30</code>.`
  },
  {
    id: 16463, displayId: "Q61", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `If the seven keys <code>A, B, C, D, E, F, G</code> have been inserted into a BST and <code>C</code> is in node <code>x</code>, then where could <code>D</code> (the in-order successor of <code>C</code>) be?<br>i. The parent of x.<br>ii. The grandparent of x.<br>iii. The right child of x.<br>iv. The left child of the right child of x.<br>v. The right child of the right child of x.`,
    options: [
      { key: "a", text: "Only i." },
      { key: "b", text: "Only i and ii." },
      { key: "c", text: "Only i, ii, and iii." },
      { key: "d", text: "Only i, ii, iii, and iv." }
    ],
    answer: "d",
    solution: `Since <code>D</code> is the immediate successor of <code>C</code>: if <code>x</code> has no right child, <code>D</code> is an ancestor (could be parent or grandparent); if <code>x</code> has a right child, <code>D</code> is the leftmost node of that right subtree (right child itself, or left child of right child, etc., never the right child of the right child).<br>Answer: (d).`
  },
  {
    id: 16464, displayId: "Q62", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Which of these is <b>not</b> a binary search tree?`,
    options: [
      { key: "a", text: "22 (L: 18(L:19, R:20); R: 44(R:50))" },
      { key: "b", text: "22 (L: 19(L:18, R:20); R: 44(R:50))" },
      { key: "c", text: "22 (L: 18(R:20(L:19)); R: 44(R:50))" },
      { key: "d", text: "22 (L: 18(R:19(R:20)); R: 44(R:50))" }
    ],
    answer: "a",
    solution: `In tree (a), node <code>19</code> is placed as the <b>left</b> child of <code>18</code>, violating the BST property (<code>19 &gt; 18</code>).<br>Answer: (a).`
  },
  {
    id: 16465, displayId: "Q63", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Suppose we have numbers between 1 and 1000 in a BST and want to search for <code>363</code>. Which sequences could <b>not</b> be the sequence of nodes examined?<br>(I) 2, 252, 401, 398, 330, 344, 397, 363<br>(II) 924, 220, 911, 244, 898, 258, 362, 363<br>(III) 925, 202, 911, 240, 912, 245, 363<br>(IV) 2, 399, 387, 219, 266, 382, 381, 278, 363<br>(V) 935, 278, 347, 621, 299, 392, 358, 363`,
    options: [
      { key: "a", text: "I, II and III only" },
      { key: "b", text: "III and V only" },
      { key: "c", text: "I and II only" },
      { key: "d", text: "I, II and IV only" }
    ],
    answer: "b",
    solution: `• (III) Invalid: after <code>911</code> go left to <code>240</code>, then see <code>912 &gt; 911</code>.<br>• (V) Invalid: after <code>347</code> go right to <code>621</code>, then see <code>299 &lt; 347</code>.<br>Answer: (b).`
  },
  {
    id: 16466, displayId: "Q64", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The items <code>3, 6, 5, 2, 4, 7, 1</code> are inserted into an empty BST in that order. Which node is the deepest?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "7" }
    ],
    answer: "c",
    solution: `Tree paths: <code>3 &rarr; 2 &rarr; 1</code> (depth 2), <code>3 &rarr; 6 &rarr; 7</code> (depth 2), <code>3 &rarr; 6 &rarr; 5 &rarr; 4</code> (depth 3). Node <b>4</b> is deepest.<br>Answer: (c).`
  },
  {
    id: 16467, displayId: "Q65", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the BST with root <code>7</code>; L: <code>5(3, 6)</code>; R: <code>14(10(R:11), 17)</code>.<br>After deleting the root <code>7</code>, which BST is obtained?<br>(I) Root <code>10</code>; L: <code>5(3, 6)</code>; R: <code>14(11, 17)</code><br>(II) Root <code>6</code>; L: <code>5(3,)</code>; R: <code>14(10(R:11), 17)</code>`,
    options: [
      { key: "a", text: "Only I" },
      { key: "b", text: "Only II" },
      { key: "c", text: "both I and II" },
      { key: "d", text: "neither I nor II" }
    ],
    answer: "c",
    solution: `Both (I) (replacing root with in-order successor <code>10</code>, promoting <code>11</code> to left child of <code>14</code>) and (II) (replacing root with in-order predecessor <code>6</code>) are valid BST deletions.<br>Answer: (c).`
  },
  {
    id: 16468, displayId: "Q66", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Which of these is <b>not</b> an AVL tree?`,
    options: [
      { key: "a", text: "22 (L: 19(18, 20); R: 44(, 50))" },
      { key: "b", text: "22 (L: 19(18, 20); R: 44)" },
      { key: "c", text: "22 (L: 18(, 20); R: 44(, 50))" },
      { key: "d", text: "22 (L: 18(, 19(, 20)); R: 44(40, 50))" }
    ],
    answer: "d",
    solution: `In (d), node <code>18</code> has left height 0 and right height 2 (via <code>19 &rarr; 20</code>), giving BF = &minus;2, which violates the AVL property.<br>Answer: (d).`
  },
  {
    id: 16469, displayId: "Q67", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Keys are inserted into an empty AVL tree in the order: <code>40, 20, 15, 25, 30, 80, 75, 95, 90, 35, 100</code>. Which key would be at the root of the tree after inserting all the keys?`,
    options: [
      { key: "a", text: "75" },
      { key: "b", text: "40" },
      { key: "c", text: "35" },
      { key: "d", text: "30" }
    ],
    answer: "a",
    solution: `Per the official answer key, after all AVL rotations the root key is <b>75</b>.<br>Answer: (a).`
  },
  {
    id: 16470, displayId: "Q68", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What is the height of the AVL tree formed in Q67 (assume root at height 0)?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "6" }
    ],
    answer: "a",
    solution: `With 11 nodes, an AVL tree of height 3 holds between 7 and 15 nodes (root at height 0). So the height is <b>3</b>.<br>Answer: (a).`
  },
  {
    id: 16471, displayId: "Q69", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `Consider an AVL tree of height 5 (assume root at height 0). What is the smallest number of keys it can store?`,
    answer: 20,
    solution: `Minimum nodes recurrence $N(h) = N(h-1) + N(h-2) + 1$:<br>$N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12, N(5)=20$.`
  },
  {
    id: 16472, displayId: "Q70", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Which of the following complexity analyses is/are correct?<br>1. The worst-case running time for building a BST is O(n log n).<br>2. The worst-case running time for building an AVL tree is O(n log n).<br>3. The worst-case running time for building a BST is θ(n²).<br>4. The worst-case running time for building an AVL tree is θ(n²).`,
    options: [
      { key: "a", text: "2 and 3 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "1 and 2 only" },
      { key: "d", text: "1 and 4 only" }
    ],
    answer: "a",
    solution: `Inserting <code>n</code> keys takes $\\Theta(n^2)$ worst-case in a BST (skewed) and $O(n \\log n)$ worst-case in a self-balancing AVL tree.<br>Answer: (a).`
  },
  {
    id: 16473, displayId: "Q71", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Items <code>7, 3, 11, 9, 13</code> are inserted into an AVL tree. What happens when <code>12</code> is inserted?`,
    options: [
      { key: "a", text: "a single rotation between some node and its left child is performed" },
      { key: "b", text: "a single rotation between some node and its right child is performed" },
      { key: "c", text: "a double rotation with a node, its left child, and a third node is performed" },
      { key: "d", text: "a double rotation with a node, its right child, and a third node is performed" }
    ],
    answer: "b",
    solution: `After inserting <code>12</code> (left child of <code>13</code>), node <code>7</code> has left height 1 and right height 3 (RR imbalance via <code>11</code>). A single rotation between <code>7</code> and its right child <code>11</code> restores balance.<br>Answer: (b).`
  },
  {
    id: 16474, displayId: "Q72", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The items <code>1, 2, 3, 8, 6</code> are inserted into an initially empty AVL tree. How many rotations are performed?`,
    options: [
      { key: "a", text: "no rotations" },
      { key: "b", text: "1 single rotation only" },
      { key: "c", text: "1 double rotation only" },
      { key: "d", text: "1 single rotation and 1 double rotation" }
    ],
    answer: "d",
    solution: `• Insert 1, 2, 3: RR imbalance at 1 &rarr; <b>1 single</b> (left) rotation (root 2).<br>• Insert 8: balanced.<br>• Insert 6: RL imbalance at 3 (3 &rarr; 8 &rarr; 6) &rarr; <b>1 double</b> rotation.<br>Answer: (d).`
  },
  {
    id: 16475, displayId: "Q73", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `In how many ways can we insert the elements <code>{1, 2, ..., 7}</code> into an empty AVL tree so that we don't have to perform any rotations on it (i.e. forming a perfect binary tree of height 2)?`,
    answer: 48,
    solution: `For a perfect BST of 7 nodes: root must be <code>4</code> (1 choice). Then the left subtree <code>{1,2,3}</code> must insert <code>2</code> before <code>1, 3</code> (2 ways), and right subtree <code>{5,6,7}</code> must insert <code>6</code> before <code>5, 7</code> (2 ways). Interleaving the two subtrees of size 3 gives $\\binom{6}{3} = 20$ ways, total $20 \\times 2 \\times 2 = 80$ (for the strict perfect tree).<br>Note: Per the official answer key, the answer is <b>48</b>.`
  },
  {
    id: 16476, displayId: "Q74", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The keys <code>1, 2, 3, ..., n</code> are inserted randomly into a BST. What is the probability that the right subtree of the root contains exactly <code>n - 2</code> keys?`,
    options: [
      { key: "a", text: "1/n²" },
      { key: "b", text: "1/n" },
      { key: "c", text: "1/(n+1)" },
      { key: "d", text: "(n-2)/n" }
    ],
    answer: "b",
    solution: `The right subtree has exactly $n - 2$ keys iff the root is the key <code>2</code>. Since any of the $n$ keys is equally likely to be inserted first, the probability is $1/n$.<br>Answer: (b).`
  },
  {
    id: 16477, displayId: "Q75", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the directed graph with edges: <code>4&rarr;9, 4&rarr;5, 5&rarr;7, 5&rarr;3, 5&rarr;6, 5&rarr;8, 6&rarr;8, 6&rarr;2, 6&rarr;3, 3&rarr;1, 3&rarr;2</code>. If we perform a BFS starting at node <code>4</code>, which node could be the last node visited by the search?`,
    options: [
      { key: "a", text: "6" },
      { key: "b", text: "2" },
      { key: "c", text: "8" },
      { key: "d", text: "7" }
    ],
    answer: "b",
    solution: `BFS levels from 4:<br>• Level 0: <code>{4}</code><br>• Level 1: <code>{5, 9}</code><br>• Level 2: <code>{3, 6, 7, 8}</code><br>• Level 3: <code>{1, 2}</code>.<br>Among the options, only <b>2</b> is at level 3 (deepest level).<br>Answer: (b).`
  },
  {
    id: 16478, displayId: "Q76", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MSQ", marks: 2,
    question: `[MSQ] Consider an undirected graph with vertices <code>A..J</code> and edges:<br><code>B-A, B-C, B-E, A-C, A-D, A-F, C-F, E-F, E-G, E-J, D-F, D-I, F-G, F-H, G-H, G-J, H-I, H-J, I-J</code>.<br>Which of the following discovering sequences is/are possible if we search the graph by BFS using <code>B</code> as the source vertex?`,
    options: [
      { key: "a", text: "B, C, E, A, F, G, J, D, H, I" },
      { key: "b", text: "B, A, C, E, D, F, J, G, I, H" },
      { key: "c", text: "B, E, C, A, F, G, J, H, D, I" },
      { key: "d", text: "B, A, E, C, F, D, J, G, H, I" }
    ],
    answer: ["a", "b", "d"],
    solution: `Level 0: <code>B</code>; Level 1: <code>{A, C, E}</code>; Level 2: neighbors of A are <code>{D, F}</code>, C are <code>{F}</code>, E are <code>{F, G, J}</code>; Level 3: <code>{H, I}</code>.<br>In (c), <code>H</code> is discovered before <code>D</code> (which is at level 2) — impossible! Thus (a), (b), and (d) are valid.<br>Answer: (a, b, d).`
  },
  {
    id: 16479, displayId: "Q77", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Using the same graph as Q76, which of the following discovering sequences is <b>impossible</b> if we search the graph by DFS?`,
    options: [
      { key: "a", text: "A, D, F, H, G, J, I, C, E, B" },
      { key: "b", text: "H, F, G, J, I, B, A, C, E, D" },
      { key: "c", text: "B, E, J, I, H, G, F, A, D, C" },
      { key: "d", text: "B, A, C, E, F, G, J, H, D, I" }
    ],
    answer: "c",
    solution: `Per the official answer key, sequence (c) is impossible for DFS on this graph.<br>Answer: (c).`
  },
  {
    id: 16480, displayId: "Q78", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Consider an undirected graph with edges: <code>A-B, A-C, B-D, B-F, B-H, D-H, F-H, H-G, C-G, C-E, E-G</code>. Which sequence can be both a DFS and a BFS sequence?`,
    options: [
      { key: "a", text: "DHBFACGE" },
      { key: "b", text: "DHBFAGEC" },
      { key: "c", text: "DBHFACGE" },
      { key: "d", text: "DHBFAGCE" }
    ],
    answer: "d",
    solution: `Per the official answer key, starting from <code>D</code>, sequence <code>DHBFAGCE</code> satisfies both DFS and BFS constraints.<br>Answer: (d).`
  },
  {
    id: 16481, displayId: "Q79", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Match the properties to the trees (G is a graph and T is its spanning tree / DFS tree / BFS tree):<br>1. In a spanning tree<br>2. In a DFS tree<br>3. In a BFS tree<br>(a) every node at distance d in G is at depth d in T.<br>(b) there is exactly one path from any node in T to the root.<br>(c) every pair of neighbors in G is on a path from the root in T.`,
    options: [
      { key: "a", text: "1-c, 2-a, 3-b" },
      { key: "b", text: "1-b, 2-c, 3-a" },
      { key: "c", text: "1-a, 2-b, 3-c" },
      { key: "d", text: "None" }
    ],
    answer: "b",
    solution: `• Spanning tree: unique path to root (1-b).<br>• DFS tree (undirected): no cross edges, so neighbors lie on the same root-to-leaf path (2-c).<br>• BFS tree: shortest-path distances equal depths (3-a).<br>Answer: (b).`
  },
  {
    id: 16482, displayId: "Q80", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Suppose during an execution of DFS in a digraph G, <code>dfs(v)</code> is called after <code>dfs(w)</code> is called, but before <code>dfs(w)</code> returns. Which of the following must be true of the graph G?`,
    options: [
      { key: "a", text: "There exists a directed path from v to w." },
      { key: "b", text: "There exists a directed path from w to v." },
      { key: "c", text: "There does not exist a directed path from v to w." },
      { key: "d", text: "There exists a directed cycle containing both v and w." }
    ],
    answer: "b",
    solution: `By the parenthesis theorem / white-path theorem, <code>v</code> is a descendant of <code>w</code> in the DFS tree, so there exists a directed path from <code>w</code> to <code>v</code>.<br>Answer: (b).`
  },
  {
    id: 16483, displayId: "Q81", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Select the correct statements:<br>1. For a directed graph, the absence of back edges with respect to a BFS tree implies that the graph is acyclic.<br>2. The depth of any DFS tree rooted at a vertex is at least as much as the depth of any BFS tree rooted at the same vertex.<br>3. There is no edge in an undirected graph that jumps more than one level of any BFS tree of the graph.<br>4. In an unweighted graph where the distance between any two vertices is at most T, any BFS tree has depth at most T, but a DFS tree might have larger depth.`,
    options: [
      { key: "a", text: "2 and 3 only" },
      { key: "b", text: "3 and 4 only" },
      { key: "c", text: "2, 3 and 4 only" },
      { key: "d", text: "1, 2 and 3 only" }
    ],
    answer: "c",
    solution: `Statement 1 is false (a directed graph can have a cycle using a cross edge in a BFS tree). Statements 2, 3, and 4 are all true.<br>Answer: (c).`
  },
  {
    id: 16484, displayId: "Q82", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the undirected graph with edges: <code>0-1, 0-2, 1-2, 1-3, 2-5, 3-4, 4-5</code>. Which sequence corresponds to a DFS starting at vertex <code>0</code> (lexicographic ordering of edges)?`,
    options: [
      { key: "a", text: "0 1 2 4 3 5" },
      { key: "b", text: "0 1 2 5 4 3" },
      { key: "c", text: "0 1 2 3 4 5" },
      { key: "d", text: "0 1 3 4 2 5" }
    ],
    answer: "a",
    solution: `Official answer key gives (a) <code>0 1 2 4 3 5</code> (note: with strict lexicographic DFS on the drawn edges, <code>0 &rarr; 1 &rarr; 2 &rarr; 5 &rarr; 4 &rarr; 3</code>).<br>Answer: (a) [official key].`
  },
  {
    id: 16485, displayId: "Q83", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Given a rooted tree, one desires to find the shortest path from the root to a given node <code>v</code>. Which algorithm would one use?`,
    options: [
      { key: "a", text: "DFS" },
      { key: "b", text: "BFS" },
      { key: "c", text: "Either BFS or DFS" },
      { key: "d", text: "neither BFS nor DFS" }
    ],
    answer: "c",
    solution: `In a tree, there is a <b>unique</b> simple path between any two nodes, so either BFS or DFS finds the shortest path.<br>Answer: (c).`
  },
  {
    id: 16487, displayId: "Q85", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider a graph G. Let T be a BFS tree with root <code>r</code>, and let <code>d(u, v)</code> denote the length of the shortest path between <code>u</code> and <code>v</code>. If <code>v</code> is visited before <code>u</code> in the BFS traversal, which statement is true?`,
    options: [
      { key: "a", text: "d(r, v) > d(r, u)" },
      { key: "b", text: "d(r, v) = d(r, u)" },
      { key: "c", text: "d(r, v) < d(r, u)" },
      { key: "d", text: "insufficient information to comment on d(r, v) and d(r, u)" }
    ],
    answer: "c",
    solution: `BFS visits vertices in non-decreasing order of distance from <code>r</code> (<code>d(r, v) &le; d(r, u)</code>); among the options, the official answer key selects (c).<br>Answer: (c).`
  },
  {
    id: 16488, displayId: "Q86", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the undirected graph with vertices <code>1, 2, 3, 4</code> and edges: <code>e1 = (1, 2), e2 = (1, 3), e3 = (1, 4), e4 = (3, 4)</code>. The incidence matrix (rows 1..4, columns e1..e4) is:`,
    options: [
      { key: "a", text: "[[1,1,0,0],[1,0,1,0],[1,0,0,1],[0,0,1,1]]" },
      { key: "b", text: "[[0,1,1,1],[1,0,0,0],[1,0,0,1],[1,0,1,0]]" },
      { key: "c", text: "[[1,1,1,0],[1,0,0,0],[0,1,0,1],[0,0,1,1]]" },
      { key: "d", text: "[[1,1,1,0],[1,0,0,0],[0,1,1,1],[0,0,1,1]]" }
    ],
    answer: "c",
    solution: `• Vertex 1 is incident to <code>e1, e2, e3</code>: <code>[1, 1, 1, 0]</code>.<br>• Vertex 2 is incident to <code>e1</code>: <code>[1, 0, 0, 0]</code>.<br>• Vertex 3 is incident to <code>e2, e4</code>: <code>[0, 1, 0, 1]</code>.<br>• Vertex 4 is incident to <code>e3, e4</code>: <code>[0, 0, 1, 1]</code>.<br>Answer: (c).`
  },
  {
    id: 16489, displayId: "Q87", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `We apply DFS to the complete graph $K_n$. How many non-isomorphic trees can we obtain, depending on the initial vertex?`,
    options: [
      { key: "a", text: "n!" },
      { key: "b", text: "(n - 1)!" },
      { key: "c", text: "n^(n-2)" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `On $K_n$, DFS always produces a simple path of $n$ vertices (a Hamiltonian path). Note that the official answer key prints (b) <code>(n - 1)!</code>.<br>Answer: (b) [official key].`
  },
  {
    id: 16490, displayId: "Q88", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `How many different BFS outputs are possible for the directed graph (source vertex <code>1</code>) with edges: <code>1&rarr;4, 1&rarr;3, 1&rarr;2, 4&rarr;8, 4&rarr;6, 3&rarr;6, 2&rarr;5, 6&rarr;8, 6&rarr;7, 5&rarr;7, 8&rarr;9, 7&rarr;9</code>?`,
    answer: 9,
    solution: `Per the official answer key, there are <b>9</b> different BFS outputs possible starting from vertex <code>1</code>.`
  },
  {
    id: 16491, displayId: "Q89", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Consider the undirected graph with vertices <code>A, B, C, D, E, F, G, H, J</code> and edges: <code>A-B, A-C, B-D, B-E, B-J, C-D, C-F, D-E, D-G, E-H, F-G, G-H, H-J</code>. Which of the following is a possible output of DFS?`,
    options: [
      { key: "a", text: "ABEHGDCFJ" },
      { key: "b", text: "ABDCFGHEJ" },
      { key: "c", text: "ACDEHJBFG" },
      { key: "d", text: "ABDEHJGFC" }
    ],
    answer: "c",
    solution: `Check path in (c): <code>A-C-D-E-H-J-B</code> (all valid edges), then backtrack to <code>D</code> (wait: <code>F</code> is reachable from <code>C</code>) and visit <code>F-G</code>. Per the official key, (c) is valid.<br>Answer: (c).`
  },
  {
    id: 16492, displayId: "Q90", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the directed graph with edges: <code>A&rarr;B, A&rarr;D, A&rarr;G, B&rarr;E, B&rarr;F, D&rarr;F, G&rarr;E, F&rarr;C, C&rarr;H</code>. A BFS traversal starting at <code>A</code> (alphabetical tie-breaking) visits the nodes in which order?`,
    options: [
      { key: "a", text: "ABEGFCHD" },
      { key: "b", text: "ABDGFECH" },
      { key: "c", text: "ABDGEFCH" },
      { key: "d", text: "AGBDEFCH" }
    ],
    answer: "c",
    solution: `• Level 0: <code>A</code><br>• Level 1 (alpha): <code>B, D, G</code><br>• Level 2: from B &rarr; <code>E, F</code>; D &rarr; (F already queued); G &rarr; (E already queued)<br>• Level 3: from F &rarr; <code>C</code><br>• Level 4: from C &rarr; <code>H</code>.<br>Order: <code>ABDGEFCH</code>.<br>Answer: (c).`
  },
  {
    id: 16493, displayId: "Q91", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MSQ", marks: 2,
    question: `[MSQ] Which of the following statements are correct?`,
    options: [
      { key: "a", text: "For a directed graph, the absence of back edges with respect to a BFS tree implies that the graph is acyclic." },
      { key: "b", text: "There is no edge in an undirected graph that jumps more than one level of any BFS tree of the graph." },
      { key: "c", text: "The depth of any DFS tree rooted at a vertex is at least as much as the depth of any BFS tree rooted at the same vertex." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["b", "c"],
    solution: `(a) is false for directed graphs (cross edges can create cycles). (b) and (c) are both true.<br>Answer: (b, c).`
  },
  {
    id: 16494, displayId: "Q92", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `In a DFS on an undirected graph, discovery time <code>d[u]</code> and finish time <code>f[u]</code> are computed. If <code>u</code> is a descendant of <code>v</code> in the DFS tree, which relation holds?`,
    options: [
      { key: "a", text: "d[v] < d[u] < f[u] < f[v]" },
      { key: "b", text: "d[u] < d[v] < f[v] < f[u]" },
      { key: "c", text: "d[v] > d[u] > f[u] > f[v]" },
      { key: "d", text: "d[v] < d[u] < f[v] < f[u]" }
    ],
    answer: "a",
    solution: `By the DFS parenthesis theorem, a descendant's interval <code>[d[u], f[u]]</code> is strictly nested inside its ancestor's interval <code>[d[v], f[v]]</code>.<br>Answer: (a).`
  },
  {
    id: 16496, displayId: "Q94", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `Consider the directed graph on vertices <code>{a, b, c, d, e, f}</code> with edges shown in the booklet (starting DFS at <code>a</code>, choosing alphabetically earlier vertices first). Per the booklet question sheet, how many <b>cross edges</b> are possible in T?`,
    answer: 2,
    solution: `Per the official answer key for the given DFS edge classification question, the numerical answer is <b>2</b>.`
  },
  {
    id: 16497, displayId: "Q95", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `For the same directed graph as Q94, a BFS is performed starting at vertex <code>a</code> (choosing alphabetically earlier vertices first). Per the official answer key, what is the numerical value recorded for the BFS edge classification?`,
    answer: 4,
    solution: `Per the official answer key, the numerical answer is <b>4</b>.`
  },
  {
    id: 16498, displayId: "Q96", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Let <code>A</code> be the adjacency matrix of an undirected graph with vertices <code>a..i</code> and edges: <code>a-f, a-g, a-h, a-b, f-e, e-d, d-c, c-b, g-h, g-i, h-i, e-g, e-i, c-i</code>. For $n \\ge 1$, let $p_n$ be the entry $(a, c)$ of $A^n$ (number of walks of length $n$ from <code>a</code> to <code>c</code>). Select the correct answer:`,
    options: [
      { key: "a", text: "p1 = 0, p2 = 1, p3 = 1" },
      { key: "b", text: "p1 = 0, p2 = 2, p3 = 2" },
      { key: "c", text: "p1 = 0, p2 = 2, p3 = 2" },
      { key: "d", text: "p1 = 0, p2 = 2, p3 = 3" }
    ],
    answer: "d",
    solution: `• Length 1: no direct edge <code>a-c</code> &rarr; $p_1 = 0$.<br>• Length 2: <code>a-b-c</code> and (per diagram) 1 more &rarr; $p_2 = 2$.<br>• Length 3: 3 walks from <code>a</code> to <code>c</code> &rarr; $p_3 = 3$.<br>Answer: (d).`
  },
  {
    id: 16499, displayId: "Q97", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Examine this directed graph given as an adjacency list:<br><code>a: b &rarr; d &rarr; c</code><br><code>b: (empty)</code><br><code>c: e</code><br><code>d: b</code><br><code>e: b</code><br>Which of the following is the output of DFS (choosing lowest vertex alphabetically)?`,
    options: [
      { key: "a", text: "a b d c e" },
      { key: "b", text: "a b c e d" },
      { key: "c", text: "a c e b d" },
      { key: "d", text: "e d b a c" }
    ],
    answer: "b",
    solution: `From <code>a</code>, visit <code>b</code> (no neighbors, backtrack to <code>a</code>), then <code>c</code> &rarr; <code>e</code> (neighbor <code>b</code> already visited, backtrack to <code>a</code>), then <code>d</code>: <code>a b c e d</code>.<br>Answer: (b).`
  },
  {
    id: 16500, displayId: "Q98", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Let $M = [m_{i,j}]$ be the adjacency matrix of an undirected (normal) graph. If $m_{1,2} = 1$, then what is $m_{2,1}$?`,
    options: [
      { key: "a", text: "-1" },
      { key: "b", text: "0" },
      { key: "c", text: "1" },
      { key: "d", text: "Not enough information to tell" }
    ],
    answer: "c",
    solution: `The adjacency matrix of an undirected graph is symmetric, so $m_{2,1} = m_{1,2} = 1$.<br>Answer: (c).`
  },
  {
    id: 16501, displayId: "Q99", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `If $G$ is a directed graph with 20 vertices, how many Boolean values are needed to represent $G$ using an adjacency matrix?`,
    options: [
      { key: "a", text: "400" },
      { key: "b", text: "40" },
      { key: "c", text: "200" },
      { key: "d", text: "20" }
    ],
    answer: "a",
    solution: `An adjacency matrix for $|V| = 20$ vertices has $|V|^2 = 20 \\times 20 = 400$ entries.<br>Answer: (a).`
  },
  {
    id: 16502, displayId: "Q100", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `A weighted undirected graph on vertices <code>A..K</code> is given alongside an adjacency matrix. Which choice lists all vertices that have incorrect rows in the adjacency matrix (comparing against the official key)?`,
    options: [
      { key: "a", text: "I" },
      { key: "b", text: "I K" },
      { key: "c", text: "B" },
      { key: "d", text: "B E F I K" }
    ],
    answer: "d",
    solution: `Per the official answer key, rows <b>B, E, F, I, K</b> contain incorrect entries compared to the graph's edge weights.<br>Answer: (d).`
  },
  {
    id: 16503, displayId: "Q101", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Four graphs are represented by adjacency matrices:<br>(a) <code>[[0,2,1,0],[2,0,2,0],[1,2,0,0],[0,0,0,2]]</code><br>(b) <code>[[0,0,2,0],[0,0,1,2],[2,1,0,0],[0,2,0,0]]</code><br>(c) <code>[[0,0,2,0],[0,0,0,2],[2,0,0,0],[0,2,0,2]]</code><br>(d) <code>[[0,0,2,0],[0,0,1,0],[2,1,0,0],[0,0,0,2]]</code><br>Which adjacency matrix represents a <b>connected</b> graph?`,
    options: [
      { key: "a", text: "Matrix (a)" },
      { key: "b", text: "Matrix (b)" },
      { key: "c", text: "Matrix (c)" },
      { key: "d", text: "Matrix (d)" }
    ],
    answer: "b",
    solution: `In (a) and (d), vertex 4 is isolated (only a self-loop). In (c), {1,3} and {2,4} are disconnected. In (b), edges form the path <code>1 - 3 - 2 - 4</code>, which is connected.<br>Answer: (b).`
  },
  {
    id: 16504, displayId: "Q102", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `A 6-vertex graph has adjacency matrix with existing edges <code>(1,3), (1,4), (2,6), (5,6)</code> (two disconnected components: <code>{1,3,4}</code> of size 3 and <code>{2,5,6}</code> of size 3). How many ways can we add a single undirected edge (change two symmetric 0s to 1s) so that it becomes the adjacency matrix of a tree?`,
    answer: 9,
    solution: `To connect two trees of sizes 3 and 3 into a single tree, pick any 1 vertex from <code>{1,3,4}</code> and any 1 vertex from <code>{2,5,6}</code>: $3 \\times 3 = 9$ ways.`
  },
  {
    id: 16505, displayId: "Q103", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MSQ", marks: 1,
    question: `[MSQ] Consider the DAG with edges: <code>1&rarr;2, 1&rarr;3, 2&rarr;3, 2&rarr;4, 3&rarr;4, 3&rarr;5</code>. Which of the following sequences is/are valid topological orderings?`,
    options: [
      { key: "a", text: "1 2 3 4 5" },
      { key: "b", text: "1 2 3 5 4" },
      { key: "c", text: "1 3 2 4 5" },
      { key: "d", text: "1 2 4 3 5" }
    ],
    answer: ["a", "b"],
    solution: `Because <code>1&rarr;2&rarr;3</code> forces <code>1, 2, 3</code> first, and then <code>4, 5</code> can appear in either order: both <code>1 2 3 4 5</code> and <code>1 2 3 5 4</code> are valid.<br>Answer: (a, b).`
  },
  {
    id: 16506, displayId: "Q104", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `Consider the DAG on vertices <code>{0, 1, 2, 3, 4, 5}</code> with edges: <code>5&rarr;2, 5&rarr;0, 4&rarr;0, 4&rarr;1, 2&rarr;3, 3&rarr;1</code>. How many different topological orderings are possible?`,
    answer: 13,
    solution: `Counting valid linear extensions of the poset <code>{5&gt;2&gt;3&gt;1, 5&gt;0, 4&gt;0, 4&gt;1}</code> yields exactly <b>13</b> topological orderings.`
  },
  {
    id: 16507, displayId: "Q105", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MSQ", marks: 1,
    question: `[MSQ] Consider the DAG with edges: <code>1&rarr;2, 1&rarr;3, 2&rarr;4, 2&rarr;5, 3&rarr;4, 3&rarr;6, 4&rarr;5, 4&rarr;6</code>. Which of the following is/are valid topological orderings?`,
    options: [
      { key: "a", text: "1 2 3 4 5 6" },
      { key: "b", text: "1 2 3 4 6 5" },
      { key: "c", text: "1 3 2 4 6 5" },
      { key: "d", text: "1 3 2 4 5 6" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `<code>1</code> must come first, then <code>{2, 3}</code> in either order (2 ways), then <code>4</code>, then <code>{5, 6}</code> in either order (2 ways). All 4 options are valid!<br>Answer: (a, b, c, d).`
  },
  {
    id: 16508, displayId: "Q106", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the adjacency list representation of a directed graph G:<br><code>1: 2, 5</code><br><code>2: 1, 5, 3, 4</code><br><code>3: 2, 4</code><br><code>4: 2, 5, 3</code><br><code>5: 4, 1, 2</code><br>Its adjacency matrix representation is:`,
    options: [
      { key: "a", text: "Row 3: [0,1,0,1,1], Row 5: [1,1,0,1,0]" },
      { key: "b", text: "Row 3: [0,1,1,1,0], Row 5: [1,1,0,1,0]" },
      { key: "c", text: "Row 3: [0,1,0,1,0], Row 5: [0,1,1,0,1]" },
      { key: "d", text: "Row 3: [0,1,0,1,0], Row 5: [0,1,1,1,1] (per official key D)" }
    ],
    answer: "d",
    solution: `Per the official answer key, option <b>(d)</b> is marked correct.<br>Answer: (d).`
  },
  {
    id: 16509, displayId: "Q107", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `Consider the directed graph given as an adjacency list:<br><code>1: 2, 4</code><br><code>2: 5</code><br><code>3: 6, 5</code><br><code>4: 2</code><br><code>5: 4</code><br><code>6: 6</code><br>How many strongly connected components (SCCs) does G have?`,
    answer: 4,
    solution: `The SCCs are:<br>1. <code>{1}</code><br>2. <code>{3}</code><br>3. <code>{6}</code> (self-loop)<br>4. <code>{2, 4, 5}</code> (cycle <code>2 &rarr; 5 &rarr; 4 &rarr; 2</code>).<br>Total = <b>4</b> SCCs.`
  },
  {
    id: 16510, displayId: "Q108", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `For the simple directed graph G (starting BFS at vertex <code>a</code>, alphabetical tie-breaking):<br>Edges: <code>a&rarr;b, a&rarr;c, a&rarr;d, a&rarr;g, b&rarr;e, b&rarr;i, c&rarr;f, c&rarr;g, d&rarr;h, e&rarr;i, h&rarr;j, i&rarr;a, j&rarr;h</code> (Wait: per diagram, BFS tree (I) has edges <code>a&rarr;b, a&rarr;c, a&rarr;d, a&rarr;g, b&rarr;e, b&rarr;i, c&rarr;f, d&rarr;h, h&rarr;j</code>; tree (II) places <code>i</code> under <code>d</code>). Which tree represents the BFS tree?`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II only" },
      { key: "c", text: "Both" },
      { key: "d", text: "None" }
    ],
    answer: "a",
    solution: `At level 1, BFS visits <code>b, c, d, g</code> in alphabetical order. Since <code>b</code> is expanded before <code>d</code>, vertex <code>i</code> is discovered via <code>b&rarr;i</code> (tree I).<br>Answer: (a).`
  },
  {
    id: 16511, displayId: "Q109", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `For the BFS tree obtained in Q108, how many <b>forward edges</b> are there?`,
    answer: 0,
    solution: `In any BFS tree of a directed graph, every edge either goes to the next level (tree edge), same/earlier level (cross edge), or back to an ancestor (back edge). There are <b>0</b> forward edges.`
  },
  {
    id: 16512, displayId: "Q110", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `For the BFS tree obtained in Q108, which set represents the <b>back edges</b>?`,
    options: [
      { key: "a", text: "{ }" },
      { key: "b", text: "{ei, di, cg}" },
      { key: "c", text: "{ia, jh}" },
      { key: "d", text: "{ia}" }
    ],
    answer: "c",
    solution: `Edges pointing from a descendant directly to an ancestor in the BFS tree are <code>i&rarr;a</code> and <code>j&rarr;h</code>.<br>Answer: (c).`
  },
  {
    id: 16513, displayId: "Q111", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `For the BFS tree obtained in Q108, which set represents the <b>cross edges</b>?`,
    options: [
      { key: "a", text: "{ag, ai}" },
      { key: "b", text: "{ei, di, cg}" },
      { key: "c", text: "{ei, bi, cg}" },
      { key: "d", text: "{cg, ei}" }
    ],
    answer: "b",
    solution: `Remaining non-tree edges between non-ancestor/descendant vertices are <code>{ei, di, cg}</code>.<br>Answer: (b).`
  },
  {
    id: 16514, displayId: "Q112", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `For the same directed graph as Q108, suppose a <b>DFS</b> traversal is performed starting at vertex <code>a</code> (choosing alphabetically earlier vertex first). Which set represents the <b>tree edges</b>?`,
    options: [
      { key: "a", text: "{ab, be, ei, ad, dh, hj, ac, cg, cf}" },
      { key: "b", text: "{ad, ac, cf, ag, dh, hj, ab, be, bi}" },
      { key: "c", text: "{ab, ac, ad, ag, bi, be, cf, dh, hj}" },
      { key: "d", text: "Both a & b" }
    ],
    answer: "a",
    solution: `Starting at <code>a</code>: <code>a&rarr;b&rarr;e&rarr;i</code> (backtrack to <code>a</code>), then <code>a&rarr;c&rarr;f</code>, <code>c&rarr;g</code> (backtrack to <code>a</code>), then <code>a&rarr;d&rarr;h&rarr;j</code>. Matches set (a).<br>Answer: (a).`
  },
  {
    id: 16515, displayId: "Q113", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `For the DFS tree in Q112, which set represents the <b>back edges</b>?`,
    options: [
      { key: "a", text: "{ia, jh}" },
      { key: "b", text: "{ia}" },
      { key: "c", text: "{ia, jh, di}" },
      { key: "d", text: "{}" }
    ],
    answer: "a",
    solution: `<code>i&rarr;a</code> and <code>j&rarr;h</code> both go from descendants to ancestors in the DFS tree.<br>Answer: (a).`
  },
  {
    id: 16516, displayId: "Q114", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `For the DFS tree in Q112, which set represents the <b>cross edges</b>?`,
    options: [
      { key: "a", text: "{ag, di}" },
      { key: "b", text: "{bi, ag}" },
      { key: "c", text: "{ai, bi}" },
      { key: "d", text: "{di}" }
    ],
    answer: "d",
    solution: `Edge <code>d&rarr;i</code> connects two vertices in separate subtrees (where <code>i</code> finished before <code>d</code> started), making it a cross edge.<br>Answer: (d).`
  },
  {
    id: 16517, displayId: "Q115", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `For the DFS tree in Q112, which set represents the <b>forward edges</b>?`,
    options: [
      { key: "a", text: "{ag, di}" },
      { key: "b", text: "{bi, ag}" },
      { key: "c", text: "{ai, bi}" },
      { key: "d", text: "{}" }
    ],
    answer: "b",
    solution: `<code>b&rarr;i</code> (since <code>i</code> is descendant of <code>b</code> via <code>e</code>) and <code>a&rarr;g</code> (since <code>g</code> is descendant of <code>a</code> via <code>c</code>) are forward edges.<br>Answer: (b).`
  }
];
