window.DBMS_INDEXING = [
  {
    id: 12221, displayId: "Q1", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider an unordered file of $10^6$ records with a record size of 100 bytes stored on blocks of 4 KB (4096 bytes) with an <strong>unspanned</strong> record organization (no header/system overhead). How many blocks are needed to store this file?`,
    answer: "25000",
    solution: `Records per block (blocking factor) = $\\lfloor 4096 / 100 \\rfloor = 40$.<br>Blocks needed = $\\lceil 10^6 / 40 \\rceil = 25000$.<br>Answer: 25000.`
  },
  {
    id: 12222, displayId: "Q2", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider an unordered file of $10^6$ records with a record size of 100 bytes stored on blocks of 4 KB (4096 bytes) with a <strong>spanned</strong> record organization (no header/system overhead). How many blocks are needed to store this file?`,
    answer: "24415",
    solution: `In spanned organization, records can cross block boundaries:<br>Total bytes = $10^6 \\times 100 = 10^8$.<br>Blocks needed = $\\lceil 10^8 / 4096 \\rceil = \\lceil 24414.0625 \\rceil = 24415$.<br>Answer: 24415.`
  },
  {
    id: 12223, displayId: "Q3", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider a disk with block size $B = 512$ bytes, block pointer $P_B = 6$ bytes, record pointer $P_R = 7$ bytes, and $r = 30{,}000$ fixed-length EMPLOYEE records with fields: Name (30), Ssn (9), Department_code (9), Address (40), Phone (9), Birth_date (8), Sex (1), Job_code (4), Salary (4), plus 1 byte deletion marker.<br>The record size $R$ of the file is ____ bytes.`,
    answer: "115",
    solution: `$R = (30 + 9 + 9 + 40 + 9 + 8 + 1 + 4 + 4) + 1 = 115$ bytes.<br>Answer: 115.`
  },
  {
    id: 12224, displayId: "Q4", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the same EMPLOYEE file ($B = 512$ bytes, $r = 30{,}000$, $R = 115$ bytes), the number of file blocks $b$ assuming an unspanned organization is ____.`,
    answer: "7500",
    solution: `Blocking factor $\\text{bfr} = \\lfloor 512 / 115 \\rfloor = 4$ records/block.<br>Number of blocks $b = \\lceil 30000 / 4 \\rceil = 7500$.<br>Answer: 7500.`
  },
  {
    id: 12225, displayId: "Q5", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the same EMPLOYEE file ordered by key field Ssn (9 bytes), with $B = 512$ bytes and block pointer $P_B = 6$ bytes, the primary index blocking factor $\\text{bfr}_i$ (fan-out) is ____.`,
    answer: "34",
    solution: `Index entry size $R_i = V(\\text{Ssn}) + P_B = 9 + 6 = 15$ bytes.<br>$\\text{bfr}_i = \\lfloor 512 / 15 \\rfloor = 34$.<br>Answer: 34.`
  },
  {
    id: 12226, displayId: "Q6", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the primary index on Ssn over the same EMPLOYEE file ($b = 7500$ data blocks), the number of first-level index entries is ____.`,
    answer: "7500",
    solution: `A primary index is sparse: one entry per data block.<br>So $r_1 = b = 7500$ entries.<br>Answer: 7500.`
  },
  {
    id: 12227, displayId: "Q7", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the primary index on Ssn ($r_1 = 7500$ entries, $\\text{bfr}_i = 34$), the number of first-level index blocks is ____.`,
    answer: "221",
    solution: `$b_1 = \\lceil 7500 / 34 \\rceil = 221$ blocks.<br>Answer: 221.`
  },
  {
    id: 12228, displayId: "Q8", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `If we turn the primary index on Ssn ($b_1 = 221$ blocks, $\\text{bfr}_i = 34$) into a multi-level index, how many index levels are needed?`,
    answer: "3",
    solution: `Level 1: $b_1 = 221$ blocks.<br>Level 2: $b_2 = \\lceil 221 / 34 \\rceil = 7$ blocks.<br>Level 3: $b_3 = \\lceil 7 / 34 \\rceil = 1$ block.<br>Total levels $x = 3$.<br>Answer: 3.`
  },
  {
    id: 12229, displayId: "Q9", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `What is the total number of blocks required by the multi-level primary index above ($b_1 = 221, b_2 = 7, b_3 = 1$)?`,
    answer: "229",
    solution: `Total index blocks = $221 + 7 + 1 = 229$.<br>Answer: 229.`
  },
  {
    id: 12230, displayId: "Q10", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `How many block accesses are needed to search for and retrieve a record from the file using the 3-level primary index above?`,
    answer: "4",
    solution: `Block accesses = $x + 1 = 3 + 1 = 4$ (3 index blocks + 1 data block).<br>Answer: 4.`
  },
  {
    id: 12231, displayId: "Q11", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Now suppose the EMPLOYEE file ($r = 30{,}000$, $B = 512$, $P_B = 6$, $P_R = 7$) is <strong>not</strong> ordered by Ssn (9 bytes), and we construct a <strong>secondary index</strong> on Ssn. The number of first-level index entries is ____.`,
    answer: "30000",
    solution: `A secondary index on a key field is dense: one entry per record.<br>So $r_1 = r = 30000$.<br>Answer: 30000.`
  },
  {
    id: 12232, displayId: "Q12", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the secondary index on Ssn ($r_1 = 30{,}000$, Ssn = 9 bytes, $P_R = 7$ bytes, $B = 512$ bytes), the number of first-level index blocks is ____.`,
    answer: "938",
    solution: `Index entry size $R_i = 9 + 7 = 16$ bytes.<br>$\\text{bfr}_i = \\lfloor 512 / 16 \\rfloor = 32$.<br>$b_1 = \\lceil 30000 / 32 \\rceil = 938$ blocks.<br>Answer: 938.`
  },
  {
    id: 12233, displayId: "Q13", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `How many index levels are needed if we turn the secondary index ($b_1 = 938$, upper-level entry uses $P_B = 6$ bytes &rarr; $\\text{bfr}_i = \\lfloor 512/15 \\rfloor = 34$) into a multi-level index?`,
    answer: "3",
    solution: `Level 1: $b_1 = 938$ blocks.<br>Level 2: $b_2 = \\lceil 938 / 34 \\rceil = 28$ blocks.<br>Level 3: $b_3 = \\lceil 28 / 34 \\rceil = 1$ block.<br>Total levels $x = 3$.<br>Answer: 3.`
  },
  {
    id: 12234, displayId: "Q14", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `What is the total number of blocks required by the multi-level secondary index above ($b_1 = 938, b_2 = 28, b_3 = 1$)?`,
    answer: "967",
    solution: `Total index blocks = $938 + 28 + 1 = 967$.<br>Answer: 967.`
  },
  {
    id: 12235, displayId: "Q15", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `How many block accesses are needed to search for and retrieve a record using the 3-level secondary index above?`,
    answer: "4",
    solution: `Block accesses = $x + 1 = 3 + 1 = 4$.<br>Answer: 4.`
  },
  {
    id: 12236, displayId: "Q16", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `A file has $r = 20{,}000$ records, $R = 50$ bytes, key field $V = 10$ bytes, ordered on the key field (unspanned), block size $B = 1000$ bytes, block pointer $P = 10$ bytes. If a multi-level <strong>primary index</strong> is built on the key field, the total number of blocks required by the index is ____.`,
    answer: "21",
    solution: `File $\\text{bfr} = \\lfloor 1000 / 50 \\rfloor = 20$, so $b = 20000 / 20 = 1000$ blocks.<br>Index entry $R_i = 10 + 10 = 20$ bytes, so $\\text{bfr}_i = 1000 / 20 = 50$.<br>$b_1 = \\lceil 1000 / 50 \\rceil = 20$, $b_2 = \\lceil 20 / 50 \\rceil = 1$.<br>Total index blocks = $20 + 1 = 21$.<br>Answer: 21.`
  },
  {
    id: 12237, displayId: "Q17", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Same parameters as Q16 ($r = 20{,}000, R = 50, V = 10, B = 1000, P = 10$), except the file is ordered on a <strong>non-key</strong> field and a multi-level <strong>secondary index</strong> is built on the key field. Total index blocks required = ____.`,
    answer: "409",
    solution: `Dense level 1: $r_1 = 20000$, $\\text{bfr}_i = 1000 / 20 = 50$.<br>$b_1 = \\lceil 20000 / 50 \\rceil = 400$.<br>$b_2 = \\lceil 400 / 50 \\rceil = 8$.<br>$b_3 = \\lceil 8 / 50 \\rceil = 1$.<br>Total index blocks = $400 + 8 + 1 = 409$.<br>Answer: 409.`
  },
  {
    id: 12238, displayId: "Q18", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 2,
    question: `An ordered file has $r = 30{,}000$ records, $B = 1024$ bytes, $R = 100$ bytes (unspanned), key $V = 9$ bytes, block pointer $P = 6$ bytes. Let $x$ and $y$ be the block accesses required using binary search <em>without</em> an index and <em>with</em> a single-level primary index respectively. Then $x - y$ is ____.`,
    answer: "5",
    solution: `$\\text{bfr} = \\lfloor 1024 / 100 \\rfloor = 10 \\Rightarrow b = 3000$.<br>Without index: $x = \\lceil \\log_2 3000 \\rceil = 12$.<br>Index $\\text{bfr}_i = \\lfloor 1024 / 15 \\rfloor = 68 \\Rightarrow b_i = \\lceil 3000 / 68 \\rceil = 45$.<br>With primary index: $y = \\lceil \\log_2 45 \\rceil + 1 = 6 + 1 = 7$.<br>$x - y = 12 - 7 = 5$.<br>Answer: 5.`
  },
  {
    id: 12239, displayId: "Q19", subject: "DBMS", topic: "Hashing & Indexing", type: "MSQ", marks: 1,
    question: `Consider the following statements:<br>i. For any data file, it is possible to construct two separate sparse first-level indexes on different keys.<br>ii. For any data file, it is possible to construct two separate dense first-level indexes on different keys.<br>iii. For any data file, it is possible to construct a sparse first-level index and a dense second-level index (both useful).<br>iv. For any data file, it is possible to construct a dense first-level index and a sparse second-level index (both useful).<br>Which statement(s) is/are true?`,
    options: [
      { key: "a", text: "(i) & (ii)" },
      { key: "b", text: "(ii) & (iv)" },
      { key: "c", text: "(ii) & (iii) & (iv)" },
      { key: "d", text: "All are true" }
    ],
    answer: ["b"],
    solution: `(i) False: a file can only be physically sorted on one key, so at most one sparse first-level index can exist. (ii) True: any number of dense indexes can exist. (iii) False: a dense index above a sparse index is redundant/useless. (iv) True: standard multi-level index structure.<br>Answer: (b).`
  },
  {
    id: 12240, displayId: "Q20", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider a disk with $B = 512$ bytes, $P_B = 6$ bytes, $P_R = 7$ bytes, $r = 30{,}000$ records, $R = 115$ bytes, unordered on key Ssn (9 bytes). A B$^+$-tree index is built on Ssn. The order $p$ (max child pointers) of a <strong>non-leaf</strong> node is ____.`,
    answer: "34",
    solution: `$(p - 1)\\cdot 9 + p\\cdot 6 \\le 512 \\implies 15p \\le 521 \\implies p = \\lfloor 521/15 \\rfloor = 34$.<br>Answer: 34.`
  },
  {
    id: 12241, displayId: "Q21", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the same B$^+$-tree ($B = 512, P_B = 6, P_R = 7, V = 9$), a leaf node holds $p$ keys, $p$ record pointers, and 1 next-leaf block pointer. The order $p_{\\text{leaf}}$ of a <strong>leaf</strong> node is ____.`,
    answer: "31",
    solution: `$p(9 + 7) + 6 \\le 512 \\implies 16p \\le 506 \\implies p = \\lfloor 506/16 \\rfloor = 31$.<br>Answer: 31.`
  },
  {
    id: 12242, displayId: "Q22", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the same B$^+$-tree ($r = 30{,}000, p_{\\text{leaf}} = 31$), the number of leaf-level blocks needed if blocks are at most 70% full is ____.`,
    answer: "1429",
    solution: `Keys per leaf = $\\lfloor 0.70 \\times 31 \\rfloor = 21$.<br>Leaf blocks = $\\lceil 30000 / 21 \\rceil = 1429$.<br>Answer: 1429.`
  },
  {
    id: 12243, displayId: "Q23", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the same B$^+$-tree (1429 leaf blocks, $p_{\\text{non-leaf}} = 34$), how many total levels are needed if internal nodes are also at most 70% full?`,
    answer: "4",
    solution: `Child pointers per internal node = $\\lfloor 0.70 \\times 34 \\rfloor = 23$.<br>Level 1 (leaf): 1429 blocks.<br>Level 2: $\\lceil 1429 / 23 \\rceil = 63$ blocks.<br>Level 3: $\\lceil 63 / 23 \\rceil = 3$ blocks.<br>Level 4 (root): 1 block.<br>Total levels = 4.<br>Answer: 4.`
  },
  {
    id: 12244, displayId: "Q24", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `What is the total number of blocks required by the B$^+$-tree in Q23?`,
    answer: "1496",
    solution: `Total blocks = $1429 + 63 + 3 + 1 = 1496$.<br>Answer: 1496.`
  },
  {
    id: 12245, displayId: "Q25", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider a disk with $B = 512, P_B = 6, P_R = 7, r = 30{,}000, V = 9$. Using the PDF's formula $(p-1)V + pP_B \\le 512$, the order of the non-leaf node is ____.`,
    answer: "34",
    solution: `<strong>PDF note:</strong> Although the prompt text mentions B-tree (with $p-1$ record pointers), the PDF's own solution omits $P_R$ and solves $(p-1)\\cdot 9 + p\\cdot 6 \\le 512 \\implies p = 34$.<br>Answer: 34.`
  },
  {
    id: 12246, displayId: "Q26", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the same tree ($r = 30{,}000, p_{\\text{leaf}} = 31$, 70% full), the number of leaf-level blocks needed is ____.`,
    answer: "1429",
    solution: `Keys per node = $\\lfloor 0.7 \\times 31 \\rfloor = 21$.<br>Leaf-level blocks = $\\lceil 30000 / 21 \\rceil = 1429$.<br><strong>PDF typo:</strong> The header line erroneously prints <em>"Solution: 4096"</em> (likely copy-pasted), while the calculation directly below computes <strong>1429</strong>.`
  },
  {
    id: 12247, displayId: "Q27", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `If the B$^+$-tree has full nodes ($p_{\\text{leaf}} = 31$, $p_{\\text{non-leaf}} = 34$, $r = 30{,}000$), the total number of blocks required is ____.`,
    answer: "998",
    solution: `Leaf level: $\\lceil 30000 / 31 \\rceil = 968$.<br>Next level: $\\lceil 968 / 34 \\rceil = 29$.<br>Root level: $\\lceil 29 / 34 \\rceil = 1$.<br>Total = $968 + 29 + 1 = 998$.<br>Answer: 998.`
  },
  {
    id: 12248, displayId: "Q28", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 2,
    question: `The keys $\\{2, 3, 5, 7, 11, 17, 19, 23, 29, 31\\}$ are inserted into an empty B$^+$-tree of order 3 (max 2 keys, 3 children). Which statement is true after construction?`,
    options: [
      { key: "a", text: "The root has only one key value 19." },
      { key: "b", text: "The root has two key values 17 and 19." },
      { key: "c", text: "The root has only one key value 11." },
      { key: "d", text: "Key value 31 is alone in a leaf node." }
    ],
    answer: "c",
    solution: `Inserting all 10 keys in order into an order-3 B$^+$-tree (right-biasing splits) produces a 4-level tree whose root contains the single key <strong>11</strong> (children <code>[5]</code> and <code>[19]</code>).<br>Answer: (c).`
  },
  {
    id: 12249, displayId: "Q29", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 1,
    question: `A B-tree of order 10 (max 9 keys, 10 children) is built by inserting keys <code>10, 20, 30, 25, 15, 5, 17, 27, 37, 35, 32, 22</code> into an empty tree. Which statement is correct?`,
    options: [
      { key: "a", text: "The tree is of height 3" },
      { key: "b", text: "The root node has three keys" },
      { key: "c", text: "The root node always contains a single key 25" },
      { key: "d", text: "Altogether there are three nodes in the tree" }
    ],
    answer: "d",
    solution: `The first 9 keys fill the root. On inserting 35, it splits into 1 root + 2 leaf nodes (3 nodes total). The remaining keys (32, 22) fit in the leaves without further splits. (Note: PDF notes (c) is false if left-biasing is used.)<br>Answer: (d).`
  },
  {
    id: 12250, displayId: "Q30", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 2,
    question: `Consider a B$^+$-tree of order 3 with root <code>[50]</code>, left child <code>[18 | 32]</code> (leaves <code>[1]</code>, <code>[18]</code>, <code>[21]</code>, <code>[39 | 42]</code> — actually <code>[1]</code>, <code>[18 | 21]</code>, <code>[39 | 42]</code>) and right child <code>[59]</code> (leaves <code>[52]</code>, <code>[70]</code>).<br>If we insert <code>26</code>, what is the resulting root and internal structure?`,
    options: [
      { key: "a", text: "Root [21 | 50]; children [18], [32], [59]; leaves [1], [18], [21|26], [39|42], [52], [70]" },
      { key: "b", text: "Root [50]; children [18 | 32], [59]; leaves [1], [18], [21|26], [39|42], [52], [70]" },
      { key: "c", text: "Root [50]; children [21 | 32], [59]; leaves [1], [18], [21|26], [39|42], [52], [70]" },
      { key: "d", text: "Root [32]; children [18 | 26], [50 | 59]; leaves [1], [18], [21], [26], [39|42], [52], [70]" }
    ],
    answer: "a",
    solution: `Inserting 26 into leaf <code>[18 | 21]</code> overflows it to <code>[18 | 21 | 26]</code>, splitting into <code>[18]</code> and <code>[21 | 26]</code> and promoting <code>21</code> to <code>[18 | 32]</code>. That overflows to <code>[18 | 21 | 32]</code>, splitting into <code>[18]</code> and <code>[32]</code> and promoting <code>21</code> to the root &rarr; <code>[21 | 50]</code>.<br>Answer: (a).`
  },
  {
    id: 12251, displayId: "Q31", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 2,
    question: `Keys <code>23, 65, 37, 60, 46, 92, 48, 71, 56, 59, 18, 21, 10, 74, 78</code> are inserted in order into a B$^+$-tree of order $p = 4$ (max 3 keys) and $p_{\\text{leaf}} = 3$. The number of <strong>leaf nodes</strong> after all insertions is ____.`,
    answer: "7",
    solution: `After all 15 insertions and 7 splits, the leaf nodes are: <code>[10|18|21]</code>, <code>[23|37]</code>, <code>[46|48]</code>, <code>[56|59]</code>, <code>[60|65]</code>, <code>[71|74]</code>, <code>[78|92]</code>. Total = <strong>7</strong> leaf nodes.<br>Answer: 7.`
  },
  {
    id: 12252, displayId: "Q32", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 2,
    question: `The same 15 keys <code>23, 65, 37, 60, 46, 92, 48, 71, 56, 59, 18, 21, 10, 74, 78</code> are inserted in order into a B-tree of order $p = 4$ (left-biasing). The number of times a node splits during insertion is ____.`,
    answer: "5",
    solution: `Splits occur on inserting: (1) 60, (2) 48, (3) 21, (4) 74 (leaf split), (5) 74 (root split). Total = <strong>5</strong> splits.<br>Answer: 5.`
  },
  {
    id: 12253, displayId: "Q33", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider a B-tree of order 10 with 4 levels (including the root). The <strong>maximum</strong> number of record pointers that can be stored in this B-tree is ____.`,
    answer: "9999",
    solution: `Each node stores at most $10 - 1 = 9$ keys/record pointers.<br>Max nodes per level: Level 1 = 1, Level 2 = 10, Level 3 = 100, Level 4 = 1000.<br>Total record pointers = $(1 + 10 + 100 + 1000) \\times 9 = 9999$.<br>Answer: 9999.`
  },
  {
    id: 12254, displayId: "Q34", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider a B-tree of order 10 with 4 levels (including the root). The <strong>minimum</strong> number of record pointers that can be stored in this B-tree is ____.`,
    answer: "249",
    solution: `Root: min 1 key, min 2 children.<br>Non-root nodes: min $\\lceil 10/2 \\rceil - 1 = 4$ keys, min $\\lceil 10/2 \\rceil = 5$ children.<br>Level 1: 1.<br>Level 2: $2 \\times 4 = 8$.<br>Level 3: $2 \\times 5 \\times 4 = 40$.<br>Level 4: $2 \\times 5 \\times 5 \\times 4 = 200$.<br>Total = $1 + 8 + 40 + 200 = 249$.<br>Answer: 249.`
  },
  {
    id: 12255, displayId: "Q35", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider a B$^+$-tree of order 10 with 4 levels (including the root). The <strong>maximum</strong> number of record pointers that can be stored in this B$^+$-tree is ____.`,
    answer: "9000",
    solution: `In a B$^+$-tree, record pointers are stored only at leaf nodes.<br>Max leaf nodes at level 4 = $10^3 = 1000$. Each holds up to 9 record pointers.<br>Total = $1000 \\times 9 = 9000$.<br>Answer: 9000.`
  },
  {
    id: 12256, displayId: "Q36", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider a B$^+$-tree of order 10 with 4 levels (including the root). The <strong>minimum</strong> number of record pointers that can be stored in this B$^+$-tree is ____.`,
    answer: "200",
    solution: `Min leaf nodes at level 4 = $2 \\times 5 \\times 5 = 50$. Each holds at least $\\lceil 10/2 \\rceil - 1 = 4$ record pointers.<br>Total = $50 \\times 4 = 200$.<br>Answer: 200.`
  },
  {
    id: 12257, displayId: "Q37", subject: "DBMS", topic: "Hashing & Indexing", type: "MSQ", marks: 2,
    question: `Consider a B$^+$-tree where each node holds at most 3 keys. Initially, root is <code>[7]</code> with two leaf children <code>{1, 3, 5}</code> and <code>{7, 9, 11}</code>. Distinct keys from <code>{0, 2, 4, 6, 8, 10, 12}</code> are added in some order, causing the tree to grow by one level. Which set(s) of keys could cause this?`,
    options: [
      { key: "a", text: "{0, 8, 10, 12}" },
      { key: "b", text: "{0, 2, 4, 6, 8}" },
      { key: "c", text: "{0, 2, 10, 12}" },
      { key: "d", text: "{2, 4, 8, 10}" }
    ],
    answer: ["a", "b"],
    solution: `Inserting (a) <code>{0, 8, 10, 12}</code> causes 3 leaf splits (overflowing the root into 4 keys &rarr; split &rarr; height +1). Inserting (b) <code>{0, 2, 4, 6, 8}</code> also triggers 3 leaf splits and a root split. Both (c) and (d) cause only 2 leaf splits, so the root has 3 keys and does not split.<br>Answer: (a), (b).`
  },
  {
    id: 12258, displayId: "Q38", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 2,
    question: `Back to the same original B$^+$-tree (root <code>[7]</code>, leaves <code>{1, 3, 5}</code> and <code>{7, 9, 11}</code>, max 3 keys/node). $X$ distinct keys from <code>{0, 2, 4, 6, 8, 10, 12}</code> are added in some order, and the tree does <strong>not</strong> grow a level. What is the maximum possible value of $X$?`,
    answer: "6",
    solution: `If we insert <code>10, 2</code> first to split both leaves so the root becomes <code>[3 | 7 | 10]</code> with 4 leaves (<code>[1|2], [3|5], [7|9], [10|11]</code>), each leaf has room for 1 more key without splitting! Thus we can insert <code>0, 4, 8, 12</code> (4 more keys) for a total of $X = 2 + 4 = 6$ keys.<br>Answer: 6.`
  },
  {
    id: 12259, displayId: "Q39", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `In a B$^+$-tree of order 5 with root <code>A[52]</code>, internal nodes <code>B[25 | 39]</code> and <code>C[77 | 91]</code>, and linked leaves <code>D[1,4,8] &rarr; E[25,32] &rarr; F[39,44,46] &rarr; G[52,66,67] &rarr; H[77,79,82,85] &rarr; [91,98]</code>.<br>How many nodes must be fetched to answer: "Get all records with search key &gt; 25 and &lt; 70"?`,
    answer: "6",
    solution: `We descend from root <code>A &rarr; B &rarr; E</code>, then follow leaf links <code>E &rarr; F &rarr; G &rarr; H</code> (stopping at 77 &ge; 70).<br>Nodes fetched: <code>A, B, E, F, G, H</code> = 6 nodes.<br>Answer: 6.`
  },
  {
    id: 12260, displayId: "Q40", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Given a hash table $T$ with 20 slots that stores 2000 elements, the load factor $\\alpha$ for $T$ is ____.`,
    answer: "100",
    solution: `Load factor $\\alpha = n / m = 2000 / 20 = 100$.<br>Answer: 100.`
  },
  {
    id: 12261, displayId: "Q41", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 1,
    question: `Keys <code>{10, 28, 2, 7, 45, 25, 40, 29}</code> are inserted in order into an empty hash table (buckets 0..10) using $h(x) = x \\bmod 11$ with linear probing. Which bucket will <code>29</code> eventually occupy?`,
    options: [
      { key: "a", text: "10" },
      { key: "b", text: "8" },
      { key: "c", text: "9" },
      { key: "d", text: "7" }
    ],
    answer: "c",
    solution: `10&rarr;10, 28&rarr;6, 2&rarr;2, 7&rarr;7, 45&rarr;1, 25&rarr;3.<br>40 hashes to 6 (collision &rarr; 7 collision &rarr; 8).<br>29 hashes to 7 (collision &rarr; 8 collision &rarr; <strong>9</strong>).<br>Answer: (c).`
  },
  {
    id: 12262, displayId: "Q42", subject: "DBMS", topic: "Hashing & Indexing", type: "MSQ", marks: 2,
    question: `A hash table of length 10 uses $h(x) = x \\bmod 10$ with linear probing. After inserting 6 keys, the table is: <code>[_, _, 42, 23, 34, 52, 46, 33, _, _]</code>.<br>Which of the following insertion sequence(s) can produce this table?`,
    options: [
      { key: "a", text: "46, 42, 34, 52, 23, 33" },
      { key: "b", text: "34, 42, 23, 52, 33, 46" },
      { key: "c", text: "46, 34, 42, 23, 52, 33" },
      { key: "d", text: "42, 23, 34, 52, 46, 33" }
    ],
    answer: ["c", "d"],
    solution: `Checking each sequence:<br>&bull; (a) 52 lands at slot 3 (wrong).<br>&bull; (b) 33 lands at slot 6 and 46 at slot 7 (wrong).<br>&bull; (c) 46&rarr;6, 34&rarr;4, 42&rarr;2, 23&rarr;3, 52&rarr;5, 33&rarr;7 (matches!).<br>&bull; (d) 42&rarr;2, 23&rarr;3, 34&rarr;4, 52&rarr;5, 46&rarr;6, 33&rarr;7 (matches!).<br>Answer: (c), (d).`
  },
  {
    id: 12263, displayId: "Q43", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 2,
    question: `Keys <code>12, 18, 13, 2, 3, 23, 5, 15</code> are inserted into an empty hash table of length 10 using open addressing with $h(k) = k \\bmod 10$ and quadratic probing $(h(k) + i^2) \\bmod 10$. What is the resultant hash table?`,
    options: [
      { key: "a", text: "[_, _, 12, 13, 3, 5, 2, 23, 18, 15]" },
      { key: "b", text: "[15, _, 12, 13, 3, 2, 23, _, 18, 5]" },
      { key: "c", text: "[_, _, 12, 13, 2, 3, 23, 5, 18, 15]" },
      { key: "d", text: "[15, _, 12, 13, 3, 2, _, 23, 18, 5]" }
    ],
    answer: "a",
    solution: `12&rarr;2, 18&rarr;8, 13&rarr;3.<br>2&rarr;2 (collision), $2+1=3$ (collision), $2+4=6$.<br>3&rarr;3 (collision), $3+1=4$.<br>23&rarr;3 (collision), $3+1=4$ (collision), $3+4=7$.<br>5&rarr;5.<br>15&rarr;5 (collision), $5+1=6$ (collision), $5+4=9$.<br>Result: <code>[_, _, 12, 13, 3, 5, 2, 23, 18, 15]</code>.<br>Answer: (a).`
  },
  {
    id: 12264, displayId: "Q44", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 1,
    question: `Keys <code>12, 18, 13, 2, 3, 23, 5, 15</code> are inserted into an empty hash table of length 10 using $h(k) = k \\bmod 10$ and <strong>linear probing</strong>. What is the resultant hash table?`,
    options: [
      { key: "a", text: "[_, _, 2, 23, _, 15, _, _, 18, _]" },
      { key: "b", text: "[_, _, 12, 13, _, 5, _, _, 18, _]" },
      { key: "c", text: "[_, _, 12, 13, 2, 3, 23, 5, 18, 15]" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `12&rarr;2, 18&rarr;8, 13&rarr;3, 2&rarr;4, 3&rarr;5, 23&rarr;6, 5&rarr;7, 15&rarr;9 (skipping occupied slot 8).<br>Result: <code>[_, _, 12, 13, 2, 3, 23, 5, 18, 15]</code>.<br>Answer: (c).`
  },
  {
    id: 12265, displayId: "Q45", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `In a hash table of size 11 with linear probing and $h(k) = k \\bmod 11$, keys <code>43, 36, 92, 87, 11, 4, 71, 13, 14</code> are inserted in order. What is the bucket index of the last record (<code>14</code>)?`,
    answer: "7",
    solution: `43&rarr;10, 36&rarr;3, 92&rarr;4, 87&rarr;0 (coll. at 10), 11&rarr;1 (coll. at 0), 4&rarr;5 (coll. at 4), 71&rarr;6 (coll. at 5), 13&rarr;2.<br>14 hashes to 3 &rarr; 4 &rarr; 5 &rarr; 6 &rarr; <strong>7</strong>.<br>Answer: 7.`
  },
  {
    id: 12266, displayId: "Q46", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `A hash table has 10 slots with $h(k) = k \\bmod 10$ and chaining. 9 keys are inserted: <code>5, 28, 19, 15, 20, 33, 12, 17, 10</code>. The average chain length of the hash table is ____.`,
    answer: "0.9",
    solution: `Average chain length = load factor = $n / m = 9 / 10 = 0.9$.<br>Answer: 0.9.`
  },
  {
    id: 12267, displayId: "Q47", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 2,
    question: `Hash table of size 7 with $H(k) = k \\bmod 7$ and double hashing $H'(k) = 5 - (k \\bmod 5)$. Keys inserted in order: <code>19, 26, 13, 48, 17</code>. What is the resulting table?`,
    options: [
      { key: "a", text: "[13, 48, -, 17, -, 19, 26]" },
      { key: "b", text: "[-, 48, 26, 17, -, 19, 13]" },
      { key: "c", text: "[13, -, 48, 17, -, 19, 26]" },
      { key: "d", text: "[-, 48, 17, 26, 19, 13, -]" }
    ],
    answer: "b",
    solution: `19&rarr;5.<br>26&rarr;5 (coll.), $H'(26) = 5 - 1 = 4$, $(5+4)\\bmod 7 = 2$.<br>13&rarr;6.<br>48&rarr;6 (coll.), $H'(48) = 5 - 3 = 2$, $(6+2)\\bmod 7 = 1$.<br>17&rarr;3.<br>Result: <code>[-, 48, 26, 17, -, 19, 13]</code>.<br>Answer: (b).`
  },
  {
    id: 12268, displayId: "Q48", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 2,
    question: `Double hashing with table size 11, $h_1(k) = k \\bmod 11$, $h_2(k) = 5 - (k \\bmod 5)$. Sequence inserted: <code>16, 23, 9, 34, 12, 56</code>. What is the resultant table (slots 0..10)?`,
    options: [
      { key: "a", text: "1→23, 2→34, 4→12, 5→16, 6→56, 9→9" },
      { key: "b", text: "1→34, 2→23, 4→12, 5→56, 6→16, 9→9" },
      { key: "c", text: "1→34, 2→12, 4→23, 5→16, 6→56, 9→9" },
      { key: "d", text: "1→23, 2→34, 4→12, 5→9, 6→16, 9→56" }
    ],
    answer: "a",
    solution: `16&rarr;5, 23&rarr;1, 9&rarr;9.<br>34&rarr;1 (coll.), $h_2(34) = 5-4 = 1 \\Rightarrow (1+1)\\bmod 11 = 2$.<br>12&rarr;1 (coll.), $h_2(12) = 5-2 = 3 \\Rightarrow (1+3)\\bmod 11 = 4$.<br>56&rarr;1 (coll.), $h_2(56) = 5-1 = 4 \\Rightarrow 5$ (coll.), $9$ (coll.), $2$ (coll.), $6$ (free!).<br>Answer: (a).`
  },
  {
    id: 12269, displayId: "Q49", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 1,
    question: `Which of the following hash functions will distribute keys more uniformly over 10 buckets numbered 0 to 9 for $i$ ranging from 0 to 1000?`,
    options: [
      { key: "a", text: "i² mod 10" },
      { key: "b", text: "i³ mod 10" },
      { key: "c", text: "10 * i mod 10" },
      { key: "d", text: "i mod 10" }
    ],
    answer: "b",
    solution: `<strong>PDF answer: (b)</strong> — Note: $i^3 \\bmod 10$ produces all 10 digits $\\{0..9\\}$ uniformly (each digit once per 10 consecutive integers), as does $i \\bmod 10$ (d). In the classic GATE question, the intended wording had $i^3 \\bmod 10$ as the answer over non-uniform $i^2 \\bmod 10$ and constant $10i \\bmod 10$.<br>Answer: (b).`
  },
  {
    id: 12270, displayId: "Q50", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Consider a hash function that distributes keys uniformly into a hash table of size 40. After hashing how many keys will the probability that a new key collides with an existing one exceed 0.5?`,
    answer: "21",
    solution: `<strong>PDF solution:</strong> Probability that a single new key collides with one of $x$ existing distinct keys is $x / 40$. Setting $x / 40 &gt; 0.5 \\implies x &gt; 20 \\implies x = 21$.<br>Answer: 21.`
  },
  {
    id: 12271, displayId: "Q51", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 1,
    question: `With uniform hashing, what is the probability that at least one collision occurs in a hash table with 1000 buckets and 3 keys?`,
    options: [
      { key: "a", text: "3 / 1000" },
      { key: "b", text: "1 − 3 / 1000" },
      { key: "c", text: "(999/1000) × (998/1000) × (997/1000)" },
      { key: "d", text: "1 − (999/1000 × 998/1000)" }
    ],
    answer: "d",
    solution: `$P(\\text{no collision}) = \\frac{1000}{1000} \\times \\frac{999}{1000} \\times \\frac{998}{1000}$.<br>$P(\\text{collision}) = 1 - \\left(\\frac{999}{1000} \\times \\frac{998}{1000}\\right)$.<br>Answer: (d).`
  },
  {
    id: 12272, displayId: "Q52", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 1,
    question: `We hash $n$ keys into $k = 1000$ memory locations one by one independently and uniformly. What is the probability that the first $i$ records do not produce a collision?`,
    options: [
      { key: "a", text: "1000! / 1000ⁱ" },
      { key: "b", text: "C(1000, i) / 1000ⁱ" },
      { key: "c", text: "P(1000, i) / 1000ⁱ" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Probability = $\\frac{1000 \\cdot 999 \\cdot \\dots \\cdot (1000 - i + 1)}{1000^i} = \\frac{^{1000}P_i}{1000^i}$.<br>Answer: (c).`
  },
  {
    id: 12273, displayId: "Q53", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 2,
    question: `Dynamic hashing for 4-bit keys: main table size 4 indexed by 2 LSBs. Collisions split on 3rd LSB, then 4th LSB (split only on collision).<br>Keys inserted in order: <code>9 (1001), 5 (0101), 10 (1010), 6 (0110), 7 (0111), 1 (0001)</code>.<br>Which state results?`,
    options: [
      { key: "a", text: "00: empty | 01: 0→(0→•, 1→•)? [depth 2 on 01's 1-branch] | 10: 0→•, 1→• | 11: •" },
      { key: "b", text: "00: empty | 01: 0→•, 1→empty | 10: 0→•, 1→(0→•, 1→•) | 11: •" },
      { key: "c", text: "00: empty | 01: 0→(0→•, 1→•), 1→• | 10: 0→•, 1→• | 11: •" },
      { key: "d", text: "00: empty | 01: 0→(0→•, 1→•), 1→• | 10: 0→•, 1→(0→•, 1→•) | 11: empty" }
    ],
    answer: "c",
    solution: `Bucket <code>00</code>: empty.<br>Bucket <code>01</code>: <code>9 (1001)</code> and <code>1 (0001)</code> share 3rd LSB = 0, so they split on 4th LSB (1 on 0, 9 on 1); <code>5 (0101)</code> has 3rd LSB = 1.<br>Bucket <code>10</code>: <code>10 (1010)</code> on 3rd LSB = 0; <code>6 (0110)</code> on 3rd LSB = 1.<br>Bucket <code>11</code>: <code>7 (0111)</code> (no split).<br>Answer: (c).`
  },
  {
    id: 12274, displayId: "Q54", subject: "DBMS", topic: "Hashing & Indexing", type: "MCQ", marks: 2,
    question: `Using the same 4-bit dynamic hashing scheme, the final state is:<br><code>00</code>: empty | <code>01</code>: 0&rarr;&bull;, 1&rarr;(0&rarr;&bull;, 1&rarr;&bull;) | <code>10</code>: 0&rarr;&bull;, 1&rarr;(0&rarr;&bull;, 1&rarr;&bull;) | <code>11</code>: empty.<br>Which sequence of key insertions produces this state?`,
    options: [
      { key: "a", text: "10, 5, 14, 9, 6, 13" },
      { key: "b", text: "6, 10, 14, 9, 5, 1" },
      { key: "c", text: "9, 6, 10, 14, 5, 13" },
      { key: "d", text: "None of the above." }
    ],
    answer: "a",
    solution: `In binary: 10=<code>1010</code>, 5=<code>0101</code>, 14=<code>1110</code>, 9=<code>1001</code>, 6=<code>0110</code>, 13=<code>1101</code>.<br>&bull; Bucket <code>01</code> gets 9 (0), 5 (10), 13 (11) &rarr; splits on 3rd LSB, then 4th LSB of the 1-branch.<br>&bull; Bucket <code>10</code> gets 10 (0), 6 (10), 14 (11) &rarr; splits on 3rd LSB, then 4th LSB of the 1-branch.<br>Answer: (a).`
  },
  {
    id: 12275, displayId: "Q56", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `Given 9 items (keys: <code>69, 66, 80, 35, 18, 60, 89, 70, 12</code>) inserted into a hash table of size 10 using $k \\bmod 10$ and separate chaining. The load factor after all items are inserted is ____.`,
    answer: "0.9",
    solution: `Load factor = number of elements / table size = $9 / 10 = 0.9$.<br>Answer: 0.9.`
  },
  {
    id: 12276, displayId: "Q57", subject: "DBMS", topic: "Hashing & Indexing", type: "NAT", marks: 1,
    question: `For the same hash table (size 10, separate chaining, keys in order <code>69, 66, 80, 35, 18, 60, 89, 70, 12</code>), the average number of probes needed for a successful search over all keys is ____ (round to 2 decimal places).`,
    answer: "1.44",
    solution: `Chains: 0&rarr;<code>[80, 60, 70]</code> (probes 1+2+3=6), 2&rarr;<code>[12]</code> (1), 5&rarr;<code>[35]</code> (1), 6&rarr;<code>[66]</code> (1), 8&rarr;<code>[18]</code> (1), 9&rarr;<code>[69, 89]</code> (1+2=3).<br>Total probes = $6 + 1 + 1 + 1 + 1 + 3 = 13$.<br>Average probes = $13 / 9 \\approx 1.44$.<br>Answer: 1.44.`
  }
];
