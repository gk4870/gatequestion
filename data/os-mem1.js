window.OS_MEM1 = [
  {
    id: 13201, displayId: "Q1", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `In ............ there is no internal fragmentation and is more efficient use of main memory.`,
    options: [
      { key: "a", text: "Fixed partitioning" },
      { key: "b", text: "Dynamic partitioning" },
      { key: "c", text: "Virtual memory paging" },
      { key: "d", text: "Simple segmentation" }
    ],
    answer: "d",
    solution: `In dynamic partitioning or simple segmentation, space in main memory is allocated according to the exact need of the process, so there is no internal fragmentation. Between (b) and (d), the PDF selects simple segmentation as more efficient because dynamic partitioning suffers from needing contiguous memory for the entire variable-sized process.<br>Answer: (d).`
  },
  {
    id: 13202, displayId: "Q2", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `In ............ , there is an inefficient use of memory due to internal fragmentation.`,
    options: [
      { key: "a", text: "Fixed partitioning" },
      { key: "b", text: "Dynamic partitioning" },
      { key: "c", text: "Virtual memory paging" },
      { key: "d", text: "Simple segmentation" }
    ],
    answer: "a",
    solution: `In fixed-sized (static) partitioning, a program of any size occupies an entire fixed partition, causing significant internal fragmentation. Virtual memory paging has negligible internal fragmentation (only in the last page).<br>Answer: (a).`
  },
  {
    id: 13203, displayId: "Q3", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `In ............ , there is an inefficient use of processor due to the need for compaction to counter external fragmentation.`,
    options: [
      { key: "a", text: "Fixed partitioning" },
      { key: "b", text: "Dynamic partitioning" },
      { key: "c", text: "Virtual memory paging" },
      { key: "d", text: "Simple segmentation" }
    ],
    answer: "b",
    solution: `In dynamic partitioning, variable-sized allocations leave free holes scattered in memory (external fragmentation). Compaction must periodically move processes to consolidate free space, consuming processor time.<br>Answer: (b).`
  },
  {
    id: 13204, displayId: "Q4", subject: "Operating Systems", topic: "Memory Management", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are <strong>false</strong>?`,
    options: [
      { key: "a", text: "External fragmentation is a problem with fixed partitioning memory management techniques." },
      { key: "b", text: "Internal fragmentation is a problem with variable partitioning memory management techniques." },
      { key: "c", text: "Memory compaction is employed to counteract internal fragmentation." },
      { key: "d", text: "Dynamic relocation requires memory compaction." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four statements are false:<br>&bull; (a) Fixed partitioning suffers from internal fragmentation, not external fragmentation.<br>&bull; (b) Variable (dynamic) partitioning suffers from external fragmentation, not internal fragmentation.<br>&bull; (c) Memory compaction counteracts <em>external</em> fragmentation, not internal fragmentation.<br>&bull; (d) Paging uses dynamic relocation without requiring compaction.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 13205, displayId: "Q5", subject: "Operating Systems", topic: "Memory Management", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are TRUE?<br>1. Memory compaction requires dynamic relocation.<br>2. First-Fit is a replacement algorithm.<br>3. Best-Fit generally causes less fragmentation than First-Fit.<br>4. A function of a linker is to combine several object modules into a single load module.`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: ["a", "d"],
    solution: `&bull; (1) True: Memory compaction moves running processes, so it requires dynamic relocation (though dynamic relocation does not require compaction).<br>&bull; (2) False: First-Fit is a placement (allocation) algorithm, not a page replacement algorithm.<br>&bull; (3) False: Best-Fit often suffers worse external fragmentation than First-Fit because it leaves very small, unusable fragments.<br>&bull; (4) True: A linker combines several object modules into a single load module.<br><em>PDF note:</em> The PDF answer header contains a typo listing <code>(1)(3)&amp;(4)</code>, whereas its own detailed solution right below correctly marks 1 and 4 as True and 2 and 3 as False.<br>Answer: (a), (d).`
  },
  {
    id: 13206, displayId: "Q6", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q6–Q9):</em> Suppose that we have free segments with sizes: <code>6 KB</code>, <code>17 KB</code>, <code>25 KB</code>, <code>14 KB</code>, and <code>12 KB</code> arranged in order:<br><code>OS | 6KB | IN USE | 17KB | IN USE | 25KB | IN USE | 14KB | IN USE | 12KB</code><br><br>If the placement algorithm is <strong>first-fit</strong>, then a program with size 13 KB is placed in which of the above free segment?`,
    options: [
      { key: "a", text: "17 KB" },
      { key: "b", text: "25 KB" },
      { key: "c", text: "14 KB" },
      { key: "d", text: "12 KB" }
    ],
    answer: "a",
    solution: `First-fit allocates the first free hole that is large enough (≥ 13 KB). Checking in order: 6 KB (too small), <strong>17 KB</strong> (fits).<br>Answer: (a).`
  },
  {
    id: 13207, displayId: "Q7", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q6–Q9):</em> Free segments: <code>6 KB, 17 KB, 25 KB, 14 KB, 12 KB</code>.<br><br>If the placement algorithm is <strong>best-fit</strong>, then a program with size 13 KB is placed in which of the above free segment?`,
    options: [
      { key: "a", text: "17 KB" },
      { key: "b", text: "25 KB" },
      { key: "c", text: "14 KB" },
      { key: "d", text: "12 KB" }
    ],
    answer: "c",
    solution: `Best-fit chooses the smallest free hole that can hold 13 KB. Among {17, 25, 14}, the smallest is <strong>14 KB</strong>.<br>Answer: (c).`
  },
  {
    id: 13208, displayId: "Q8", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q6–Q9):</em> Free segments: <code>6 KB, 17 KB, 25 KB, 14 KB, 12 KB</code>.<br><br>If the placement algorithm is <strong>worst-fit</strong>, then a program with size 13 KB is placed in which of the above free segment?`,
    options: [
      { key: "a", text: "17 KB" },
      { key: "b", text: "25 KB" },
      { key: "c", text: "14 KB" },
      { key: "d", text: "12 KB" }
    ],
    answer: "b",
    solution: `Worst-fit allocates the largest available free hole, which is <strong>25 KB</strong>.<br>Answer: (b).`
  },
  {
    id: 13209, displayId: "Q9", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q6–Q9):</em> Free segments: <code>6 KB, 17 KB, 25 KB, 14 KB, 12 KB</code>.<br><br>If the placement algorithm is <strong>next-fit</strong> and the last allocated segment is 14 KB, then a program with size 13 KB is placed in which of the above free segment?`,
    options: [
      { key: "a", text: "17 KB" },
      { key: "b", text: "25 KB" },
      { key: "c", text: "14 KB" },
      { key: "d", text: "12 KB" }
    ],
    answer: "a",
    solution: `Next-fit starts scanning from after the last allocated segment (14 KB). The 12 KB hole after it is too small for 13 KB, so it wraps around to the beginning: 6 KB is too small, and <strong>17 KB</strong> fits.<br>Answer: (a).`
  },
  {
    id: 13210, displayId: "Q10", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `Any ............ mechanism must have the flexibility to allow several processes to access the same portion of main memory.`,
    options: [
      { key: "a", text: "Relocation" },
      { key: "b", text: "protection" },
      { key: "c", text: "sharing" },
      { key: "d", text: "organization" }
    ],
    answer: "b",
    solution: `A memory <strong>protection</strong> mechanism must not be overly rigid; it must have the flexibility to allow several cooperating processes to share access to the same portion of main memory.<br>Answer: (b).`
  },
  {
    id: 13211, displayId: "Q11", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q11–Q13):</em> Suppose the free holes in memory are kept in a linked list of <code>H1(300KB)</code>, <code>H2(200KB)</code>, <code>H3(600KB)</code>, <code>H4(100KB)</code>, and <code>H5(500KB)</code>, in that order. Four processes, <code>P1(189KB)</code>, <code>P2(252KB)</code>, <code>P3(433KB)</code> and <code>P4(525KB)</code> arrive in that order. How will the processes be placed using <strong>First-fit</strong>?`,
    options: [
      { key: "a", text: "P1 in H2, P2 in H3, P3 in H5, P4 cannot be placed." },
      { key: "b", text: "P1 in H1, P2 in H3, P3 in H5, P4 cannot be placed" },
      { key: "c", text: "P1 in H2, P2 in H4, P3 in H5, P4 in H3" },
      { key: "d", text: "P1 in H1, P2 in H4, P3 in H3, P4 in H5" }
    ],
    answer: "b",
    solution: `Using First-fit:<br>&bull; P1 (189 KB) → H1 (300 KB, leaves 111 KB).<br>&bull; P2 (252 KB) → H3 (600 KB, leaves 348 KB).<br>&bull; P3 (433 KB) → H5 (500 KB, leaves 67 KB).<br>&bull; P4 (525 KB) → cannot be placed (no hole ≥ 525 KB remains).<br>Answer: (b).`
  },
  {
    id: 13212, displayId: "Q12", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q11–Q13):</em> Free holes: <code>H1(300KB), H2(200KB), H3(600KB), H4(100KB), H5(500KB)</code>. Processes: <code>P1(189KB), P2(252KB), P3(433KB), P4(525KB)</code>.<br><br>How will the processes be placed using <strong>Best-fit</strong>?`,
    options: [
      { key: "a", text: "P1 in H2, P2 in H1, P3 in H5, P4 in H3" },
      { key: "b", text: "P1 in H1, P2 in H2, P3 in H3, P4 in H5" },
      { key: "c", text: "P1 in H1, P2 in H3, P3 in H5, P4 cannot be placed" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `Using Best-fit:<br>&bull; P1 (189 KB) → H2 (200 KB).<br>&bull; P2 (252 KB) → H1 (300 KB).<br>&bull; P3 (433 KB) → H5 (500 KB).<br>&bull; P4 (525 KB) → H3 (600 KB).<br>Answer: (a).`
  },
  {
    id: 13213, displayId: "Q13", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q11–Q13):</em> Free holes: <code>H1(300KB), H2(200KB), H3(600KB), H4(100KB), H5(500KB)</code>. Processes: <code>P1(189KB), P2(252KB), P3(433KB), P4(525KB)</code>.<br><br>How will the processes be placed using <strong>Worst-fit</strong>?`,
    options: [
      { key: "a", text: "P1 in H2, P2 in H1, P3 in H5, P4 in H3" },
      { key: "b", text: "P1 in H5, P2 in H3, P3 and P4 cannot be placed" },
      { key: "c", text: "P1 in H3, P2 in H5, P3 and P4 cannot be placed" },
      { key: "d", text: "P1 in H1, P2 in H3, P3 in H5, P4 cannot be placed" }
    ],
    answer: "c",
    solution: `Using Worst-fit:<br>&bull; P1 (189 KB) → H3 (600 KB, leaves 411 KB).<br>&bull; P2 (252 KB) → H5 (500 KB, leaves 248 KB).<br>&bull; Largest remaining hole is 411 KB, so neither P3 (433 KB) nor P4 (525 KB) can be placed.<br>Answer: (c).`
  },
  {
    id: 13214, displayId: "Q14", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 2,
    question: `A computer provides the user with virtual address space of $2^{30}$ words or 1G word. Pages of size 1024 words or 1K word are used for implementing virtual memory where the byte addressable main memory is equal to $2^{20}$ bytes or 1MB. If the virtual address is $(11223344)_{16}$ and the word size is 32-bits, then the value of page number and page offset in decimal respectively is`,
    options: [
      { key: "a", text: "11223, 344" },
      { key: "b", text: "280716, 836" },
      { key: "c", text: "4488C, 344" },
      { key: "d", text: "70179, 836" }
    ],
    answer: "d",
    solution: `1 word = 32 bits = 4 bytes.<br>Since main memory is byte-addressable:<br>&bull; Virtual address space = $2^{30} \\times 4 = 2^{32}$ bytes → 32-bit VA.<br>&bull; Page size = $2^{10} \\times 4 = 2^{12}$ bytes → 12-bit offset (last 3 hex digits).<br>&bull; Page number bits = $32 - 12 = 20$ bits (first 5 hex digits).<br>For VA = $(11223344)_{16}$:<br>&bull; Page number = $(11223)_{16} = 70179_{10}$.<br>&bull; Offset = $(344)_{16} = 836_{10}$.<br>Answer: (d).`
  },
  {
    id: 13215, displayId: "Q15", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `Consider a logical address space of 64 pages of 1024 words each, mapped onto a physical memory of 32 frames. If the physical memory is word addressable and word size is 32-bits, then the number of bits in the logical address and in the physical address respectively is`,
    options: [
      { key: "a", text: "15, 16" },
      { key: "b", text: "16, 15" },
      { key: "c", text: "18, 17" },
      { key: "d", text: "17, 18" }
    ],
    answer: "b",
    solution: `&bull; Number of pages = $64 = 2^6$ → 6 bits for page number.<br>&bull; Page size = $1024 = 2^{10}$ words (word-addressable) → 10 bits for offset.<br>&bull; Logical address bits = $6 + 10 = 16$ bits.<br>&bull; Number of frames = $32 = 2^5$ → 5 bits for frame number.<br>&bull; Physical address bits = $5 + 10 = 15$ bits.<br>Answer: (b).`
  },
  {
    id: 13216, displayId: "Q16", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q16–Q19):</em> Consider the virtual memory system with 42-bit virtual addresses and 38-bit physical addresses, in which memory is allocated in 8 KB pages. Suppose a single-level page table is used, in which you also store three metadata bits for each page: Writable, Executable and Valid.<br><br>How long, in bits, is a virtual page number?`,
    answer: "29",
    solution: `Page size = $8\\text{ KB} = 2^3 \\times 2^{10} = 2^{13}$ bytes, so offset = 13 bits.<br>Virtual page number bits = $42 - 13 = 29$ bits (since number of pages $= 2^{42}/2^{13} = 2^{29}$).<br>Answer: 29.`
  },
  {
    id: 13217, displayId: "Q17", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q16–Q19):</em> 42-bit virtual addresses, 38-bit physical addresses, 8 KB pages, 3 metadata bits.<br><br>How long, in bits, is a physical page number?`,
    answer: "25",
    solution: `Frame size = page size = $8\\text{ KB} = 2^{13}$ bytes.<br>Number of frames $= 2^{38}/2^{13} = 2^{25}$, so physical page number (frame number) = 25 bits.<br>Answer: 25.`
  },
  {
    id: 13218, displayId: "Q18", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q16–Q19):</em> 42-bit virtual addresses, 38-bit physical addresses, 8 KB pages, 3 metadata bits.<br><br>How long, in bits, is an offset within a page?`,
    answer: "13",
    solution: `Page size = $8\\text{ KB} = 2^{13}$ bytes, so offset = 13 bits.<br>Answer: 13.`
  },
  {
    id: 13219, displayId: "Q19", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q16–Q19):</em> 42-bit virtual addresses, 38-bit physical addresses, 8 KB pages, 3 metadata bits.<br><br>Assume that page table entries are stored in multiple of 8 bits. How long, in bytes, is a page table entry?`,
    answer: "4",
    solution: `PTE size = frame number bits + metadata bits = $25 + 3 = 28$ bits.<br>Rounding up to a multiple of 8 bits gives $\\lceil 28/8 \\rceil = 4$ bytes.<br>Answer: 4.`
  },
  {
    id: 13220, displayId: "Q20", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `A computer provides the user with virtual address space of $2^{32}$ bytes or 4 GB. Pages of size 4096 bytes or 4 KB are used for implementing virtual memory where the byte addressable main memory is equal to $2^{20}$ bytes or 1 MB. If the virtual address is $(12345678)_{16}$, then the value of page offset in decimal is`,
    answer: "1656",
    solution: `Page size = $4096 = 2^{12}$ bytes → 12 offset bits = $12/4 = 3$ hex digits.<br>Offset = $(678)_{16} = 6 \\times 256 + 7 \\times 16 + 8 = 1536 + 112 + 8 = 1656_{10}$.<br>Answer: 1656.`
  },
  {
    id: 13221, displayId: "Q21", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `A computer provides the user with virtual address space of $2^{32}$ bytes or 4 GB. Pages of size 4096 bytes or 4 KB are used for implementing virtual memory where the byte addressable main memory is equal to $2^{20}$ bytes or 1 MB. If the virtual address is $(12345678)_{16}$, then the value of page number in decimal is`,
    answer: "74565",
    solution: `VA bits = 32, offset bits = 12 (3 hex digits), so page number bits = 20 (first 5 hex digits).<br>Page number = $(12345)_{16} = 1 \\times 65536 + 2 \\times 4096 + 3 \\times 256 + 4 \\times 16 + 5 = 74565_{10}$.<br>Answer: 74565.`
  },
  {
    id: 13222, displayId: "Q22", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `A computer provides the user with virtual address space of $2^{30}$ bytes (or 1 GB). Pages of size 1024 bytes (or 1 KB) are used for implementing virtual memory where the byte addressable main memory is equal to $2^{20}$ bytes or 1 MB. If the virtual address is $(12345678)_{16}$, then the value of page offset in decimal is`,
    answer: "632",
    solution: `Page size = $1024 = 2^{10}$ bytes → 10 offset bits.<br>The last 3 hex digits are $(678)_{16} = 0110\\,0111\\,1000_2$.<br>Taking the lowest 10 bits: $(1001111000)_2 = 632_{10}$.<br>Answer: 632.`
  },
  {
    id: 13223, displayId: "Q23", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `A computer provides the user with virtual address space of $2^{30}$ bytes (or 1 GB). Pages of size 1024 bytes (or 1 KB) are used for implementing virtual memory where the byte addressable main memory is equal to $2^{20}$ bytes or 1 MB. If the virtual address is $(12345678)_{16}$, then the value of page number in decimal is`,
    answer: "298261",
    solution: `VA bits = 30, offset bits = 10, so page number bits = $30 - 10 = 20$ bits.<br>Dropping the lowest 10 bits from $(12345678)_{16}$ gives $(01001000110100010101)_2 = 298261_{10}$.<br>Answer: 298261.`
  },
  {
    id: 13224, displayId: "Q24", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `Assume a virtual memory addressing space of 16 GB and a physical memory addressing space of 4 GB. Let the size of a page be 4 Kbytes. The number of page table entries in the single level page table is (give the exact integer value; PDF writes $2^{22}$)`,
    answer: "4194304",
    solution: `Number of entries in a single-level page table = number of virtual pages:<br>$$\\frac{16 \\times 2^{30}}{4 \\times 2^{10}} = 4 \\times 2^{20} = 2^{22} = 4194304$$<br>Answer: $2^{22}$ (4194304).`
  },
  {
    id: 13225, displayId: "Q25", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q25–Q26):</em> A paging system uses 16-bit address and 4 KB pages. The page tables of two running processes are:<br>&bull; <strong>Process 1:</strong> Page 0 → Frame 3, Page 1 → Frame 7, Page 2 → Frame 1, Page 3 → Frame 5<br>&bull; <strong>Process 2:</strong> Page 0 → Frame 2, Page 1 → Frame 0, Page 2 → Frame 6, Page 3 → Frame 4<br><br>The physical address corresponding to logical address <code>11034</code> generated by Process 1 (in decimal) is`,
    answer: "6938",
    solution: `Page size = $4\\text{ KB} = 4096 = 2^{12}$ bytes.<br>In binary, $11034_{10} = (10\\,101100011010)_2$:<br>&bull; Page number = $(10)_2 = 2$.<br>&bull; Offset = $11034 - 2 \\times 4096 = 2842$.<br>For Process 1, Page 2 maps to Frame 1.<br>Physical address = $1 \\times 4096 + 2842 = 6938$.<br>Answer: 6938.`
  },
  {
    id: 13226, displayId: "Q26", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q25–Q26):</em> 16-bit address, 4 KB pages.<br>&bull; <strong>Process 2:</strong> Page 0 → Frame 2, Page 1 → Frame 0, Page 2 → Frame 6, Page 3 → Frame 4<br><br>The physical address corresponding to logical address <code>12345</code> generated by Process 2 (in decimal) is`,
    answer: "16441",
    solution: `In binary, $12345_{10} = (11\\,000000111001)_2$:<br>&bull; Page number = $(11)_2 = 3$.<br>&bull; Offset = $12345 - 3 \\times 4096 = 57$.<br>For Process 2, Page 3 maps to Frame 4.<br>Physical address = $4 \\times 4096 + 57 = 16384 + 57 = 16441$.<br>Answer: 16441.`
  },
  {
    id: 13227, displayId: "Q27", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q27–Q30):</em> Consider a user program of logical address size 6 pages and page size 4 bytes. Physical memory contains 300 frames. The user program consists of 22 instructions <code>a, b, c, ..., u, v</code> (1 byte each):<br>&bull; Page 0: <code>a,b,c,d</code> → Frame 7<br>&bull; Page 1: <code>e,f,g,h</code> → Frame 26<br>&bull; Page 2: <code>i,j,k,l</code> → Frame 52<br>&bull; Page 3: <code>m,n,o,p</code> → Frame 20<br>&bull; Page 4: <code>q,r,s,t</code> → Frame 55<br>&bull; Page 5: <code>u,v</code> → Frame 6<br><br>What is the physical address for the instruction <code>m</code>?`,
    answer: "80",
    solution: `Instruction <code>m</code> is at Page 3, offset 0 (00 in binary).<br>Page 3 maps to Frame 20 = $(10100)_2$.<br>Physical address = $20 \\times 4 + 0 = (1010000)_2 = 80_{10}$.<br>Answer: 80.`
  },
  {
    id: 13228, displayId: "Q28", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q27–Q30):</em> Page size 4 bytes, Page 0 (<code>a,b,c,d</code>) → Frame 7.<br><br>What is the physical address for the instruction <code>d</code>?`,
    answer: "31",
    solution: `Instruction <code>d</code> is at Page 0, offset 3 (11 in binary).<br>Page 0 maps to Frame 7 = $(111)_2$.<br>Physical address = $7 \\times 4 + 3 = (11111)_2 = 31_{10}$.<br>Answer: 31.`
  },
  {
    id: 13229, displayId: "Q29", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q27–Q30):</em> Page size 4 bytes, Page 5 (<code>u,v</code>) → Frame 6.<br><br>What is the physical address for the instruction <code>v</code>?`,
    answer: "25",
    solution: `Instruction <code>v</code> is at Page 5, offset 1 (01 in binary).<br>Page 5 maps to Frame 6 = $(110)_2$.<br>Physical address = $6 \\times 4 + 1 = (11001)_2 = 25_{10}$.<br><em>PDF note:</em> The PDF typo prints "Page no = 0" instead of "Page no = 5", though it correctly uses Frame 6.<br>Answer: 25.`
  },
  {
    id: 13230, displayId: "Q30", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q27–Q30):</em> Page size 4 bytes, Page 4 (<code>q,r,s,t</code>) → Frame 55.<br><br>What is the physical address for the instruction <code>r</code>?`,
    answer: "221",
    solution: `Instruction <code>r</code> is at Page 4, offset 1 (01 in binary).<br>Page 4 maps to Frame 55 = $(110111)_2$.<br>Physical address = $55 \\times 4 + 1 = (11011101)_2 = 221_{10}$.<br>Answer: 221.`
  },
  {
    id: 13231, displayId: "Q31", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `Consider the virtual memory system with 42-bit virtual addresses and 38-bit physical addresses, in which memory is allocated in 8 KB pages. Suppose a single-level page table is used, in which you also store three metadata bits for each page: Writable, Executable and Valid. How many pages are required to store the page table of each process?`,
    answer: "262144",
    solution: `Page size = $8\\text{ KB} = 2^{13}$ bytes (13 offset bits).<br>Frame number bits = $38 - 13 = 25$ bits. With 3 metadata bits, PTE = $25 + 3 = 28$ bits → byte-aligned to 4 bytes.<br>Number of entries = $2^{42-13} = 2^{29}$.<br>Page table size = $2^{29} \\times 4 = 2^{31}$ bytes.<br>Pages needed = $\\frac{2^{31}}{2^{13}} = 2^{18} = 262144$.<br>Answer: 262144.`
  },
  {
    id: 13232, displayId: "Q32", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 2,
    question: `Assuming a page size of 1 KB and that each page table entry (PTE) takes 4 bytes, how many levels of page tables would be required to map a 34-bit virtual address if every page table fits into a single page?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "3" },
      { key: "c", text: "4" },
      { key: "d", text: "5" }
    ],
    answer: "b",
    solution: `Page size = $1\\text{ KB} = 2^{10}$ bytes → offset = 10 bits, VPN = $34 - 10 = 24$ bits.<br>Entries per page table = $2^{10} / 4 = 2^8$ → 8 index bits per level.<br>Number of levels = $\\lceil 24 / 8 \\rceil = 3$.<br>Answer: (b).`
  },
  {
    id: 13233, displayId: "Q33", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `Consider a machine with a physical memory of 8 GB, a page size of 8 KB, and a page table entry size of 4 bytes. How many levels of page tables would be required to map a 46-bit virtual address space if every page table fits into a single page?`,
    answer: "3",
    solution: `Page size = $8\\text{ KB} = 2^{13}$ bytes → VPN bits = $46 - 13 = 33$ bits.<br>Entries per page table = $8 \\times 2^{10} / 4 = 2^{11}$ → 11 index bits per level.<br>Number of levels = $\\lceil 33 / 11 \\rceil = 3$.<br>Answer: 3.`
  },
  {
    id: 13234, displayId: "Q34", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q34–Q38):</em> Consider the virtual memory system with 32-bit virtual addresses, 25-bit physical addresses and a page size of 4 KB or 4096 bytes. Suppose a single-level page table is used, and each entry of the page table stores three metadata bits for each page. Assume that page table entries are always byte aligned.<br><br>How many bits of each virtual address are needed to represent the page number?`,
    answer: "20",
    solution: `Page size = $4096 = 2^{12}$ bytes → offset = 12 bits.<br>Page number bits = $32 - 12 = 20$ bits.<br>Answer: 20.`
  },
  {
    id: 13235, displayId: "Q35", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q34–Q38):</em> 32-bit VA, 25-bit PA, 4 KB page, 3 metadata bits.<br><br>How many bits of each physical address are needed to represent the frame number?`,
    answer: "13",
    solution: `Offset = 12 bits (since page/frame size = 4096 bytes).<br>Frame number bits = $25 - 12 = 13$ bits.<br>Answer: 13.`
  },
  {
    id: 13236, displayId: "Q36", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q34–Q38):</em> 32-bit VA, 25-bit PA, 4 KB page, 3 metadata bits.<br><br>How many bits of each virtual address are needed to represent the page offset?`,
    answer: "12",
    solution: `Page size = $4096 = 2^{12}$ bytes → 12 bits for offset.<br>Answer: 12.`
  },
  {
    id: 13237, displayId: "Q37", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q34–Q38):</em> 32-bit VA, 25-bit PA, 4 KB page, 3 metadata bits, byte aligned.<br><br>How many bytes are required to represent a page table entry?`,
    answer: "2",
    solution: `PTE size = frame number bits + metadata bits = $13 + 3 = 16$ bits = 2 bytes.<br>Answer: 2.`
  },
  {
    id: 13238, displayId: "Q38", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q34–Q38):</em> 32-bit VA, 25-bit PA, 4 KB page, 3 metadata bits, byte aligned.<br><br>How much memory is required to store the single level page table of each process?`,
    options: [
      { key: "a", text: "1 MB" },
      { key: "b", text: "2 MB" },
      { key: "c", text: "3 MB" },
      { key: "d", text: "4 MB" }
    ],
    answer: "b",
    solution: `Number of pages = $2^{32} / 2^{12} = 2^{20}$.<br>PTE = 2 bytes (from Q37).<br>Page table size = $2^{20} \\times 2\\text{ bytes} = 2\\text{ MB}$.<br>Answer: (b).`
  },
  {
    id: 13239, displayId: "Q39", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q39–Q40):</em> Consider a virtual memory system with 12-bit virtual byte address, 256-byte pages, and 65536 bytes of physical memory. Partial single-level page table:<br><code>VPN 0: V=0 | 1: V=1, 0xFD | 2: V=1, 0x48 | 3: V=0 | 4: V=1, 0x55 | 5: V=1, 0x32</code><br><code>VPN 6: V=1, 6 | 7: V=0, 7 | 8: V=0 | 9: V=1, 0xFE | A: V=1, 0xF2 | B: V=0</code><br><br>What is the total size of the page table (in bytes) for each process on this machine, assuming that the valid, protection, dirty, and use bits take a total of 4 bits and that all the virtual pages are in use?`,
    answer: "32",
    solution: `Number of virtual pages = $2^{12}/2^8 = 2^4 = 16$ pages.<br>Number of physical frames = $65536/256 = 256 = 2^8$ → 8 bits for frame number.<br>Entry size = $8 + 4 = 12$ bits → rounded up to 2 bytes.<br>Total page table size = $16 \\times 2 = 32$ bytes.<br>Answer: 32.`
  },
  {
    id: 13240, displayId: "Q40", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q39–Q40):</em> 12-bit VA, 256-byte pages, VPN <code>A</code> → valid, PPN <code>0xF2</code>.<br><br>The physical address corresponding to the virtual address <code>0xAE2</code> is`,
    options: [
      { key: "a", text: "0xFCE2" },
      { key: "b", text: "0xF2E2" },
      { key: "c", text: "0xFEE2" },
      { key: "d", text: "0xFDE2" }
    ],
    answer: "b",
    solution: `Page size = $256 = 2^8$ bytes → offset is the last 2 hex digits (<code>0xE2</code>).<br>VPN = <code>0xA</code>, which maps to valid frame <code>0xF2</code>.<br>Physical address = <code>0xF2E2</code>.<br>Answer: (b).`
  },
  {
    id: 13241, displayId: "Q41", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q41–Q44):</em> Paged virtual memory system, page size = 1024 bytes (all values decimal, byte-addressed):<br><code>VPN 0: V=1, F=3 | VPN 1: V=0 | VPN 2: V=1, F=7 | VPN 3: V=1, F=0 | VPN 4: V=1, F=2 | VPN 5: V=0</code><br><br>If the virtual address is <code>4000</code>, then the physical address in decimal is`,
    options: [
      { key: "a", text: "928" },
      { key: "b", text: "7341" },
      { key: "c", text: "3130" },
      { key: "d", text: "page fault" }
    ],
    answer: "a",
    solution: `$4000 = 3 \\times 1024 + 928$ → VPN = 3, offset = 928.<br>VPN 3 is valid and maps to frame 0.<br>Physical address = $0 \\times 1024 + 928 = 928$.<br>Answer: (a).`
  },
  {
    id: 13242, displayId: "Q42", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q41–Q44):</em> Page size = 1024 bytes, VPN 2 → Valid, Frame 7.<br><br>If the virtual address is <code>2221</code>, then the physical address in decimal is`,
    options: [
      { key: "a", text: "928" },
      { key: "b", text: "7341" },
      { key: "c", text: "3130" },
      { key: "d", text: "page fault" }
    ],
    answer: "b",
    solution: `$2221 = 2 \\times 1024 + 173$ → VPN = 2, offset = 173.<br>VPN 2 is valid and maps to frame 7.<br>Physical address = $7 \\times 1024 + 173 = 7168 + 173 = 7341$.<br>Answer: (b).`
  },
  {
    id: 13243, displayId: "Q43", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q41–Q44):</em> Page size = 1024 bytes, VPN 1 → Valid = 0.<br><br>If the virtual address is <code>1052</code>, then the physical address in decimal is`,
    options: [
      { key: "a", text: "928" },
      { key: "b", text: "7341" },
      { key: "c", text: "3130" },
      { key: "d", text: "page fault" }
    ],
    answer: "d",
    solution: `$1052 = 1 \\times 1024 + 28$ → VPN = 1, offset = 28.<br>Since the valid bit for VPN 1 is 0, a <strong>page fault</strong> occurs.<br>Answer: (d).`
  },
  {
    id: 13244, displayId: "Q44", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q41–Q44):</em> Page size = 1024 bytes, VPN 0 → Valid, Frame 3.<br><br>If the virtual address is <code>52</code>, then the physical address in decimal is`,
    options: [
      { key: "a", text: "928" },
      { key: "b", text: "7341" },
      { key: "c", text: "3124" },
      { key: "d", text: "3130" }
    ],
    answer: "c",
    solution: `$52 = 0 \\times 1024 + 52$ → VPN = 0, offset = 52.<br>VPN 0 is valid and maps to frame 3.<br>Physical address = $3 \\times 1024 + 52 = 3072 + 52 = 3124$.<br>Answer: (c).`
  },
  {
    id: 13245, displayId: "Q45", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q45–Q46):</em> A CPU generates 40-bit virtual addresses which are converted into 32-bit physical addresses using a TLB. The page size is 8 KB. The processor has a translation look-aside buffer (TLB) which can hold a total of 64 page table entries and is 16-way set associative.<br><br>Assume that the TLB tag does not store any process id. The minimum length of the TLB tag in bits is:`,
    answer: "25",
    solution: `Page size = $8\\text{ KB} = 2^{13}$ bytes → offset = 13 bits.<br>VPN = $40 - 13 = 27$ bits.<br>Number of sets = $64 / 16 = 4 = 2^2$ → index = 2 bits.<br>TLB tag length = $27 - 2 = 25$ bits.<br>Answer: 25.`
  },
  {
    id: 13246, displayId: "Q46", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q45–Q46):</em> 40-bit VA, 32-bit PA, 8 KB page, 64-entry 16-way set associative TLB.<br><br>Assume that each TLB entry holds a TAG, its corresponding physical page number, and 4 status bits. What is the entry size of the TLB (in bytes)?`,
    answer: "6",
    solution: `Tag = 25 bits (from Q45).<br>PPN = $32 - 13 = 19$ bits.<br>Status bits = 4 bits.<br>TLB entry size = $25 + 19 + 4 = 48$ bits = $48/8 = 6$ bytes.<br>Answer: 6.`
  },
  {
    id: 13247, displayId: "Q47", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q47–Q48):</em> Virtual addresses are 18 bits wide, physical addresses are 16 bits wide, page size is 1024 bytes, and the TLB is 4-way set associative with 16 total entries (all numbers in hexadecimal).<br>Relevant TLB set 2 entries: <code>(06, 08, V=1), (0F, 19, V=1), (0A, 09, V=1), (1F, 20, V=1)</code>.<br><br>For the given virtual address <code>0x1FAA4</code>, what is the value of TLB index in binary?`,
    answer: "10",
    solution: `Page size = $1024 = 2^{10}$ bytes → 10 offset bits.<br>Number of sets = $16/4 = 4 = 2^2$ → 2 index bits.<br>Tag bits = $18 - 10 - 2 = 6$ bits.<br><code>0x1FAA4</code> = $(01\\,1111\\,10\\,1010100100)_2$ (18 bits).<br>The 2 index bits right above the 10-bit offset are <strong>10</strong>.<br>Answer: 10.`
  }
];
