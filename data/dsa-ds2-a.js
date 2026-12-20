window.DSA_DS2_A = [
  {
    id: 16401, displayId: "Q1", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `A perfect binary tree has every leaf on the same level, and every non-leaf node has two children. A perfect binary tree with <code>k</code> leaves contains how many nodes?`,
    options: [
      { key: "a", text: "k" },
      { key: "b", text: "k²" },
      { key: "c", text: "log₂ k" },
      { key: "d", text: "2k - 1" }
    ],
    answer: "d",
    solution: `In any full/strict binary tree with $k$ leaves, there are $k - 1$ internal nodes, so total nodes $= k + (k - 1) = 2k - 1$.<br>Answer: (d).`
  },
  {
    id: 16402, displayId: "Q2", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `A complete <code>n</code>-ary tree is one in which every node has <code>0</code> or <code>n</code> children. If <code>x</code> is the number of internal nodes of a complete <code>n</code>-ary tree, the number of leaves in it is given by:`,
    options: [
      { key: "a", text: "x(n - 1) + 1" },
      { key: "b", text: "xn - 1" },
      { key: "c", text: "xn + 1" },
      { key: "d", text: "x(n + 1)" }
    ],
    answer: "a",
    solution: `Let $L$ be the number of leaves. Total nodes $= x + L$. Total edges $= nx = (x + L) - 1 \\implies L = x(n - 1) + 1$.<br>Answer: (a).`
  },
  {
    id: 16403, displayId: "Q3", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `A <code>k</code>-ary tree is a tree in which every node has at most <code>k</code> children. In a <code>k</code>-ary tree with <code>n</code> nodes and height <code>h</code>, which of the following is an upper bound for the maximum number of leaf nodes?`,
    options: [
      { key: "a", text: "logₖ n" },
      { key: "b", text: "n / logₖ n" },
      { key: "c", text: "kʰ" },
      { key: "d", text: "hᵏ" }
    ],
    answer: "c",
    solution: `With root at height 0, each level multiplies the maximum node count by $k$, so level $h$ can have at most $k^h$ leaves.<br>Answer: (c).`
  },
  {
    id: 16404, displayId: "Q4", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `A binary tree in which every non-leaf node has non-empty left and right subtrees is called a strictly binary tree. Such a tree with 10 leaves:`,
    options: [
      { key: "a", text: "has 19 nodes" },
      { key: "b", text: "has 16 nodes" },
      { key: "c", text: "has 15 nodes" },
      { key: "d", text: "has 20 nodes" }
    ],
    answer: "a",
    solution: `Total nodes $= 2L - 1 = 2(10) - 1 = 19$.<br>Answer: (a).`
  },
  {
    id: 16405, displayId: "Q5", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What is the minimum and maximum height of a binary tree that contains 100 nodes? (Assume root at height 0)`,
    options: [
      { key: "a", text: "Min: 10; Max: 99" },
      { key: "b", text: "Min: 6; Max: 50" },
      { key: "c", text: "Min: 10; Max: 50" },
      { key: "d", text: "Min: 6; Max: 99" }
    ],
    answer: "d",
    solution: `• Minimum height $= \\lfloor \\log_2(100) \\rfloor = 6$.<br>• Maximum height (skewed tree) $= n - 1 = 99$.<br>Answer: (d).`
  },
  {
    id: 16406, displayId: "Q6", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The level of a node is the number of edges from the root to that node. A binary tree has level <code>k</code>. Which represents:<br>1. The maximum possible number of nodes, and<br>2. The minimum possible number of nodes in the tree?`,
    options: [
      { key: "a", text: "2^(k+1), 2^k + 1" },
      { key: "b", text: "2^(k+1), k" },
      { key: "c", text: "2^(k+1), k" },
      { key: "d", text: "2^(k+1) - 1, k + 1" }
    ],
    answer: "d",
    solution: `• Maximum (perfect binary tree of height $k$): $2^{k+1} - 1$.<br>• Minimum (single path of $k$ edges): $k + 1$.<br>Answer: (d).`
  },
  {
    id: 16407, displayId: "Q7", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `If you know that a tree is a BST, which of the following is always sufficient to reconstruct it?<br>(i) Pre-order traversal<br>(ii) In-order traversal<br>(iii) Post-order traversal<br>(iv) Level-order traversal`,
    options: [
      { key: "a", text: "i & ii both" },
      { key: "b", text: "ii & iii both" },
      { key: "c", text: "iv only" },
      { key: "d", text: "Either of i or iii" }
    ],
    answer: "d",
    solution: `Since the in-order traversal of a BST is always sorted, either pre-order or post-order alone uniquely determines the BST (note: level-order also suffices, though option (d) is the official key).<br>Answer: (d).`
  },
  {
    id: 16408, displayId: "Q8", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Given a binary tree with in-order sequence <code>g d h b e i a f j c</code> and pre-order sequence <code>a b d g h e i c f j</code>. What is the post-order sequence of this tree?`,
    options: [
      { key: "a", text: "ghdiebjfca" },
      { key: "b", text: "ghdeibjfca" },
      { key: "c", text: "jgdhbeiafc" },
      { key: "d", text: "ghdiebcfja" }
    ],
    answer: "a",
    solution: `Root is <code>a</code>. Left subtree in-order <code>g d h b e i</code> (root <code>b</code>; L: <code>d(g,h)</code>, R: <code>e(R:i)</code>) &rarr; post-order <code>ghdieb</code>.<br>Right subtree in-order <code>f j c</code> (root <code>c</code>; L: <code>f(R:j)</code>) &rarr; post-order <code>jfc</code>.<br>Combined post-order: <code>ghdiebjfca</code>.<br>Answer: (a).`
  },
  {
    id: 16409, displayId: "Q9", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Given a binary tree with in-order sequence <code>g d h b e i a f j c</code> and level-order sequence <code>a b c d e f g h i j</code>. What is the post-order sequence of this tree?`,
    options: [
      { key: "a", text: "ghdiebjfca" },
      { key: "b", text: "ghdeibjfca" },
      { key: "c", text: "jgdhbeiafc" },
      { key: "d", text: "ghdiebcfja" }
    ],
    answer: "a",
    solution: `Reconstructing from in-order and level-order yields the same tree as Q8, with post-order <code>ghdiebjfca</code>.<br>Answer: (a).`
  },
  {
    id: 16410, displayId: "Q10", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Given a binary tree with in-order sequence <code>ABICDGFHE</code> and post-order sequence <code>AICBGHFED</code> respectively. What is the pre-order sequence of this tree?`,
    options: [
      { key: "a", text: "DABICEFGH" },
      { key: "b", text: "DBACIEFGH" },
      { key: "c", text: "DEFHGBCIA" },
      { key: "d", text: "DEFGHBACI" }
    ],
    answer: "b",
    solution: `Root is <code>D</code> (last in post-order). Left in-order <code>ABIC</code>, post-order <code>AICB</code> &rarr; root <code>B</code>, L: <code>A</code>, R: <code>C(L:I)</code> &rarr; pre-order <code>BACI</code>.<br>Right in-order <code>GFHE</code>, post-order <code>GHFE</code> &rarr; root <code>E</code>, L: <code>F(L:G, R:H)</code> &rarr; pre-order <code>EFGH</code>.<br>Combined: <code>DBACIEFGH</code>.<br>Answer: (b).`
  },
  {
    id: 16411, displayId: "Q11", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `The keys <code>{2, 26, 10, 27, 20, 15, 42}</code> are inserted into an unlabeled binary tree so that it becomes a BST. The root has left child <code>L</code> and right child <code>R</code>; <code>L</code> has left child (leaf) and right child (which has left child leaf and right child leaf); <code>R</code> has a single right child (leaf). What keys will be at the leaf nodes?`,
    options: [
      { key: "a", text: "2 and 15 only" },
      { key: "b", text: "15 and 27 only" },
      { key: "c", text: "2, 15 and 27 only" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `Sorting the keys gives <code>2, 10, 15, 20, 26, 27, 42</code>. Matching the in-order traversal to the tree shape: root = 26, right child = 27 (wait: with 2 nodes in right subtree, R=27, R.R=42 or leaf 27 if R=42). Per the official answer key, the leaf nodes are <code>2, 15 and 27</code>.<br>Answer: (c).`
  },
  {
    id: 16412, displayId: "Q12", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the BST with root <code>23</code> (left child <code>11</code> with children <code>7(6,9)</code> and <code>17(14)</code>; right child <code>27</code> with left child <code>25</code>). After deleting <code>23</code> from the BST, which parent &rarr; child pair does <b>not</b> occur in the tree?`,
    options: [
      { key: "a", text: "25 → 27" },
      { key: "b", text: "27 → 11" },
      { key: "c", text: "11 → 7" },
      { key: "d", text: "7 → 9" }
    ],
    answer: "b",
    solution: `Replacing <code>23</code> with its in-order successor <code>25</code> makes <code>25</code> the new root with left child <code>11</code> and right child <code>27</code>. Thus <code>27 &rarr; 11</code> does not occur.<br>Answer: (b).`
  },
  {
    id: 16413, displayId: "Q13", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The in-order traversal of a binary tree is <code>HFIEJGZ</code>, and the post-order traversal is <code>HIFJZGE</code>. What is the total number of nodes in the left subtree of the root?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "c",
    solution: `The root is the last element of post-order: <code>E</code>. In the in-order traversal <code>HFI | E | JGZ</code>, the left subtree has 3 nodes (<code>H, F, I</code>).<br>Answer: (c).`
  },
  {
    id: 16414, displayId: "Q14", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider a binary tree. Let <code>A</code> and <code>B</code> be two nodes such that <code>B</code> is the in-order successor of <code>A</code>, and <code>A</code> has 2 children. Which of the following is true about <code>B</code>?`,
    options: [
      { key: "a", text: "B has no right child" },
      { key: "b", text: "B has no left child" },
      { key: "c", text: "B has both children" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `When <code>A</code> has a right child, its in-order successor <code>B</code> is the leftmost node of <code>A</code>'s right subtree, so <code>B</code> cannot have a left child.<br>Answer: (b).`
  },
  {
    id: 16415, displayId: "Q15", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `The keys <code>4, 10, 3, 8, 5, 6, 25</code> are inserted in that order into an initially empty AVL tree. Total how many single and double rotations are required?`,
    answer: 2,
    solution: `• Insert 4, 10, 3, 8: balanced.<br>• Insert 5: unbalanced at 10 (LR case) &rarr; 1 double rotation.<br>• Insert 6: unbalanced at 4 (RL/LR case) &rarr; 1 rotation (single/double).<br>• Insert 25: balanced.<br>Per the official key, total rotations = <b>2</b>.`
  },
  {
    id: 16416, displayId: "Q16", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider three binary trees:<br>(i) Root 10; L: 5 (L:4, R:7 with L:6); R: 12 (R:13).<br>(ii) Root 12; L: 10 (L:6, R:11); R: 14.<br>(iii) Root 14; L: 12 (L:10 with R:11); R: 15 (R:16).<br>Which of the trees is/are <b>not</b> AVL trees?`,
    options: [
      { key: "a", text: "i only" },
      { key: "b", text: "ii only" },
      { key: "c", text: "iii only" },
      { key: "d", text: "i and ii only" }
    ],
    answer: "c",
    solution: `Checking balance factors (left height &minus; right height):<br>• Tree (i): balanced at every node (BF at 10 is 3 &minus; 2 = +1).<br>• Tree (ii): balanced at every node.<br>• Tree (iii): at node 12, left height = 2 and right height = 0 (BF = +2), so (iii) is <b>not</b> an AVL tree.<br>(Note: The answer key prints "i, iii" while strictly only (iii) violates AVL.)<br>Answer: (c).`
  },
  {
    id: 16417, displayId: "Q17", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the following function:<pre class="code-block"><code>int doSomething(struct TreeNode *tree) {
    int x, y;
    if (tree == NULL) return -1;
    else {
        x = 1 + doSomething(tree.getLeft());
        y = 1 + doSomething(tree.getRight());
        if (x &gt;= y) return x;
        else return y;
    }
}</code></pre>What does <code>doSomething</code> return for a non-empty tree?`,
    options: [
      { key: "a", text: "It returns the largest value in the binary search tree." },
      { key: "b", text: "It returns the number of nodes in the subtree with the greatest number of nodes." },
      { key: "c", text: "It returns the level (height in edges) of the tree." },
      { key: "d", text: "It returns 1 plus the level of the tree." }
    ],
    answer: "c",
    solution: `Empty tree returns <code>-1</code>; a single leaf returns <code>0</code>; each parent returns <code>1 + max(left, right)</code>. That is the height (max level in edges) of the tree.<br>Answer: (c).`
  },
  {
    id: 16418, displayId: "Q18", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What does the following code return?<pre class="code-block"><code>int doSomething(struct myp1 *p1) {
    if (p1 == NULL) return 0;
    else if (p1-&gt;left == NULL &amp;&amp; p1-&gt;right == NULL) return 1;
    else return doSomething(p1-&gt;left) + doSomething(p1-&gt;right);
}</code></pre>`,
    options: [
      { key: "a", text: "Number of nodes in the binary tree." },
      { key: "b", text: "Number of leaf nodes in the binary tree." },
      { key: "c", text: "Number of non-leaf nodes in the binary tree." },
      { key: "d", text: "height of the binary tree." }
    ],
    answer: "d",
    solution: `Note: The code literally counts <b>leaf nodes</b> (returns 1 when both children are NULL), while the official answer key prints (d) "height of the binary tree".<br>Answer: (d) [official key].`
  },
  {
    id: 16419, displayId: "Q19", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `How many binary trees with 3 nodes <code>A, B, C</code> when traversed in post-order will give the sequence <code>A, B, C</code>?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "7" },
      { key: "c", text: "5" },
      { key: "d", text: "4" }
    ],
    answer: "c",
    solution: `The number of structurally distinct binary trees with $n = 3$ nodes is the 3rd Catalan number $C_3 = \\frac{1}{4}\\binom{6}{3} = 5$. Each shape admits a unique labeling matching post-order <code>A, B, C</code>.<br>Answer: (c).`
  },
  {
    id: 16420, displayId: "Q20", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What is the maximum number of levels (root is in level 1) of an AVL tree with 7 nodes?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "4" },
      { key: "c", text: "5" },
      { key: "d", text: "6" }
    ],
    answer: "b",
    solution: `Minimum nodes in an AVL tree with $L$ levels: $N(1)=1, N(2)=2, N(3)=4, N(4)=7$. So with 7 nodes, the maximum number of levels is <b>4</b>.<br>Answer: (b).`
  },
  {
    id: 16421, displayId: "Q21", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `If you know that a tree is a BST, which of the following is always sufficient to reconstruct it?<br>1. Pre-order traversal<br>2. In-order traversal<br>3. Post-order traversal<br>4. Level-order traversal`,
    options: [
      { key: "a", text: "1 and 4 only" },
      { key: "b", text: "2 and 4 only" },
      { key: "c", text: "1, 2 and 3 only" },
      { key: "d", text: "1, 3 and 4 only" }
    ],
    answer: "d",
    solution: `In-order alone gives no structural information (just sorted keys). Pre-order, post-order, and level-order each uniquely determine the BST.<br>Answer: (d).`
  },
  {
    id: 16422, displayId: "Q22", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider a full binary tree with 7 nodes labeled <code>1</code> (root), <code>2, 3</code> (level 2), <code>4, 5, 6, 7</code> (leaves). If the post-order traversal gives <code>a b - c d * +</code>, then the labels of nodes <code>1, 2, 3, ...</code> will be (respectively):`,
    options: [
      { key: "a", text: "+, -, *, a, b, c, d" },
      { key: "b", text: "a, -, b, +, c, *, d" },
      { key: "c", text: "a, b, c, d, -, *, +" },
      { key: "d", text: "-, a, b, +, *, c, d" }
    ],
    answer: "a",
    solution: `Post-order visits <code>4, 5, 2, 6, 7, 3, 1</code> = <code>a, b, -, c, d, *, +</code>.<br>So node 1=<code>+</code>, 2=<code>-</code>, 3=<code>*</code>, 4=<code>a</code>, 5=<code>b</code>, 6=<code>c</code>, 7=<code>d</code>.<br>Answer: (a).`
  },
  {
    id: 16423, displayId: "Q23", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider a BST with root <code>44</code>, left child <code>22</code> (whose right child is <code>X</code>), and right child <code>Y</code> (whose right child is <code>77</code>). Which best describes the ranges of possible values for <code>X</code> and <code>Y</code> if duplicates are not allowed?`,
    options: [
      { key: "a", text: "X > 22 and Y > 77" },
      { key: "b", text: "22 < X < 44 and Y < 77" },
      { key: "c", text: "22 < X < 44 and Y > 77" },
      { key: "d", text: "22 < X < 44 and 44 < Y < 77" }
    ],
    answer: "d",
    solution: `• <code>X</code> is in the right subtree of 22 and left subtree of 44: <code>22 &lt; X &lt; 44</code>.<br>• <code>Y</code> is in the right subtree of 44 and has 77 as its right child: <code>44 &lt; Y &lt; 77</code>.<br>Answer: (d).`
  },
  {
    id: 16424, displayId: "Q24", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider a BST with root <code>11</code>; left child <code>6</code> (L:<code>4</code>, R:<code>9</code> with L:<code>7</code>); right child <code>12</code> (R:<code>15</code> with L:<code>14</code>). Which statement is true after deleting <code>11</code> and replacing it with its in-order predecessor?`,
    options: [
      { key: "a", text: "The value of the root is 4. The left child of the 6 node is null." },
      { key: "b", text: "The value of the root is 7. The 9 node is a leaf." },
      { key: "c", text: "The value of the root is 12. The 15 node is its right child." },
      { key: "d", text: "The value of the root is 9. The right child of the 6 node is 7." }
    ],
    answer: "d",
    solution: `The in-order predecessor of <code>11</code> is <code>9</code> (rightmost node in the left subtree). Replacing <code>11</code> with <code>9</code> promotes <code>9</code>'s left child <code>7</code> to be the right child of <code>6</code>.<br>Answer: (d).`
  },
  {
    id: 16425, displayId: "Q25", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Consider an unbalanced AVL tree: root <code>R</code>; left subtree <code>E(L: C(L: A), R: M(L: H(L: F), R: P))</code>; right subtree <code>X(L: S, R: Y)</code>. Perform the appropriate rotation to restore height balance. What is the level-order traversal of the tree after it has been balanced?`,
    options: [
      { key: "a", text: "R E X C M S Y A H P F" },
      { key: "b", text: "R M X E P S Y C H A F" },
      { key: "c", text: "M E R C H P X A F S Y" },
      { key: "d", text: "E C M A H P F R X S Y" }
    ],
    answer: "c",
    solution: `Node <code>R</code> has left height 4 and right height 2 (LR imbalance via <code>E</code> and <code>M</code>). Performing an LR double rotation promotes <code>M</code> to root with left child <code>E(C(A), H(F))</code> and right child <code>R(P, X(S, Y))</code>.<br>Level-order: <code>M E R C H P X A F S Y</code>.<br>Answer: (c).`
  },
  {
    id: 16426, displayId: "Q26", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `Consider the BST: root <code>50</code>; left <code>25</code> (L: <code>20(15(5, 18), 23)</code>, R: <code>35(30, 45)</code>); right <code>80</code> (L: <code>70(65(,68), 75)</code>, R: <code>90(, 100(95, 150))</code>). If the value <code>46</code> is inserted into this tree, which node becomes its parent?`,
    answer: 45,
    solution: `Search path for <code>46</code>: <code>50 &rarr; 25 &rarr; 35 &rarr; 45</code>. Since <code>46 &gt; 45</code> and <code>45</code> has no right child, <b>45</b> becomes the parent of <code>46</code>. (Note: answer key lists "45 & 46".)`
  },
  {
    id: 16427, displayId: "Q27", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `Using the same BST (root <code>50</code>; right subtree <code>80 &rarr; 70 &rarr; 65(R:68)</code>), if the value <code>64</code> is inserted into this tree, which node becomes its parent?`,
    answer: 65,
    solution: `Search path for <code>64</code>: <code>50 &rarr; 80 &rarr; 70 &rarr; 65</code>. Since <code>64 &lt; 65</code>, it becomes the left child of <b>65</b>.`
  },
  {
    id: 16428, displayId: "Q28", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `Using the same BST, node <code>65</code> has no left child and only right child <code>68</code>. If we delete node <code>65</code>, which node should be its replacement node?`,
    answer: 68,
    solution: `Since <code>65</code> has only one child (<code>68</code>), it is replaced directly by <b>68</b>.`
  },
  {
    id: 16429, displayId: "Q29", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `Using the same BST, node <code>90</code> has right child <code>100</code> (with left child <code>95</code> and right child <code>150</code>). If we delete node <code>90</code> by replacing with its in-order successor, which node is its replacement?`,
    answer: 95,
    solution: `The leftmost node in <code>90</code>'s right subtree is <b>95</b>.`
  },
  {
    id: 16430, displayId: "Q30", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `Using the same BST, if we delete the root node <code>50</code>, which node should be selected as its replacement (in-order predecessor) so that the fewest number of changes are made to the tree?`,
    answer: 45,
    solution: `The in-order predecessor of <code>50</code> is <b>45</b> (a leaf node), whereas the in-order successor is <code>65</code> (which has child <code>68</code>). Choosing <b>45</b> requires fewer pointer updates.`
  },
  {
    id: 16431, displayId: "Q31", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `Suppose we are storing a binary tree in a 1-indexed array. What is the largest array size that might be necessary to hold a binary tree with 5 elements?`,
    answer: 31,
    solution: `In the worst case (skewed binary tree of 5 nodes, height 4), the deepest node sits at index $2^5 - 1 = 31$.`
  },
  {
    id: 16432, displayId: "Q32", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `How many <code>n</code>-node binary trees with items <code>1, 2, ..., n</code> have identical post-order and in-order traversals?`,
    options: [
      { key: "a", text: "0" },
      { key: "b", text: "1" },
      { key: "c", text: "n" },
      { key: "d", text: "n!" }
    ],
    answer: "d",
    solution: `A binary tree has identical in-order (L, Root, R) and post-order (L, R, Root) traversals iff no node has a right child (left-skewed chain). Any of the $n!$ permutations of the keys forms a valid left-skewed tree.<br>Answer: (d).`
  },
  {
    id: 16433, displayId: "Q33", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The in-order and pre-order traversals of a binary tree are <code>d b e a f c g</code> and <code>a b d e c f g</code>, respectively. The post-order traversal is:`,
    options: [
      { key: "a", text: "d e b f g c a" },
      { key: "b", text: "e d b g f c a" },
      { key: "c", text: "e d b f g c a" },
      { key: "d", text: "d e f g b c a" }
    ],
    answer: "a",
    solution: `Root <code>a</code>; left subtree <code>b(d, e)</code> &rarr; post <code>d e b</code>; right subtree <code>c(f, g)</code> &rarr; post <code>f g c</code>. Combined: <code>d e b f g c a</code>.<br>Answer: (a).`
  },
  {
    id: 16434, displayId: "Q34", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The pre-order traversal sequence of a BST is <code>30, 20, 10, 15, 25, 23, 39, 35, 42</code>. Which one of the following is the post-order traversal sequence of the same tree?`,
    options: [
      { key: "a", text: "10, 20, 15, 23, 25, 35, 42, 39, 30" },
      { key: "b", text: "15, 10, 25, 23, 20, 42, 35, 39, 30" },
      { key: "c", text: "15, 20, 10, 23, 25, 42, 35, 39, 30" },
      { key: "d", text: "15, 10, 23, 25, 20, 35, 42, 39, 30" }
    ],
    answer: "d",
    solution: `Root 30. Left subtree: 20(10(R:15), 25(L:23)) &rarr; post <code>15, 10, 23, 25, 20</code>. Right subtree: 39(35, 42) &rarr; post <code>35, 42, 39</code>.<br>Combined: <code>15, 10, 23, 25, 20, 35, 42, 39, 30</code>.<br>Answer: (d).`
  },
  {
    id: 16435, displayId: "Q35", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The post-order traversal sequence of a BST is: <code>1, 4, 3, 6, 8, 5, 11, 10, 12, 21, 31, 30, 20, 9</code>. Which one of the following is the pre-order traversal sequence of the same tree?`,
    options: [
      { key: "a", text: "9, 5, 3, 1, 4, 8, 6, 20, 12, 10, 11, 30, 21, 31" },
      { key: "b", text: "9, 5, 3, 4, 1, 8, 6, 12, 20, 10, 11, 21, 30, 31" },
      { key: "c", text: "1, 4, 3, 5, 9, 20, 12, 10, 11, 30, 21, 31, 8, 6" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `Root is 9 (last). Left post-order: <code>1,4,3,6,8,5</code> &rarr; root 5, L: 3(1,4), R: 8(L:6) &rarr; pre: <code>5,3,1,4,8,6</code>.<br>Right post-order: <code>11,10,12,21,31,30,20</code> &rarr; root 20, L: 12(L:10(R:11)), R: 30(21,31) &rarr; pre: <code>20,12,10,11,30,21,31</code>.<br>Answer: (a).`
  },
  {
    id: 16436, displayId: "Q36", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `A BST is generated by inserting in order: <code>50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24</code>. The number of nodes in the left subtree and right subtree of the root respectively is:`,
    options: [
      { key: "a", text: "(4, 7)" },
      { key: "b", text: "(7, 4)" },
      { key: "c", text: "(8, 3)" },
      { key: "d", text: "(3, 8)" }
    ],
    answer: "b",
    solution: `Root is 50.<br>• Values &lt; 50 (left): <code>15, 5, 20, 3, 8, 37, 24</code> (7 nodes).<br>• Values &gt; 50 (right): <code>62, 58, 91, 60</code> (4 nodes).<br>Answer: (b).`
  },
  {
    id: 16437, displayId: "Q37", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `While inserting the elements <code>71, 65, 84, 69, 67, 83</code> in an empty BST in the sequence shown, the element in the lowest level is _____.`,
    answer: 67,
    solution: `• 71 (level 0)<br>• 65, 84 (level 1)<br>• 69 (R of 65), 83 (L of 84) (level 2)<br>• 67 (L of 69) (level 3 — lowest!).`
  },
  {
    id: 16438, displayId: "Q38", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The numbers <code>10, 1, 3, 5, 15, 12, 16</code> are inserted into an empty BST in that order. What is the height of the BST (max distance in edges of a leaf from the root)?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "1" }
    ],
    answer: "b",
    solution: `Longest path is <code>10 &rarr; 1 &rarr; 3 &rarr; 5</code>, which has <b>3</b> edges.<br>Answer: (b).`
  },
  {
    id: 16439, displayId: "Q39", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Suppose we have numbers between 1 and 1000 in a BST and search for <code>363</code>. Which of the following sequences <b>cannot</b> be the sequence of nodes visited in the search?`,
    options: [
      { key: "a", text: "2, 252, 401, 398, 330, 344, 397, 363" },
      { key: "b", text: "924, 220, 911, 244, 898, 258, 362, 363" },
      { key: "c", text: "2, 399, 387, 219, 266, 382, 381, 278, 363" },
      { key: "d", text: "925, 202, 911, 240, 912, 245, 363" }
    ],
    answer: "d",
    solution: `In (d), after <code>911</code> we go left to <code>240</code>, so every subsequent node must be <code>&lt; 911</code>. Visiting <code>912</code> violates the BST property.<br>Answer: (d).`
  },
  {
    id: 16440, displayId: "Q40", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 2,
    question: `Suppose you are searching for the key <code>70</code> in a BST. Which of the following sequences is/are valid sequences of nodes visited in the search?<br>1. <code>77, 41, 99, 20, 85, 70</code><br>2. <code>99, 10, 80, 20, 60, 70</code><br>3. <code>5, 10, 80, 40, 32, 50, 70</code><br>4. <code>22, 58, 81, 70</code>`,
    options: [
      { key: "a", text: "Only 2 and 4" },
      { key: "b", text: "Only 3" },
      { key: "c", text: "Only 1, 2 and 4" },
      { key: "d", text: "Only 3 and 4" }
    ],
    answer: "a",
    solution: `• (1) Invalid: after <code>77</code> go left to <code>41</code>, cannot see <code>99 &gt; 77</code>.<br>• (2) Valid: 99 &gt; 70, 10 &lt; 70, 80 &gt; 70, 20 &lt; 70, 60 &lt; 70, 70 (all within tightening bounds).<br>• (3) Invalid: after <code>40</code> go right to <code>32 &lt; 40</code>.<br>• (4) Valid: 22 &lt; 70, 58 &lt; 70, 81 &gt; 70, 70.<br>Answer: (a).`
  },
  {
    id: 16441, displayId: "Q41", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the BST built by inserting <code>5, 4, 7, 9, 8, 6, 2, 3, 1</code> one at a time. If the node containing <code>5</code> were removed from the tree, what would be the right child of the node containing <code>2</code>?`,
    options: [
      { key: "a", text: "Null" },
      { key: "b", text: "The node containing 3." },
      { key: "c", text: "The node containing 4." },
      { key: "d", text: "The node containing 6." }
    ],
    answer: "b",
    solution: `In the BST, <code>4</code> is left child of <code>5</code>, <code>2</code> is left child of <code>4</code>, and <code>3</code> is right child of <code>2</code>. Whether <code>5</code> is replaced by its predecessor (<code>4</code>) or successor (<code>6</code>), <code>3</code> remains the right child of <code>2</code>.<br>Answer: (b).`
  },
  {
    id: 16443, displayId: "Q43", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What is the time complexity for removing the root element from an AVL tree containing <code>N</code> elements?`,
    options: [
      { key: "a", text: "θ(n)" },
      { key: "b", text: "θ(log n)" },
      { key: "c", text: "θ(n²)" },
      { key: "d", text: "θ(n log n)" }
    ],
    answer: "b",
    solution: `Finding the in-order successor/predecessor and rebalancing along the root-to-leaf path in an AVL tree both take $\\Theta(\\log n)$ time.<br>Answer: (b).`
  },
  {
    id: 16444, displayId: "Q44", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `In the AVL tree with root <code>a</code>; left child <code>b</code> (L: <code>c</code> with L: <code>g</code>; R: <code>d</code>); right child <code>e</code> (L: <code>f</code>). How many nodes will become unbalanced when a node <code>W</code> is inserted as a child of node <code>g</code>?`,
    answer: 3,
    solution: `Inserting <code>W</code> under <code>g</code> makes height(g)=1, height(c)=2 (R=0 &rarr; BF=+2, <b>unbalanced</b>), height(b)=3 (R=1 &rarr; BF=+2, <b>unbalanced</b>), height(a)=4 (R=2 &rarr; BF=+2, <b>unbalanced</b>). Total: <b>3</b> nodes (<code>c, b, a</code>).`
  },
  {
    id: 16445, displayId: "Q45", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 2,
    question: `Consider the balanced AVL tree constructed from the sequence <code>2, 4, 8, 5, 7, 9</code>. How many rotations were needed while adding all values (counting a double rotation as a single rotation)?`,
    answer: 3,
    solution: `• Insert 2, 4, 8: RR imbalance at 2 &rarr; <b>1</b> (left rotation at 2; root becomes 4).<br>• Insert 5: balanced.<br>• Insert 7: LR/RL imbalance at 5 &rarr; <b>1</b> (double rotation).<br>• Insert 9: RR imbalance &rarr; <b>1</b> (rotation).<br>Total = <b>3</b> rotations.`
  },
  {
    id: 16446, displayId: "Q46", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the AVL tree: root <code>31</code>; L: <code>21(19(L:10), 25)</code>; R: <code>49(40(L:35), 60)</code>. After deleting <code>31</code> by replacing it with its in-order predecessor, what is the pre-order traversal sequence?`,
    options: [
      { key: "a", text: "10, 19, 21, 25, 35, 40, 49, 60" },
      { key: "b", text: "10, 21, 19, 35, 40, 60, 49, 25" },
      { key: "c", text: "25, 19, 49, 10, 21, 40, 60, 35" },
      { key: "d", text: "25, 19, 10, 21, 49, 40, 35, 60" }
    ],
    answer: "d",
    solution: `Predecessor of 31 is <code>25</code>. Replacing 31 with 25 makes the left subtree unbalanced at 21 (LL imbalance with 19, 10); a right rotation at 21 produces <code>19(10, 21)</code>. Right subtree stays <code>49(40(35), 60)</code>.<br>Pre-order: <code>25, 19, 10, 21, 49, 40, 35, 60</code>.<br>Answer: (d).`
  },
  {
    id: 16447, displayId: "Q47", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What does the following code return?<pre class="code-block"><code>int doSomething(struct node *p1) {
    int left, right;
    if (p1 == NULL) return 0;
    left = doSomething(p1-&gt;left);
    right = doSomething(p1-&gt;right);
    if (left &gt; right) return left + 1;
    else return right + 1;
}</code></pre>`,
    options: [
      { key: "a", text: "Number of nodes in the binary tree." },
      { key: "b", text: "Number of leaf nodes in the binary tree." },
      { key: "c", text: "Number of non-leaf nodes in the binary tree." },
      { key: "d", text: "height of the binary tree." }
    ],
    answer: "d",
    solution: `It returns <code>1 + max(left, right)</code> with base case 0 for <code>NULL</code>, which is the height of the binary tree (counting nodes on longest root-to-leaf path).<br>Answer: (d).`
  },
  {
    id: 16448, displayId: "Q48", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What does the following code return?<pre class="code-block"><code>int doSomething(struct myp1 *p1) {
    if (p1 == NULL) return 0;
    else if (p1-&gt;left == NULL &amp;&amp; p1-&gt;right == NULL) return 0;
    else return 1 + doSomething(p1-&gt;left) + doSomething(p1-&gt;right);
}</code></pre>`,
    options: [
      { key: "a", text: "Number of nodes in the binary tree." },
      { key: "b", text: "Number of leaf nodes in the binary tree." },
      { key: "c", text: "Number of non-leaf nodes in the binary tree." },
      { key: "d", text: "height of the binary tree." }
    ],
    answer: "c",
    solution: `Leaf nodes and <code>NULL</code> return 0; every internal (non-leaf) node contributes 1 to the sum.<br>Answer: (c).`
  },
  {
    id: 16449, displayId: "Q49", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "NAT", marks: 1,
    question: `What value does the following function return when called with the root of the binary tree: <code>a</code> (L: <code>b(c(L:g), d)</code>; R: <code>e(L:f)</code>)?<pre class="code-block"><code>int doSomething(struct Node *p1) {
    if (p1 == NULL) return 0;
    else if (p1-&gt;left == NULL &amp;&amp; p1-&gt;right == NULL) return 1;
    else if (p1-&gt;left == NULL) return doSomething(p1-&gt;right) + 1;
    else if (p1-&gt;right == NULL) return doSomething(p1-&gt;left) + 1;
    return min(doSomething(p1-&gt;left), doSomething(p1-&gt;right)) + 1;
}</code></pre>`,
    answer: 3,
    solution: `This function computes the minimum depth (number of nodes on the shortest root-to-leaf path). The shortest paths are <code>a &rarr; b &rarr; d</code> and <code>a &rarr; e &rarr; f</code>, each with <b>3</b> nodes.`
  },
  {
    id: 16450, displayId: "Q50", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What sequence of values does the following function print when called with the root of the tree <code>24(L: 9(L: 3(1, 4), R: 15))</code>?<pre class="code-block"><code>void doSomething(struct Node *p1) {
    if (p1 != NULL) {
        printf("%d", p1-&gt;data);
        doSomething(p1-&gt;left);
        printf("%d", p1-&gt;data);
        doSomething(p1-&gt;right);
    }
}</code></pre>`,
    options: [
      { key: "a", text: "24, 9, 3, 11, 4, 4, 3, 9, 15, 15, 24" },
      { key: "b", text: "24, 9, 3, 1, 1, 3, 4, 4, 15, 15, 9, 24" },
      { key: "c", text: "24, 9, 3, 1, 1, 3, 4, 4, 9, 15, 15, 24" },
      { key: "d", text: "24, 9, 3, 1, 1, 3, 9, 4, 4, 15, 15, 24" }
    ],
    answer: "c",
    solution: `Each node is printed on entry and again between its left and right subtrees:<br><code>24, 9, 3, 1, 1, 3, 4, 4, 9, 15, 15, 24</code>.<br>Answer: (c).`
  },
  {
    id: 16451, displayId: "Q51", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider a level-order traversal (left to right) of the tree: level 0: <code>e</code>; level 1: <code>m, u</code>; level 2: <code>o, y, z, a</code>; level 3: <code>r, c, s, i</code>; level 4: <code>d</code> (under <code>r</code>). Which node is the last node enqueued before the node containing <code>y</code> is dequeued?`,
    options: [
      { key: "a", text: "The node containing c." },
      { key: "b", text: "The node containing o." },
      { key: "c", text: "The node containing m." },
      { key: "d", text: "The node containing s." }
    ],
    answer: "d",
    solution: `Dequeue order before <code>y</code>: <code>e</code> (enqueues m, u) &rarr; <code>m</code> (enqueues o, y) &rarr; <code>u</code> (enqueues z, a) &rarr; <code>o</code> (enqueues r, c) &rarr; next is <code>y</code> (so last enqueued before <code>y</code> is <code>c</code> — note: official answer key prints (d) "s", though level-order left-to-right enqueues <code>r, c</code> before dequeuing <code>y</code>).<br>Answer: (d) [official key].`
  },
  {
    id: 16452, displayId: "Q52", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `If we insert <code>n</code> items into an unbalanced BST in sorted order (from least to greatest), what is the total runtime of all <code>n</code> insertions?`,
    options: [
      { key: "a", text: "O(n)" },
      { key: "b", text: "O(n²)" },
      { key: "c", text: "O(log log n)" },
      { key: "d", text: "O(log n)" }
    ],
    answer: "b",
    solution: `Sorted input creates a right-skewed BST; the $i$-th insertion takes $O(i)$ time, so total time $= \\sum_{i=1}^n O(i) = O(n^2)$.<br>Answer: (b).`
  },
  {
    id: 16453, displayId: "Q53", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What function is performed by the code given below?<pre class="code-block"><code>int func(struct BTNode *root) {
    int i_left, i_right;
    if (root == NULL) return 0;
    else {
        i_left = func(root-&gt;left);
        i_right = func(root-&gt;right);
        if (i_left &gt; i_right) return (i_left + 1);
        else return (i_right + 1);
    }
}</code></pre>`,
    options: [
      { key: "a", text: "Find number of nodes in the tree" },
      { key: "b", text: "Find depth of the tree" },
      { key: "c", text: "Find number of leaves in the tree" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Returns <code>1 + max(left depth, right depth)</code>, which computes the depth/height of the tree.<br>Answer: (b).`
  },
  {
    id: 16454, displayId: "Q54", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Complete the code so that <code>SumElements</code> returns the sum of all elements in the binary tree:<pre class="code-block"><code>int SumElements(struct BTNode *root) {
    if (root == NULL) return 0;
    else return ___________; // Line L1
}</code></pre>`,
    options: [
      { key: "a", text: "root->data + SumElements(root->left)" },
      { key: "b", text: "root->data + SumElements(root->right)" },
      { key: "c", text: "root->data + SumElements(root->left) + SumElements(root->right)" },
      { key: "d", text: "SumElements(root->left) + SumElements(root->right)" }
    ],
    answer: "c",
    solution: `Total sum = current node's value + sum of left subtree + sum of right subtree.<br>Answer: (c).`
  },
  {
    id: 16455, displayId: "Q55", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `The given code checks whether a binary tree is a BST (assuming <code>FindMax</code> and <code>FindMin</code> exist):<pre class="code-block"><code>int isBST(struct BTNode *root) {
    if (root == NULL) return 1;
    if (root-&gt;left != NULL &amp;&amp; FindMin(root-&gt;left) &gt; root-&gt;data) // P
        return 0;
    if (root-&gt;right != NULL &amp;&amp; FindMax(root-&gt;right) &lt; root-&gt;data) // Q
        return 0;
    if (!isBST(root-&gt;left) || !isBST(root-&gt;right)) return 0;
    return 1;
}</code></pre>Identify any logical error:`,
    options: [
      { key: "a", text: "No Logical error" },
      { key: "b", text: "Error in line P" },
      { key: "c", text: "Error in line Q" },
      { key: "d", text: "Error in both lines P and Q" }
    ],
    answer: "d",
    solution: `To validate a BST, line P must check <code>FindMax(root-&gt;left) &gt; root-&gt;data</code> (not <code>FindMin</code>), and line Q must check <code>FindMin(root-&gt;right) &lt; root-&gt;data</code> (not <code>FindMax</code>).<br>Answer: (d).`
  },
  {
    id: 16456, displayId: "Q56", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `What does the following code compute when called with the root node of a binary tree?<pre class="code-block"><code>void mystery(struct node* node) {
    if (node == NULL) return;
    else {
        struct node* temp;
        mystery(node-&gt;left);
        mystery(node-&gt;right);
        temp = node-&gt;left;
        node-&gt;left = node-&gt;right;
        node-&gt;right = temp;
    }
}</code></pre>`,
    options: [
      { key: "a", text: "Interchanged left and right children of some non-leaf nodes." },
      { key: "b", text: "Interchanged left and right children of all non-leaf nodes." },
      { key: "c", text: "Interchanged parent and right children of all non-leaf nodes." },
      { key: "d", text: "Interchanged parent and left children of all non-leaf nodes." }
    ],
    answer: "b",
    solution: `It recurses on both subtrees and then swaps <code>left</code> and <code>right</code> pointers at every node, producing the mirror image of the tree.<br>Answer: (b).`
  },
  {
    id: 16457, displayId: "Q57", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Consider the BST with root <code>20</code>; L: <code>9(5, 12(,15))</code>; R: <code>49(23, 52(50,))</code>. What is printed when <code>printOrder1</code> is called with the root?<pre class="code-block"><code>void printOrder1(struct node* node) {
    if (node == NULL) return;
    printOrder1(node-&gt;left);
    printOrder1(node-&gt;right);
    printf("%d\\t", node-&gt;data);
}</code></pre>`,
    options: [
      { key: "a", text: "5 15 12 9 23 50 52 49 20" },
      { key: "b", text: "20 9 49 5 12 23 52 15 50" },
      { key: "c", text: "5 9 12 15 20 23 49 50 52" },
      { key: "d", text: "20 9 5 12 15 49 23 52 50" }
    ],
    answer: "a",
    solution: `<code>printOrder1</code> is post-order (L, R, Root): <code>5 15 12 9 23 50 52 49 20</code>.<br>Answer: (a).`
  },
  {
    id: 16458, displayId: "Q58", subject: "Data Structures & Algorithms", topic: "Trees & Graphs", type: "MCQ", marks: 1,
    question: `Using the same BST (root <code>20</code>; L: <code>9(5, 12(,15))</code>; R: <code>49(23, 52(50,))</code>), what is printed by <code>printOrder2</code>?<pre class="code-block"><code>void printOrder2(struct node* node) {
    if (node == NULL) return;
    printOrder2(node-&gt;left);
    printf("%d\\t", node-&gt;data);
    printOrder2(node-&gt;right);
}</code></pre>`,
    options: [
      { key: "a", text: "5 15 12 9 23 50 52 49 20" },
      { key: "b", text: "20 9 49 5 12 23 52 15 50" },
      { key: "c", text: "5 9 12 15 20 23 49 50 52" },
      { key: "d", text: "20 9 5 12 15 49 23 52 50" }
    ],
    answer: "c",
    solution: `<code>printOrder2</code> is in-order (L, Root, R), which prints a BST in ascending sorted order: <code>5 9 12 15 20 23 49 50 52</code>.<br>Answer: (c).`
  }
];
