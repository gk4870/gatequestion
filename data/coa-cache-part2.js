window.COA_CACHE2 = [
  {
    id: 8151, displayId: "Q51", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `A 64-byte cache has 8-byte blocks, 2-way associativity, 16-bit virtual addresses, physically tagged, and 16 KB physical memory. What is the total number of tag bits in the cache? ________`,
    answer: "72",
    solution: `Offset = 3 bits, Lines $= 64/8 = 8$, Sets $= 4 \\implies 2$ index bits. PA $= 14$ bits. Tag $= 14 - 2 - 3 = 9$ bits. Total $= 8 \\times 9 = 72$.`
  },
  {
    id: 8152, displayId: "Q52", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `What data is in a 4-entry, fully-associative, LRU cache after word accesses: <code>0, 1, 2, 3, 4, 5, 3, 2, 1</code>?`,
    options: [
      { key: "a", text: "1, 2, 3, 4" },
      { key: "b", text: "1, 2, 3, 5" },
      { key: "c", text: "1, 3, 4, 5" },
      { key: "d", text: "1, 2, 4, 5" }
    ],
    answer: "b",
    solution: `After <code>5</code>: <code>{4,5,2,3}</code> (LRU=4). Access 3 (hit), 2 (hit), 1 (miss, evicts 4). Final: <code>{1, 2, 3, 5}</code>.`
  },
  {
    id: 8153, displayId: "Q53", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Fully associative LRU cache with 4 entries. Sequence: <code>8, 9, 5, 2, 6, 5, 9, 10, 3</code>. Which blocks remain at the end?`,
    options: [
      { key: "a", text: "3, 9, 5, 10" },
      { key: "b", text: "9, 5, 2, 10" },
      { key: "c", text: "8, 9, 5, 10" },
      { key: "d", text: "9, 5, 2, 3" }
    ],
    answer: "a",
    solution: `Most recently used 4 distinct blocks at the end are <code>3, 10, 9, 5</code>.`
  },
  {
    id: 8154, displayId: "Q54", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `A 2-way set-associative LRU cache has 4 entries (2 sets), 1-byte lines. What is the Hit/Miss pattern for: <code>0, 1, 2, 3, 7, 0, 3, 8, 1</code>?`,
    options: [
      { key: "a", text: "M MMMMM H M M" },
      { key: "b", text: "MMMMMH M M H" },
      { key: "c", text: "M MMMM H H M M" },
      { key: "d", text: "M MMMM H H M H" }
    ],
    answer: "c",
    solution: `Using <code>addr mod 2</code>: 0(M), 1(M), 2(M), 3(M), 7(M evicts 1), 0(H), 3(H), 8(M evicts 2), 1(M evicts 7) → <code>MMMMMHHMM</code>.`
  },
  {
    id: 8155, displayId: "Q55", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `For unique blocks accessed as <code>A, B, C, B, A</code> on a direct-mapped cache with 4 lines, the booklet asks for probability (%) of the second <code>A</code> being a hit (closest to): ________`,
    answer: "100",
    solution: `Booklet key gives <b>100</b> (assuming A, B, C map to distinct lines in the 4-line cache).`
  },
  {
    id: 8156, displayId: "Q56", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `For access pattern <code>A, B, C, B, A</code> on a fully-associative cache with 2 lines, what is the hit probability (%) of the second <code>A</code>? ________`,
    answer: "0",
    accept: ["0", "100"],
    solution: `With LRU, <code>C</code> evicts <code>A</code>, so hit probability is <b>0%</b>. (With MRU, <code>C</code> evicts <code>B</code>, giving 100%.)`
  },
  {
    id: 8157, displayId: "Q57", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `8-block <b>direct-mapped</b> cache. Block sequence (22 accesses):<br><code>0, 0, 8, 8, 16, 16, 24, 32, 40, 44, 0, 8, 16, 24, 1, 2, 3, 4, 1, 2, 3, 4</code><br>What is the cache hit rate (in %)? ________`,
    answer: "31.82",
    solution: `7 hits out of 22 accesses: $\\frac{7}{22} \\times 100 = 31.82\\%$.`
  },
  {
    id: 8158, displayId: "Q58", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Same 8-block cache and 22-access sequence as Q57, but <b>2-way set-associative LRU</b>. What is the cache hit rate (in %)? ________`,
    answer: "31.82",
    solution: `7 hits out of 22 accesses: $\\frac{7}{22} \\times 100 = 31.82\\%$.`
  },
  {
    id: 8159, displayId: "Q59", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Same 8-block cache and 22-access sequence as Q57, but <b>4-way set-associative LRU</b>. What is the cache hit rate (in %)? ________`,
    answer: "31.82",
    accept: ["31.82", "31.87"],
    solution: `7 hits out of 22 accesses $= 31.82\\%$ (booklet key writes <code>31.87</code> as a rounding typo for <code>7/22</code>).`
  },
  {
    id: 8160, displayId: "Q60", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Same 8-block cache and 22-access sequence as Q57, but <b>fully associative LRU</b>. What is the cache hit rate (in %)? ________`,
    answer: "50",
    solution: `11 hits out of 22 accesses: $\\frac{11}{22} \\times 100 = 50\\%$.`
  },
  {
    id: 8161, displayId: "Q61", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Fully associative LRU cache with 8 blocks (0–7). Requests: <code>4, 3, 25, 8, 19, 6, 25, 8, 16, 35, 45, 22, 8, 3, 16, 25, 7</code>. Which cache block holds memory block <code>7</code>? ________`,
    answer: "5",
    solution: `Block 6 (placed in slot 5) is the LRU block when 7 arrives, so block 7 occupies slot <b>5</b>.`
  },
  {
    id: 8162, displayId: "Q62", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `32-bit address space, 4-way set-associative cache with 5 index bits and 4 byte-offset bits. How large is the data portion of the cache (in bytes)? ________`,
    answer: "2048",
    solution: `Sets $= 2^5 = 32$, Lines $= 32 \\times 4 = 128$, Block $= 2^4 = 16\\text{ B}$. Size $= 128 \\times 16 = 2048\\text{ B}$.`
  },
  {
    id: 8163, displayId: "Q63", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `Direct-mapped cache of 8 words, 2 words/block (4 blocks). Sequence <code>0, 5, 2, 7, 4, 0, 4</code> repeated 10 times. Number of <b>compulsory</b> misses? ________`,
    answer: "5",
    solution: `There are 5 unique blocks (<code>0, 5, 2, 7, 4</code>), so there are <b>5</b> compulsory misses.`
  },
  {
    id: 8164, displayId: "Q64", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `Using the same setup as Q63, what does the booklet report as the number of <b>conflict</b> misses? ________`,
    answer: "0",
    solution: `Booklet classifies the repeating 0/4 misses as capacity misses (Q65), giving <b>0</b> conflict misses.`
  },
  {
    id: 8165, displayId: "Q65", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Using the same setup as Q63 (5 unique blocks in 4-block cache, repeated 10 times), what is the number of <b>capacity</b> misses? ________`,
    answer: "38",
    solution: `2 misses in iteration 1 + $9 \\times 4 = 36$ in iterations 2–10 $= 38$.`
  },
  {
    id: 8166, displayId: "Q66", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `2-way SA LRU cache, 256 blocks (128 sets). Sequence <code>(0,128,256,128,0,128,256,128,1,129,257,129,1,129,257,129)</code> repeated 10 times. Number of conflict misses? ________`,
    answer: "76",
    solution: `1st iteration: 4 conflict misses. Each of next 9 iterations: 8 conflict misses. Total $= 4 + 9 \\times 8 = 76$.`
  },
  {
    id: 8167, displayId: "Q67", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Which one of the following statements is correct?`,
    options: [
      { key: "a", text: "Compulsory misses cannot be reduced by increasing the size of the cache." },
      { key: "b", text: "Increasing the associativity of the cache can increase conflict misses." },
      { key: "c", text: "Capacity misses can be reduced by increasing the associativity of the cache." },
      { key: "d", text: "Compulsory misses can be reduced by increasing the associativity of the cache." }
    ],
    answer: "c",
    solution: `Booklet answer key selects <b>(c)</b>. <i>(Note: strictly, increasing associativity reduces conflict misses, while increasing cache size reduces capacity misses.)</i>`
  },
  {
    id: 8168, displayId: "Q68", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Which one of the following statements is correct?`,
    options: [
      { key: "a", text: "Accessing a set-associative cache is faster than accessing a direct mapped cache." },
      { key: "b", text: "Compulsory misses cannot be totally avoided." },
      { key: "c", text: "A capacity miss occurs when a replaced cache line needs to be accessed again." },
      { key: "d", text: "Compared with a direct mapped cache, a fully associative cache has a larger tag field." }
    ],
    answer: "b",
    solution: `Every block must be fetched at least once (cold start), so compulsory misses cannot be totally avoided.`
  },
  {
    id: 8169, displayId: "Q69", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Match the cache change (fixed total size) with why it might worsen performance:<br>1. Increase block size · 2. Decrease block size · 3. Decrease associativity · 4. Increase associativity<br>(i) Decreases spatial locality · (ii) Decreases temporal locality (fewer blocks) · (iii) Slows cache-hit time · (iv) Increases conflict misses`,
    options: [
      { key: "a", text: "1-ii, 2-iii, 3-i, 4-iv" },
      { key: "b", text: "1-iii, 2-i, 3-iv, 4-ii" },
      { key: "c", text: "1-iv, 2-i, 3-ii, 4-iii" },
      { key: "d", text: "1-ii, 2-i, 3-iv, 4-iii" }
    ],
    answer: "d",
    solution: `1→ii, 2→i, 3→iv, 4→iii.`
  },
  {
    id: 8170, displayId: "Q70", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MSQ", marks: 2,
    question: `Which of the following statement(s) is/are true?`,
    options: [
      { key: "a", text: "It is possible for Conflict Misses in Set-Associative Cache Mapping." },
      { key: "b", text: "Cache block search time in Direct Mapped Caches is larger than in other organizations." },
      { key: "c", text: "Increasing Cache Line size helps decrease Miss Ratio for programs with Spatial Locality." },
      { key: "d", text: "Decreasing Cache Line sizes could decrease Conflict Misses." }
    ],
    answer: ["a", "c", "d"],
    solution: `(b) is false because direct-mapped uses only 1 comparator (fastest search).`
  },
  {
    id: 8171, displayId: "Q71", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Which one of the following statements is correct?`,
    options: [
      { key: "a", text: "Temporal locality means a recently accessed data item is likely to be accessed again in the near future." },
      { key: "b", text: "Spatial locality means variables should be stored close to each other." },
      { key: "c", text: "Temporal locality means a temporary variable is more frequently used than a global variable." },
      { key: "d", text: "Spatial locality means a branch instruction should not branch too far away." }
    ],
    answer: "a",
    solution: `Definition of temporal locality: reuse of recently accessed items in the near future.`
  },
  {
    id: 8172, displayId: "Q72", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Which is the fastest cache mapping function?`,
    options: [
      { key: "a", text: "Direct mapping" },
      { key: "b", text: "Set associative mapping" },
      { key: "c", text: "Fully associative mapping" },
      { key: "d", text: "Cannot say anything" }
    ],
    answer: "a",
    solution: `Only 1 tag comparator is needed in direct mapping.`
  },
  {
    id: 8173, displayId: "Q73", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Which is the slowest cache mapping function?`,
    options: [
      { key: "a", text: "Direct mapping" },
      { key: "b", text: "Set associative mapping" },
      { key: "c", text: "Fully associative mapping" },
      { key: "d", text: "Cannot say anything" }
    ],
    answer: "c",
    solution: `Fully associative compares the tag against all lines in parallel.`
  },
  {
    id: 8174, displayId: "Q74", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Which cache mapping function is most likely to thrash?`,
    options: [
      { key: "a", text: "Direct mapping" },
      { key: "b", text: "Set associative mapping" },
      { key: "c", text: "Fully associative mapping" },
      { key: "d", text: "Cannot say anything" }
    ],
    answer: "a",
    solution: `Conflict misses/thrashing are highest in direct-mapped caches.`
  },
  {
    id: 8175, displayId: "Q75", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `The problem with a cache that uses a <i>write-through</i> policy is that:`,
    options: [
      { key: "a", text: "It runs the risk of leaving main memory invalid for a long period." },
      { key: "b", text: "It cannot be used with multiple CPUs." },
      { key: "c", text: "It slows down the write process." },
      { key: "d", text: "It requires dirty-bit overhead to track modified blocks." }
    ],
    answer: "c",
    solution: `Write-through writes to main memory on every write, slowing down writes.`
  },
  {
    id: 8176, displayId: "Q76", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Which of the following statements is <b>not</b> true about caches?`,
    options: [
      { key: "a", text: "Caches do not have to be as big as the data the program accesses." },
      { key: "b", text: "It takes longer to access a cache if it is full." },
      { key: "c", text: "Cache memories are faster than DRAM." },
      { key: "d", text: "Caches only help if the application reuses its data." }
    ],
    answer: "b",
    solution: `Cache access time is constant regardless of whether the cache is full or partially filled.`
  },
  {
    id: 8177, displayId: "Q77", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Which one of the following is a correct statement?`,
    options: [
      { key: "a", text: "In a set associative cache, blocks mapping to the same set are contiguous in memory." },
      { key: "b", text: "All other things equal, direct mapped caches have lower tag overhead than fully associative caches." },
      { key: "c", text: "Bigger cache blocks always lead to a higher hit rate." },
      { key: "d", text: "On every store, a write-back cache writes to main memory." }
    ],
    answer: "b",
    solution: `Direct-mapped caches use index bits, reducing the number of tag bits per line compared to fully associative.`
  },
  {
    id: 8178, displayId: "Q78", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `A cache has 95% hit ratio, 100 ns access time on hit, and 800 ns on miss. What is the effective access time (ns)? ________`,
    answer: "135",
    solution: `$0.95 \\times 100 + 0.05 \\times 800 = 95 + 40 = 135\\text{ ns}$.`
  },
  {
    id: 8179, displayId: "Q79", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Cache hit = 10 ns, miss = 40 ns, hit rate = 75%. What is the average memory access time?`,
    options: [
      { key: "a", text: "17.5 ns" },
      { key: "b", text: "32.5 ns" },
      { key: "c", text: "40.0 ns" },
      { key: "d", text: "7.5 ns" }
    ],
    answer: "a",
    solution: `$0.75 \\times 10 + 0.25 \\times 40 = 7.5 + 10 = 17.5\\text{ ns}$.`
  },
  {
    id: 8180, displayId: "Q80", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `Cache hit rate = 92%, hit latency = 2 cycles, memory access time = 124 cycles. What is the average memory access latency (cycles)? ________`,
    answer: "11.92",
    solution: `$0.92 \\times 2 + 0.08 \\times (2 + 124) = 1.84 + 10.08 = 11.92\\text{ cycles}$.`
  },
  {
    id: 8181, displayId: "Q81", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Write-back cache: cache read/write = 2 ns, memory read/write = 50 ns, writes = 15%, hit ratio = 90%. What is the average effective memory access time?`,
    options: [
      { key: "a", text: "6.1 ns" },
      { key: "b", text: "7 ns" },
      { key: "c", text: "13.45 ns" },
      { key: "d", text: "3.4 ns" }
    ],
    answer: "b",
    solution: `$0.90 \\times 2 + 0.10 \\times (2 + 50) = 1.8 + 5.2 = 7\\text{ ns}$.`
  },
  {
    id: 8182, displayId: "Q82", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Average access time is 100 ns without L1 and 30 ns with L1. L1 access time is 10 ns. What L1 hit ratio is required?`,
    options: [
      { key: "a", text: "90%" },
      { key: "b", text: "70%" },
      { key: "c", text: "80%" },
      { key: "d", text: "81.8%" }
    ],
    answer: "c",
    solution: `$30 = 10h + (1-h)(110) \\implies 100h = 80 \\implies h = 80\\%$.`
  },
  {
    id: 8183, displayId: "Q83", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `Cache access = 22 ns, main memory fill = 300 ns, hit rate = 80%. Effective access time (ns)? ________`,
    answer: "82",
    solution: `$0.8 \\times 22 + 0.2 \\times (22 + 300) = 17.6 + 64.4 = 82\\text{ ns}$.`
  },
  {
    id: 8184, displayId: "Q84", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `L1: 91% hit, 1 cycle. L2: 98% local hit, 15 cycles. Memory: 140 cycles. Average memory access time (cycles, rounded to 2 decimal places)? ________`,
    answer: "2.60",
    accept: ["2.60", "2.602", "2.6"],
    solution: `$0.91(1) + 0.09\\,[0.98(1+15) + 0.02(1+15+140)] = 2.602\\text{ cycles}$.`
  },
  {
    id: 8185, displayId: "Q85", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `L1 local hit = 40% (5 cycles), L2 local hit = 40% (25 cycles), main memory = 100 cycles. AMAT (cycles)? ________`,
    answer: "56",
    solution: `$5 + 0.6 \\times (25 + 0.6 \\times 100) = 5 + 0.6(85) = 56\\text{ cycles}$.`
  },
  {
    id: 8186, displayId: "Q86", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `<b>Write-through</b> cache: cache r/w = 2 ns, memory r/w = 50 ns, writes = 15%, hit ratio = 90%. Average effective memory access time?`,
    options: [
      { key: "a", text: "6.1 ns" },
      { key: "b", text: "5.9 ns" },
      { key: "c", text: "7 ns" },
      { key: "d", text: "13.45 ns" }
    ],
    answer: "d",
    solution: `$0.85(0.9 \\times 2 + 0.1 \\times 52) + 0.15(50) = 5.95 + 7.5 = 13.45\\text{ ns}$.`
  },
  {
    id: 8187, displayId: "Q87", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `L1: 2 cycles, 90% hit · L2: 15 cycles, 95% hit · L3: 25 cycles, 99% hit · MM: 100 cycles. AMAT (cycles)? ________`,
    answer: "3.63",
    solution: `$0.9(2) + 0.1[0.95(17) + 0.05(0.99(42) + 0.01(142))] = 3.63\\text{ cycles}$.`
  },
  {
    id: 8188, displayId: "Q88", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `2 GHz CPU, base CPI = 1.2, 30% loads/stores, I-cache miss = 2%, D-cache miss = 5%, hit time = 1 cycle, miss penalty = 50 ns. AMAT for instruction access (cycles)? ________`,
    answer: "3",
    solution: `Clock period $= 0.5\\text{ ns}$, so miss penalty $= 50/0.5 = 100$ cycles. $1 + 0.02 \\times 100 = 3\\text{ cycles}$.`
  },
  {
    id: 8189, displayId: "Q89", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `Using the same system as Q88, what is the AMAT for data access (cycles)? ________`,
    answer: "6",
    solution: `$1 + 0.05 \\times 100 = 6\\text{ cycles}$.`
  },
  {
    id: 8190, displayId: "Q90", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Using the same system as Q88, what is the overall CPI including both instruction and data accesses? ________`,
    answer: "4.7",
    solution: `$1.2 + 0.02(100) + 0.30(0.05)(100) = 1.2 + 2 + 1.5 = 4.7$.`
  },
  {
    id: 8191, displayId: "Q91", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `Base CPI = 2, I-miss = 12%, D-miss = 6%, 30% instructions have 1 data reference, miss penalty = 10 cycles. Average CPI? ________`,
    answer: "3.38",
    solution: `$2 + 0.12(10) + 0.3(0.06)(10) = 2 + 1.2 + 0.18 = 3.38$.`
  },
  {
    id: 8192, displayId: "Q92", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `L2 cache: 95% hit rate, 8-cycle hit time, 80-cycle miss penalty to memory. AMAT (cycles)? ________`,
    answer: "12",
    solution: `$0.95(8) + 0.05(8 + 80) = 7.6 + 4.4 = 12\\text{ cycles}$.`
  },
  {
    id: 8193, displayId: "Q93", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Cache = 5 ns, main memory = 80 ns. If 10,000 accesses take 70 µs total, what is the miss rate of the cache? ________`,
    answer: "0.025",
    solution: `AMAT $= 70\\mu\\text{s}/10000 = 7\\text{ ns}$. $7 = 5h + (1-h)(85) \\implies h = 0.975 \\implies$ miss rate $= 0.025$.`
  },
  {
    id: 8194, displayId: "Q94", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `In 1000 memory references: 40 L1 misses, 20 L2 misses. L2 miss penalty = 100 cycles, L2 hit = 10 cycles, L1 hit = 1 cycle, 1.5 memory refs/instruction. Average stall cycles per instruction?`,
    options: [
      { key: "a", text: "3.4 cycles" },
      { key: "b", text: "3.5 cycles" },
      { key: "c", text: "3.2 cycles" },
      { key: "d", text: "3.6 cycles" }
    ],
    answer: "d",
    solution: `Stall per access $= \\frac{40}{1000}(10) + \\frac{20}{1000}(100) = 0.4 + 2.0 = 2.4$. Per instruction $= 2.4 \\times 1.5 = 3.6\\text{ cycles}$.`
  },
  {
    id: 8195, displayId: "Q95", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `2.8 memory accesses/instruction, L1 miss rate = 10%, L2 experiences 10 misses per 1000 instructions. Local miss rate of L2 (to 2 decimal places)? ________`,
    answer: "0.04",
    solution: `L1 misses per 1000 instructions $= 1000 \\times 2.8 \\times 0.1 = 280$. L2 local miss rate $= 10/280 \\approx 0.0357 \\approx 0.04$.`
  },
  {
    id: 8196, displayId: "Q96", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Ideal CPI = 2.0, 50% instructions have data ref, miss penalty = 6 + block size (words).<br>• Cache 1 (1-word): I-miss 4%, D-miss 8%<br>• Cache 2 (4-word): I-miss 2%, D-miss 5%<br>• Cache 3 (4-word): I-miss 2%, D-miss 4%<br>Which spends the <b>most</b> cycles on cache misses?`,
    options: [
      { key: "a", text: "Cache 1" },
      { key: "b", text: "Cache 2" },
      { key: "c", text: "Cache 3" },
      { key: "d", text: "Both a and b" }
    ],
    answer: "a",
    solution: `CPIs: Cache 1 = $2 + 0.04(7) + 0.04(7) = 2.56$, Cache 2 = $2.45$, Cache 3 = $2.40$. Cache 1 spends the most.`
  },
  {
    id: 8197, displayId: "Q97", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `From the three caches in Q96, which has the <b>best</b> performance?`,
    options: [
      { key: "a", text: "Cache 1" },
      { key: "b", text: "Cache 2" },
      { key: "c", text: "Cache 3" },
      { key: "d", text: "Both b and c" }
    ],
    answer: "c",
    solution: `Cache 3 has the lowest CPI ($2.40$), hence the best performance.`
  }
];
