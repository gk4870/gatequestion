window.COA_CACHE1 = [
  {
    id: 8101, displayId: "Q1", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Consider a direct mapped cache having 8 cache lines. Each cache line consists of 2 words, and each word is 1 byte. The address bus consists of 7 bits. Which statement is correct?`,
    options: [
      { key: "a", text: "The index field consists of 2 bits." },
      { key: "b", text: "The index field consists of 1 bit." },
      { key: "c", text: "The tag field of the cache consists of 3 bits." },
      { key: "d", text: "The tag field of the cache consists of 2 bits." }
    ],
    answer: "c",
    solution: `8 lines $\\implies 3$ index bits. 2 words/line $\\implies 1$ offset bit. Tag $= 7 - 3 - 1 = 3$ bits.`
  },
  {
    id: 8102, displayId: "Q2", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Using the same direct mapped cache as Q1 (8 lines, 2 words/line, 1 byte/word), what is the total data capacity of the cache?`,
    options: [
      { key: "a", text: "16 bytes" },
      { key: "b", text: "32 bytes" },
      { key: "c", text: "8 bytes" },
      { key: "d", text: "8K bytes" }
    ],
    answer: "a",
    solution: `$8 \\times 2 = 16$ bytes.`
  },
  {
    id: 8103, displayId: "Q3", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `A 2-way set-associative word-addressable cache has a 24-bit address, 8-word block size, and 1024 lines (8K words). How many sets are there? ________`,
    answer: "512",
    solution: `Sets $= \\frac{1024}{2} = 512$.`
  },
  {
    id: 8104, displayId: "Q4", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Consider a 32-bit byte-addressable physical memory and a 2 MB cache with 8 KB blocks. How many bits are in the tag, index, and offset fields if the cache is <b>direct mapped</b>?`,
    options: [
      { key: "a", text: "19, 6, 13" },
      { key: "b", text: "19, 0, 13" },
      { key: "c", text: "11, 8, 13" },
      { key: "d", text: "11, 8, 12" }
    ],
    answer: "c",
    solution: `Block size $= 8\\text{ KB} = 2^{13} \\implies 13$ offset bits. Lines $= 2\\text{ MB}/8\\text{ KB} = 2^8 \\implies 8$ index bits. Tag $= 32 - 8 - 13 = 11$ bits.`
  },
  {
    id: 8105, displayId: "Q5", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Using the same parameters as Q4 (32-bit byte-addressable, 2 MB cache, 8 KB blocks), how many bits are in the tag, index, and offset if the cache is <b>4-way set-associative</b>?`,
    options: [
      { key: "a", text: "13, 6, 13" },
      { key: "b", text: "19, 0, 13" },
      { key: "c", text: "11, 8, 13" },
      { key: "d", text: "11, 8, 12" }
    ],
    answer: "a",
    solution: `Sets $= 2^8 / 4 = 2^6 \\implies 6$ index bits. Offset $= 13$. Tag $= 32 - 6 - 13 = 13$ bits.`
  },
  {
    id: 8106, displayId: "Q6", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Using the same parameters as Q4, how many bits are in the tag, index, and offset if the cache is <b>fully associative</b>?`,
    options: [
      { key: "a", text: "13, 6, 13" },
      { key: "b", text: "19, 0, 13" },
      { key: "c", text: "11, 8, 13" },
      { key: "d", text: "11, 8, 12" }
    ],
    answer: "b",
    solution: `Index $= 0$ bits. Offset $= 13$ bits. Tag $= 32 - 13 = 19$ bits.`
  },
  {
    id: 8107, displayId: "Q7", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Consider a 2-way set-associative cache: word size = 32 bits, cache block = 2048 bits, physical address = 32 bits, 2048 blocks in cache. How many bits are used for tag, index, and offset if memory is <b>word addressable</b>?`,
    options: [
      { key: "a", text: "13, 11, 8" },
      { key: "b", text: "14, 10, 6" },
      { key: "c", text: "16, 10, 6" },
      { key: "d", text: "10, 11, 11" }
    ],
    answer: "c",
    solution: `Sets $= 2048/2 = 2^{10} \\implies 10$ index bits. Block $= 2048/32 = 64$ words $\\implies 6$ offset bits. Tag $= 32 - 10 - 6 = 16$ bits.`
  },
  {
    id: 8108, displayId: "Q8", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `With the same cache as Q7, how many bits are used for tag, index, and offset if memory is <b>byte addressable</b>?`,
    options: [
      { key: "a", text: "13, 11, 8" },
      { key: "b", text: "14, 10, 8" },
      { key: "c", text: "16, 10, 6" },
      { key: "d", text: "10, 11, 11" }
    ],
    answer: "b",
    solution: `Block $= 2048/8 = 256$ bytes $\\implies 8$ offset bits. Sets $= 2^{10} \\implies 10$ index bits. Tag $= 32 - 10 - 8 = 14$ bits.`
  },
  {
    id: 8109, displayId: "Q9", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `An 8-bit processor has a 32-byte cache with two 16-byte blocks. For a <b>direct-mapped</b> cache, how many bits are in tag, index, and offset respectively?`,
    options: [
      { key: "a", text: "5, 1, 1" },
      { key: "b", text: "3, 1, 4" },
      { key: "c", text: "2, 2, 4" },
      { key: "d", text: "4, 1, 2" }
    ],
    answer: "b",
    solution: `Offset $= \\log_2(16) = 4$. Index $= \\log_2(2) = 1$. Tag $= 8 - 4 - 1 = 3$.`
  },
  {
    id: 8110, displayId: "Q10", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `For the same 8-bit processor and 32-byte cache (two 16-byte blocks), if it is <b>2-way set associative</b>, how many bits are in tag, index, and offset?`,
    options: [
      { key: "a", text: "3, 1, 4" },
      { key: "b", text: "4, 0, 4" },
      { key: "c", text: "5, 0, 3" },
      { key: "d", text: "2, 2, 4" }
    ],
    answer: "b",
    solution: `1 set $\\implies 0$ index bits. Offset $= 4$. Tag $= 8 - 4 = 4$.`
  },
  {
    id: 8111, displayId: "Q11", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `A direct-mapped cache with 32-bit byte-addressable memory (word size 32 bits) uses Tag: bits 31–10, Index: bits 9–5, Offset: bits 4–0. What is the size of a cache line in <b>words</b>? ________`,
    answer: "8",
    solution: `Offset = 5 bits $\\implies 32$ bytes/line. Word size = 4 bytes $\\implies 32/4 = 8$ words/line.`
  },
  {
    id: 8112, displayId: "Q12", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `Using the same cache as Q11 (Index bits 9–5), how many lines does the cache have? ________`,
    answer: "32",
    solution: `Index = 5 bits $\\implies 2^5 = 32$ lines.`
  },
  {
    id: 8113, displayId: "Q13", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `A 16 KB 2-way set-associative cache has 32-byte blocks, 32-bit physical addresses, and 32-bit word-addressable memory. How many blocks are in this cache? ________`,
    answer: "512",
    solution: `$16\\text{ KB} / 32\\text{ B} = 2^{14}/2^5 = 2^9 = 512$ blocks.`
  },
  {
    id: 8114, displayId: "Q14", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Using the same cache as Q13, how many bits of tag are stored with each block entry? ________`,
    answer: "21",
    solution: `Block $= 32\\text{ B} = 8$ words $\\implies 3$ offset bits. Sets $= 512/2 = 256 \\implies 8$ index bits. Tag $= 32 - (8 + 3) = 21$ bits.`
  },
  {
    id: 8115, displayId: "Q15", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `A byte-addressable 4-way set-associative cache has capacity 8192 bytes, 4 words/block, and 4 bytes/word. The number of set-index bits and offset bits are:`,
    options: [
      { key: "a", text: "Set-index = 4 bits; Offset = 2 bits" },
      { key: "b", text: "Set-index = 6 bits; Offset = 2 bits" },
      { key: "c", text: "Set-index = 6 bits; Offset = 4 bits" },
      { key: "d", text: "Set-index = 7 bits; Offset = 4 bits" }
    ],
    answer: "d",
    solution: `Block $= 16\\text{ B} \\implies 4$ offset bits. Lines $= 8192/16 = 512$. Sets $= 512/4 = 128 \\implies 7$ index bits.`
  },
  {
    id: 8116, displayId: "Q16", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `A 256-byte cache has 16-byte blocks. To which cache index (in decimal) does address <code>0x28E7</code> map in (i) direct-mapped and (ii) 2-way set-associative cache respectively?`,
    options: [
      { key: "a", text: "7 and 15" },
      { key: "b", text: "15 and 7" },
      { key: "c", text: "14 and 6" },
      { key: "d", text: "14 and 7" }
    ],
    answer: "c",
    solution: `Block number $= \\text{0x28E7} / 16 = \\text{0x28E}$. Direct mapped: 16 lines, $\\text{E} = 14$. 2-way SA: 8 sets, $14 \\bmod 8 = 6$.`
  },
  {
    id: 8117, displayId: "Q17", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `A 2-way set-associative word-addressable cache has 1024 lines, 24-bit address, and 8-word block size. If address <code>(7BE453)₁₆</code> is stored, what is the tag?`,
    options: [
      { key: "a", text: "0x7BE" },
      { key: "b", text: "0x3DF" },
      { key: "c", text: "0x7BE4" },
      { key: "d", text: "data insufficient" }
    ],
    answer: "a",
    solution: `Offset $= 3$ bits, Index $= \\log_2(512) = 9$ bits. Total lower bits $= 12$ (3 hex digits). Upper 12 bits (tag) $= \\text{0x7BE}$.`
  },
  {
    id: 8118, displayId: "Q18", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `A 16 KB 2-way set-associative cache with 32-byte lines on a 64-bit address space uses $x$ index bits. If it were fully associative it would need $y$ index bits. What is $x \\times y$? ________`,
    answer: "0",
    solution: `For a fully-associative cache, $y = 0$, so $x \\times y = 0$.`
  },
  {
    id: 8119, displayId: "Q19", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `A 256 KB 16-way set-associative L2 cache has 64-byte cache lines. How many cache lines are there?`,
    options: [
      { key: "a", text: "2048" },
      { key: "b", text: "512" },
      { key: "c", text: "256" },
      { key: "d", text: "4096" }
    ],
    answer: "d",
    solution: `$\\text{Lines} = \\frac{256 \\times 1024}{64} = 4096$.`
  },
  {
    id: 8120, displayId: "Q20", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `A direct-mapped cache has 1-byte words, word-addressable 20-bit physical address, 11-bit tag, and 16-byte blocks. How many blocks are in this cache? ________`,
    answer: "32",
    solution: `Offset $= 4$ bits. Index $= 20 - 11 - 4 = 5$ bits $\\implies 2^5 = 32$ blocks. <i>(Note: booklet header typo says 0, while its own solution correctly computes <b>32</b>.)</i>`
  },
  {
    id: 8121, displayId: "Q21", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `A 2-way set-associative cache has 4-byte words, byte addressing, 512-byte blocks, and 1024 blocks. On a cache miss, how many data words are brought into the cache? ________`,
    answer: "128",
    solution: `One block is fetched: $512 / 4 = 128$ words.`
  },
  {
    id: 8122, displayId: "Q22", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `A cache has 32-bit addresses, 768 blocks, 128-byte blocks, and 17-bit tags. How many sets and what associativity does it have?`,
    options: [
      { key: "a", text: "128 sets, 6-way" },
      { key: "b", text: "256 sets, 3-way" },
      { key: "c", text: "128 sets, 8-way" },
      { key: "d", text: "Data inadequate" }
    ],
    answer: "b",
    solution: `Offset $= 7$ bits. Index $= 32 - 17 - 7 = 8 \\implies 256$ sets. Associativity $= 768/256 = 3$-way.`
  },
  {
    id: 8123, displayId: "Q23", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `An 8-way set-associative cache allows at most 256 different main memory blocks to map to the same set. Block size is 8 bytes and main memory is 16 MB. What are tag, set, and byte field sizes (in bits)?`,
    options: [
      { key: "a", text: "9, 13, 2" },
      { key: "b", text: "17, 3, 3" },
      { key: "c", text: "18, 3, 3" },
      { key: "d", text: "8, 13, 3" }
    ],
    answer: "d",
    solution: `MM $= 16\\text{ MB} = 2^{24}$. Offset $= 3$ bits. Tag $= \\log_2(256) = 8$ bits. Index $= 24 - 8 - 3 = 13$ bits.`
  },
  {
    id: 8124, displayId: "Q24", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Which of the following computes the set index for a cache with 8-byte blocks and 32 sets (given physical address <code>I</code>)?`,
    options: [
      { key: "a", text: "INDEX = (I / 8) % 32;" },
      { key: "b", text: "INDEX = (I >> 3) & 31;" },
      { key: "c", text: "INDEX = (I & 0xF8) / 8;" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `Offset = 3 bits (divide/shift by 8), index = 5 bits (mod 32 / mask 31). All three expressions compute bits <code>[7:3]</code>.`
  },
  {
    id: 8125, displayId: "Q25", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `A direct-mapped cache has 16 rows (Row 0–15) and 4 words per row (32-bit words, 32-bit word addresses). What is the maximum number of words of main memory data that can be stored in the cache? ________`,
    answer: "64",
    solution: `$16 \\times 4 = 64$ words.`
  },
  {
    id: 8126, displayId: "Q26", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `In the same direct-mapped cache (16 rows, 4 words/row, 32-bit word addresses), how many bits select the cache line?`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "8" },
      { key: "c", text: "16" },
      { key: "d", text: "32" }
    ],
    answer: "a",
    solution: `$\\log_2(16) = 4$ bits.`
  },
  {
    id: 8127, displayId: "Q27", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `In the same cache (16 rows, 4 words/row, 32-bit word addresses), how wide is the tag field?`,
    options: [
      { key: "a", text: "24" },
      { key: "b", text: "28" },
      { key: "c", text: "26" },
      { key: "d", text: "25" }
    ],
    answer: "c",
    solution: `Offset = 2 bits, Index = 4 bits, Tag $= 32 - 4 - 2 = 26$ bits.`
  },
  {
    id: 8128, displayId: "Q28", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `In the same cache (16 rows, 4 words/row), in which cache line does word address <code>0x0002045C</code> map?`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "5" },
      { key: "c", text: "6" },
      { key: "d", text: "7" }
    ],
    answer: "d",
    solution: `Last byte <code>0x5C = 0101 1100</code>. Bits <code>[1:0]=00</code> (offset), bits <code>[5:2]=0111</code> $= 7$ (line).`
  },
  {
    id: 8129, displayId: "Q29", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `For word address <code>0x0002045C</code> in the cache from Q28, what is the hex value of the tag field (upper 26 bits)? ________`,
    answer: "0x0000811",
    accept: ["0x0000811", "0x811", "811"],
    solution: `Shifting <code>0x0002045C</code> right by $6$ bits ($4+2$) gives <code>0x0000811</code>.`
  },
  {
    id: 8130, displayId: "Q30", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `When an access misses in the cache from Q25 (4 words/row, 32-bit words), how many bytes must be fetched from memory?`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "8" },
      { key: "c", text: "16" },
      { key: "d", text: "32" }
    ],
    answer: "c",
    solution: `1 line = 4 words $\\times$ 4 bytes/word = 16 bytes.`
  },
  {
    id: 8131, displayId: "Q31", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `Consider a 64 KB, 2-way set-associative cache with 32-byte blocks in a 32-bit byte-addressable system. What is the total number of cache blocks?`,
    options: [
      { key: "a", text: "2 K blocks" },
      { key: "b", text: "4 K blocks" },
      { key: "c", text: "512 blocks" },
      { key: "d", text: "1 K blocks" }
    ],
    answer: "a",
    solution: `$\\frac{64\\text{ KB}}{32\\text{ B}} = 2^{16}/2^5 = 2^{11} = 2\\text{K blocks}$.`
  },
  {
    id: 8132, displayId: "Q32", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `In the cache from Q31, which address bits are used for indexing?`,
    options: [
      { key: "a", text: "b15..b5 (11 bits)" },
      { key: "b", text: "b13..b4 (10 bits)" },
      { key: "c", text: "b14..b4 (11 bits)" },
      { key: "d", text: "b14..b5 (10 bits)" }
    ],
    answer: "d",
    solution: `Offset = 5 bits (<code>b4..b0</code>). Sets $= 2\\text{K}/2 = 1\\text{K} \\implies 10$ index bits (<code>b14..b5</code>).`
  },
  {
    id: 8133, displayId: "Q33", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `In the cache from Q31, which address bits are used as the tag?`,
    options: [
      { key: "a", text: "b31..b16 (16 bits)" },
      { key: "b", text: "b31..b14 (18 bits)" },
      { key: "c", text: "b31..b15 (17 bits)" },
      { key: "d", text: "b30..b15 (16 bits)" }
    ],
    answer: "c",
    solution: `Tag uses the remaining 17 bits: <code>b31..b15</code>.`
  },
  {
    id: 8134, displayId: "Q34", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `In the cache from Q31, what is the total number of bits used as tags for all blocks?`,
    options: [
      { key: "a", text: "136 K bits" },
      { key: "b", text: "68 K bits" },
      { key: "c", text: "17 K bits" },
      { key: "d", text: "34 K bits" }
    ],
    answer: "d",
    solution: `$2\\text{K lines} \\times 17\\text{ bits/line} = 34\\text{K bits}$.`
  },
  {
    id: 8135, displayId: "Q35", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 1,
    question: `How many possible locations exist for storing address <code>0x45E4</code> in a 64 KB 4-way set-associative cache with 32-byte lines?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "4" },
      { key: "c", text: "16" },
      { key: "d", text: "2048" }
    ],
    answer: "b",
    solution: `In a 4-way set-associative cache, every block maps to 1 set containing <b>4</b> possible lines.`
  },
  {
    id: 8136, displayId: "Q36", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `A 256-byte direct-mapped cache uses 13 tag bits and 2 block-offset bits (byte-addressable). What is the maximum memory size in MB? ________`,
    answer: "2",
    solution: `Cache $= 2^8\\text{ B} \\implies \\text{index}+\\text{offset} = 8$ bits. PA $= 13 + 8 = 21$ bits $\\implies 2^{21}\\text{ B} = 2\\text{ MB}$.`
  },
  {
    id: 8137, displayId: "Q37", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Word-addressed memory: block = 16 words, MM = 64 blocks, cache = 8 blocks, 2-way SA (4 sets). Cache tags:<br>Set 0: <code>0000, 0100</code> · Set 1: <code>1000, 1001</code> · Set 2: <code>1100, 1000</code> · Set 3: <code>0110, 1101</code><br>Which accesses result in a hit? (1) <code>0x37A</code> and (2) <code>0x22C</code>`,
    options: [
      { key: "a", text: "Only (1)" },
      { key: "b", text: "Only (2)" },
      { key: "c", text: "Both (1) and (2)" },
      { key: "d", text: "Neither" }
    ],
    answer: "c",
    solution: `Offset = 4 bits, Set = 2 bits.<br>• <code>0x37A = 001101 | 11 | 1010</code> → Set 3, tag <code>1101</code> (HIT!).<br>• <code>0x22C = 001000 | 10 | 1100</code> → Set 2, tag <code>1000</code> (HIT!).`
  },
  {
    id: 8138, displayId: "Q38", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 1,
    question: `Byte-addressable 32-bit machine, 16-byte blocks, 8 KB direct-mapped write-through cache, 1 valid bit/block. How many metadata bits per cache entry? ________`,
    answer: "20",
    solution: `Offset = 4 bits, lines $= 8\\text{ KB}/16 = 512 \\implies 9$ index bits. Tag $= 32 - 9 - 4 = 19$. Metadata $= 19 + 1 = 20$ bits.`
  },
  {
    id: 8139, displayId: "Q39", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `A 32-bit direct-mapped cache has Offset: bits 0–3, Index: bits 4–14, Tag: bits 15–31. How much space (in KB) is required to store the tags? ________`,
    answer: "4.25",
    solution: `Lines $= 2^{11} = 2048$. Tag = 17 bits. Space $= \\frac{2048 \\times 17}{8 \\times 1024} = 4.25\\text{ KB}$.`
  },
  {
    id: 8140, displayId: "Q40", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `A 64 KB 4-way set-associative write-back cache has 8 words/block (4 bytes/word) and 32-bit physical addresses. What is the overall cache size (in KB) including tag bits? ________`,
    answer: "68.5",
    solution: `Lines $= 64\\text{ KB}/32 = 2^{11}$. Sets $= 2^9 \\implies 9$ index, 5 offset, 18 tag bits. Total $= 64\\text{ KB} + (2^{11} \\times 18)/(8\\times1024) = 64 + 4.5 = 68.5\\text{ KB}$.`
  },
  {
    id: 8141, displayId: "Q41", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Compare 8-word (1 word = 4 bytes, 1 word/line) caches: DM (direct-mapped), S2 (2-way SA LRU), FA (fully associative LRU). Which gives the best steady-state hit rate for repeating sequence: <code>0, 16, 4, 36, ...</code>?`,
    options: [
      { key: "a", text: "DM" },
      { key: "b", text: "S2" },
      { key: "c", text: "FA" },
      { key: "d", text: "Both B and C" }
    ],
    answer: "d",
    solution: `In DM, 4 and 36 conflict on line 1 (2 misses/iter). Both S2 and FA have 0 misses/iter after warm-up.`
  },
  {
    id: 8142, displayId: "Q42", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Using the same caches as Q41 (DM, S2, FA; 8 words, 4 bytes/word), which has the best steady-state hit rate for repeating sequence: <code>0, 4, 8, 12, 16, 20, 24, 28, 32, ...</code>?`,
    options: [
      { key: "a", text: "DM" },
      { key: "b", text: "S2" },
      { key: "c", text: "FA" },
      { key: "d", text: "All give same" }
    ],
    answer: "a",
    solution: `DM has 2 misses/iter (0 and 32), S2 has 3 misses/iter (0, 16, 32), and FA with LRU thrashes completely (0 hits).`
  },
  {
    id: 8143, displayId: "Q43", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Same caches as Q41. Which has the best steady-state hit rate for: <code>0, 4, 8, 12, 16, 20, 24, 28, 32, 28, 24, 20, 16, 12, 8, 4, ...</code>?`,
    options: [
      { key: "a", text: "DM" },
      { key: "b", text: "S2" },
      { key: "c", text: "FA" },
      { key: "d", text: "All have same performance" }
    ],
    answer: "a",
    solution: `DM has only 2 misses/iter (0 and 32); S2 has 4 misses/iter; FA has 0 hits.`
  },
  {
    id: 8144, displayId: "Q44", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Same caches as Q41. Which has the best steady-state hit rate for: <code>0, 4, 8, 12, 32, 36, 40, 44, 16, ...</code>?`,
    options: [
      { key: "a", text: "DM" },
      { key: "b", text: "S2" },
      { key: "c", text: "FA" },
      { key: "d", text: "All have same performance" }
    ],
    answer: "b",
    solution: `DM suffers 8 misses/iter on the 4-pair conflicts; S2 suffers only 3 misses/iter; FA has 0 hits.`
  },
  {
    id: 8145, displayId: "Q45", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Word address sequence: <code>22, 10, 27, 21, 23, 30, 4, 22, 17, 35, 5, 31, 10, 27, 21</code> (initially empty). How many hits in a 64-byte direct-mapped cache with 8-byte blocks and 4-byte words? ________`,
    answer: "4",
    solution: `Cache = 16 words, 8 lines of 2 words. Tracing gives <b>4</b> hits.`
  },
  {
    id: 8146, displayId: "Q46", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Same sequence as Q45. How many hits in a 64-byte 2-way set-associative LRU cache (8-byte blocks, 4-byte words)? ________`,
    answer: "5",
    solution: `4 sets of 2 lines each. Tracing gives <b>5</b> hits.`
  },
  {
    id: 8147, displayId: "Q47", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "NAT", marks: 2,
    question: `Same sequence as Q45. How many hits in a 64-byte fully-associative LRU cache (8-byte blocks, 4-byte words)? ________`,
    answer: "7",
    solution: `8 blocks fully associative LRU. Tracing gives <b>7</b> hits.`
  },
  {
    id: 8148, displayId: "Q48", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Direct-mapped cache with 16 blocks (0–15) and MM of 256 blocks. References: <code>3, 180, 43, 2, 191, 88, 190, 14, 181, 44, 186, 253</code>. Which blocks remain in the cache?`,
    options: [
      { key: "a", text: "2, 3, 180, 181, 88, 186, 43, 44, 253, 14, 191" },
      { key: "b", text: "3, 180, 43, 2, 191, 88, 190, 14, 181, 44, 186, 253" },
      { key: "c", text: "3, 180, 43, 2, 191, 88, 190, 14, 181, 44, 186" },
      { key: "d", text: "3, 180, 43, 2, 191, 190, 88, 14, 181, 44, 186" }
    ],
    answer: "a",
    solution: `Using <code>block mod 16</code>, block <code>14</code> replaces <code>190</code> at index 14. All other blocks stay.`
  },
  {
    id: 8149, displayId: "Q49", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `Same reference sequence as Q48, but on a 2-way set-associative cache with 8 sets (16 blocks) and LRU replacement. Which blocks remain?`,
    options: [
      { key: "a", text: "3, 180, 43, 2, 191, 14, 181" },
      { key: "b", text: "2, 191, 88, 190, 14, 181" },
      { key: "c", text: "14, 181, 44, 186, 253" },
      { key: "d", text: "88, 2, 186, 3, 43, 180, 44, 181, 253, 190, 14, 191" }
    ],
    answer: "d",
    solution: `Using <code>block mod 8</code>, no set receives more than 2 distinct blocks, so all 12 unique blocks remain.`
  },
  {
    id: 8150, displayId: "Q50", subject: "Computer Organization & Architecture", topic: "Cache Organization", type: "MCQ", marks: 2,
    question: `What is left in a 4-entry, fully associative, <b>MRU</b> cache after accesses: <code>1, 2, 3, 4, 5, 3, 5, 1, 5, 2</code>?`,
    options: [
      { key: "a", text: "1, 2, 3, 5" },
      { key: "b", text: "2, 5, 1, 3" },
      { key: "c", text: "4, 2, 5, 3" },
      { key: "d", text: "both a and b" }
    ],
    answer: "d",
    solution: `When <code>5</code> arrives, MRU block <code>4</code> is evicted. Remaining accesses <code>3, 5, 1, 5, 2</code> are all hits. Set left = <code>{1, 2, 3, 5}</code>.`
  }
];
