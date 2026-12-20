window.OS_MEM2 = [
  {
    id: 13248, displayId: "Q48", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q47–Q48):</em> 18-bit VA, 16-bit PA, 1024-byte pages, 4-way set associative TLB (16 entries). TLB set 2 contains <code>(Tag=1F, PPN=20, Valid=1)</code> (all hex).<br><br>What is the physical address corresponding to virtual address <code>0x1FAA4</code> (in decimal)?`,
    answer: "33444",
    solution: `From Q47: offset = 10 bits = $(1010100100)_2$, index = $(10)_2 = 2$, tag = $(011111)_2 = \\text{0x1F}$.<br>In TLB set 2, tag <code>0x1F</code> is valid and maps to PPN = <code>0x20</code> = $(100000)_2 = 32_{10}$.<br>Physical address = $(100000\\,1010100100)_2 = 32 \\times 1024 + 676 = 33444$.<br>Answer: 33444.`
  },
  {
    id: 13249, displayId: "Q49", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 2,
    question: `<em>Shared Data (Q49–Q50):</em> Consider the sequential virtual addresses: <code>0x0FFF, 0x7A28, 0x3DAD, 0x3A98, 0x1C19, 0x1000</code>. Assume 4 KB pages and a 4-entry fully associative TLB with LRU replacement.<br><strong>Initial TLB (base-10):</strong> <code>(V=1, Tag=11, PP=12, LRU=2)</code>, <code>(V=1, Tag=7, PP=4, LRU=3)</code>, <code>(V=1, Tag=3, PP=6, LRU=4)</code>, <code>(V=0, Tag=4, PP=9, LRU=1)</code>.<br><strong>Initial Page Table (base-10):</strong> <code>0: V=1,5 | 1: V=0,Disk | 2: V=0,Disk | 3: V=1,6 | 4: V=1,9 | 5: V=1,11 | 6: V=0,Disk | 7: V=1,4 | 8: V=0,Disk | 9: V=0,Disk | 10: V=1,3 | 11: V=1,12</code>.<br><br>Which of the following virtual addresses results in a <strong>TLB Miss</strong>?`,
    options: [
      { key: "a", text: "0x0FFF" },
      { key: "b", text: "0x7A28" },
      { key: "c", text: "0x3DAD" },
      { key: "d", text: "0x3A98" }
    ],
    answer: "a",
    solution: `Page size = $4\\text{ KB} = 2^{12}$ bytes → last 3 hex digits are the page offset; leading hex digit is the VPN/tag.<br>&bull; <code>0x0FFF</code> → VPN = 0: not present in TLB → <strong>TLB miss</strong> (then found in page table at PP=5).<br>&bull; <code>0x7A28</code> → VPN = 7: present in TLB (hit).<br>&bull; <code>0x3DAD</code> → VPN = 3: present in TLB (hit).<br>&bull; <code>0x3A98</code> → VPN = 3: present in TLB (hit).<br>Answer: (a).`
  },
  {
    id: 13250, displayId: "Q50", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 2,
    question: `<em>Shared Data (Q49–Q50):</em> 4 KB pages, 4-entry fully associative TLB with LRU, VA sequence <code>0x0FFF, 0x7A28, 0x3DAD, 0x3A98, 0x1C19, 0x1000</code>.<br><br>Which of the following virtual addresses results in a <strong>page fault</strong>?`,
    options: [
      { key: "a", text: "0x3DAD" },
      { key: "b", text: "0x3A98" },
      { key: "c", text: "0x1C19" },
      { key: "d", text: "0x7000" }
    ],
    answer: "c",
    solution: `For <code>0x1C19</code>, the VPN is <code>1</code>. It is not in the TLB, and in the page table index 1 has <code>Valid = 0</code> (On Disk), causing a <strong>page fault</strong>. Pages 3 and 7 are valid in memory.<br>Answer: (c).`
  },
  {
    id: 13251, displayId: "Q51", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q51–Q53):</em> Consider a processor with 32-bit virtual addresses using a two-level page table. The upper 6 bits determine the page directory index, the next 10 bits determine the index in the second-level page table, and the bottom 16 bits determine the offset.<br><br>How many entries are in a page directory?`,
    options: [
      { key: "a", text: "64" },
      { key: "b", text: "1024" },
      { key: "c", text: "65536" },
      { key: "d", text: "none of the above" }
    ],
    answer: "a",
    solution: `With 6 bits for the page directory index, the number of entries is $2^6 = 64$.<br>Answer: (a).`
  },
  {
    id: 13252, displayId: "Q52", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q51–Q53):</em> 32-bit VA split as <code>6 | 10 | 16</code>.<br><br>How many entries are in a second-level page table?`,
    options: [
      { key: "a", text: "64" },
      { key: "b", text: "1024" },
      { key: "c", text: "65536" },
      { key: "d", text: "4096" }
    ],
    answer: "b",
    solution: `With 10 bits for the second-level page table index, the number of entries is $2^{10} = 1024$.<br>Answer: (b).`
  },
  {
    id: 13253, displayId: "Q53", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q51–Q53):</em> 32-bit VA split as <code>6 | 10 | 16</code>.<br><br>What is the maximum number of virtual pages per process?`,
    options: [
      { key: "a", text: "256 x 2^10" },
      { key: "b", text: "32 x 2^10" },
      { key: "c", text: "128 x 2^10" },
      { key: "d", text: "64 x 2^10" }
    ],
    answer: "d",
    solution: `Offset = 16 bits → page size = $2^{16}$ bytes.<br>Max virtual pages = $\\frac{2^{32}}{2^{16}} = 2^{16} = 64 \\times 2^{10}$.<br>Answer: (d).`
  },
  {
    id: 13254, displayId: "Q54", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q54–Q55):</em> Consider a system using a multi-level paging environment. Virtual address bits are divided as: first 8 bits for 1st level, next 8 bits for 2nd level, next 8 bits for 3rd level, and last 10 bits for offset. Assume each page table entry is 4 bytes.<br><br>What is the amount of memory (in MB) required for storing all the page tables for a maximum size process? (Rounded off to two decimal places)`,
    answer: "64.25",
    solution: `Number of page table entries across all 3 levels for a maximum-size process:<br>&bull; Level 1: $2^8$<br>&bull; Level 2: $2^8 \\times 2^8 = 2^{16}$<br>&bull; Level 3: $2^8 \\times 2^8 \\times 2^8 = 2^{24}$<br>Total size = $(2^8 + 2^{16} + 2^{24}) \\times 4 = 67372032$ bytes.<br>In MB: $\\frac{67372032}{2^{20}} = 64.25\\text{ MB}$.<br>Answer: 64.25.`
  },
  {
    id: 13255, displayId: "Q55", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q54–Q55):</em> Multi-level paging with VA split <code>8 | 8 | 8 | 10</code>, PTE = 4 bytes.<br><br>What is the size of memory (in bytes) required for storing all the page tables for a process that requires 1 MB of memory?`,
    answer: "6144",
    solution: `Process size = $1\\text{ MB} = 2^{20}$ bytes; page size = $2^{10}$ bytes.<br>Number of pages = $2^{20}/2^{10} = 2^{10}$.<br>&bull; Level 3 page tables: $\\lceil 2^{10}/2^8 \\rceil = 2^2 = 4$.<br>&bull; Level 2 page tables: $\\lceil 2^2/2^8 \\rceil = 1$.<br>&bull; Level 1 page table: $1$.<br>Total page tables = $1 + 1 + 4 = 6$.<br>Each table has $2^8$ entries × 4 bytes = 1024 bytes.<br>Total memory = $6 \\times 1024 = 6144$ bytes.<br>Answer: 6144.`
  },
  {
    id: 13256, displayId: "Q56", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 2,
    question: `<em>Shared Data (Q56–Q57):</em> Consider a processor with 50-bit virtual address, 32-bit physical address, and page size 16 KB. Each individual table at any level occupies a single page of physical memory. Each page table entry requires additional 14 bits for special purposes.<br><br>Which of the following is the correct division of the virtual address?`,
    options: [
      { key: "a", text: "<12, 12, 12, 14>" },
      { key: "b", text: "<6, 10, 10, 10, 14>" },
      { key: "c", text: "<10, 12, 14, 14>" },
      { key: "d", text: "<14, 12, 10, 14>" }
    ],
    answer: "a",
    solution: `Page size = $16\\text{ KB} = 2^{14}$ bytes → offset = 14 bits.<br>Frame number bits = $32 - 14 = 18$ bits.<br>PTE size = $18 + 14 = 32$ bits = 4 bytes.<br>Entries per table = $2^{14}/4 = 2^{12}$ → 12 index bits per level.<br>Remaining VPN bits = $50 - 14 = 36 = 12 + 12 + 12$.<br>Division: <code>&lt;12, 12, 12, 14&gt;</code>.<br>Answer: (a).`
  },
  {
    id: 13257, displayId: "Q57", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q56–Q57):</em> 50-bit VA, 32-bit PA, 16 KB page, 4-byte PTE.<br><br>How many entries are there in each individual page table?`,
    answer: "4096",
    solution: `Entries per page table = $\\frac{16\\text{ KB}}{4\\text{ bytes}} = 2^{12} = 4096$.<br>Answer: 4096.`
  },
  {
    id: 13258, displayId: "Q58", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `Consider the following segment table:<br><code>Seg 0: Base=219, Len=600 | Seg 1: Base=2300, Len=14 | Seg 2: Base=90, Len=100 | Seg 3: Base=1327, Len=580 | Seg 4: Base=1952, Len=96</code><br>Assume that the first digit represents the segment number. Which reference is <strong>illegal</strong>?`,
    options: [
      { key: "a", text: "0,430" },
      { key: "b", text: "1,10" },
      { key: "c", text: "2,500" },
      { key: "d", text: "3,400" }
    ],
    answer: "c",
    solution: `Segment 2 has length 100 (valid offsets 0–99), so offset 500 in <code>2,500</code> exceeds the limit and is illegal.<br>Answer: (c).`
  },
  {
    id: 13259, displayId: "Q59", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `Consider the following segment table:<br><code>Seg 0: Base=200, Limit=500 | Seg 1: Base=2000, Limit=50 | Seg 2: Base=100, Limit=90 | Seg 3: Base=1000, Limit=900</code><br>Assuming that the first digit represents the segment number, which of the following logical addresses is/are valid?<br>(i) 0400 &nbsp; (ii) 3100 &nbsp; (iii) 1060 &nbsp; (iv) 3900 &nbsp; (v) 2089`,
    options: [
      { key: "a", text: "Only i, ii and v" },
      { key: "b", text: "Only iii and iv" },
      { key: "c", text: "Only iii and iv" },
      { key: "d", text: "Only iii, iv and v" }
    ],
    answer: "a",
    solution: `&bull; (i) 0,400: 400 &lt; 500 (valid).<br>&bull; (ii) 3,100: 100 &lt; 900 (valid).<br>&bull; (iii) 1,060: 60 ≥ 50 (invalid).<br>&bull; (iv) 3,900: 900 ≥ 900 (invalid; valid range is 0–899).<br>&bull; (v) 2,089: 89 &lt; 90 (valid).<br><em>PDF note:</em> Options (b) and (c) are both printed identically as "Only iii and iv" in the PDF.<br>Answer: (a).`
  },
  {
    id: 13260, displayId: "Q60", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q60–Q65):</em> Consider an architecture using segmentation with paging. The 32-bit virtual address is divided as: <code>4-bit segment | 12-bit page | 16-bit offset</code>.<br>Tables (hex):<br>&bull; Segment Table: <code>0 → Page Table A, 1 → Page Table B, rest invalid</code><br>&bull; Page Table A: <code>0→CAFE, 1→DEAD, 2→BEEF, 3→BA11, rest invalid</code><br>&bull; Page Table B: <code>0→F000, 1→D8BF, rest invalid</code><br><br>Number of segments:`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "8" },
      { key: "c", text: "16" },
      { key: "d", text: "32" }
    ],
    answer: "c",
    solution: `With 4 bits for segment number, there are $2^4 = 16$ segments.<br>Answer: (c).`
  },
  {
    id: 13261, displayId: "Q61", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q60–Q65):</em> 32-bit VA: <code>4-bit segment | 12-bit page | 16-bit offset</code>.<br><br>Maximum size of each segment:`,
    options: [
      { key: "a", text: "4 MB" },
      { key: "b", text: "64 MB" },
      { key: "c", text: "256 MB" },
      { key: "d", text: "32 MB" }
    ],
    answer: "c",
    solution: `Maximum segment size = $2^{12} \\times 2^{16} = 2^{28} = 2^8 \\times 2^{20} = 256\\text{ MB}$.<br>Answer: (c).`
  },
  {
    id: 13262, displayId: "Q62", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q60–Q65):</em> 32-bit VA: <code>4-bit segment | 12-bit page | 16-bit offset</code>.<br><br>Size of each page:`,
    options: [
      { key: "a", text: "4 KB" },
      { key: "b", text: "64 KB" },
      { key: "c", text: "256 KB" },
      { key: "d", text: "32 KB" }
    ],
    answer: "b",
    solution: `Offset = 16 bits → page size = $2^{16} = 64\\text{ KB}$.<br>Answer: (b).`
  },
  {
    id: 13263, displayId: "Q63", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q60–Q65):</em> 32-bit VA: <code>4-bit segment | 12-bit page | 16-bit offset</code>.<br><br>Maximum number of pages per segment:`,
    options: [
      { key: "a", text: "4 K" },
      { key: "b", text: "64 K" },
      { key: "c", text: "256 K" },
      { key: "d", text: "32 K" }
    ],
    answer: "a",
    solution: `12-bit page number → $2^{12} = 4\\text{ K}$ pages per segment.<br>Answer: (a).`
  },
  {
    id: 13264, displayId: "Q64", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q60–Q65):</em> 32-bit VA: <code>4-bit segment | 12-bit page | 16-bit offset</code>.<br><br>Maximum size of each page table (per segment). Assume PTE requires 4 bytes.`,
    options: [
      { key: "a", text: "16 KB" },
      { key: "b", text: "64 KB" },
      { key: "c", text: "256 KB" },
      { key: "d", text: "32 KB" }
    ],
    answer: "a",
    solution: `Max page table size per segment = $2^{12} \\times 4 = 2^{14} = 16\\text{ KB}$.<br>Answer: (a).`
  },
  {
    id: 13265, displayId: "Q65", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 2,
    question: `<em>Shared Data (Q60–Q65):</em> Match the virtual addresses to physical addresses:<br>Virtual addresses: i. <code>00000000</code>, ii. <code>20022002</code>, iii. <code>10015555</code><br>Physical addresses: a. <code>0xD8BF5555</code>, b. <code>0xCAFE0000</code>, c. bad virtual address`,
    options: [
      { key: "a", text: "i-a, ii-b, iii-c" },
      { key: "b", text: "i-b, ii-c, iii-a" },
      { key: "c", text: "i-b, ii-a, iii-c" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `&bull; (i) <code>0 | 000 | 0000</code>: Seg 0 → Table A, Page 0 → <code>CAFE</code> → PA = <code>0xCAFE0000</code> (i-b).<br>&bull; (ii) <code>2 | 002 | 2002</code>: Seg 2 is invalid → bad virtual address (ii-c).<br>&bull; (iii) <code>1 | 001 | 5555</code>: Seg 1 → Table B, Page 1 → <code>D8BF</code> → PA = <code>0xD8BF5555</code> (iii-a).<br>Answer: (b).`
  },
  {
    id: 13266, displayId: "Q66", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `A machine has 48-bit virtual addresses and 32-bit physical addresses. Pages are 8 K. How many entries are needed for an inverted page table?`,
    options: [
      { key: "a", text: "2^19" },
      { key: "b", text: "2^35" },
      { key: "c", text: "2^32" },
      { key: "d", text: "2^4" }
    ],
    answer: "a",
    solution: `An inverted page table has one entry per physical frame:<br>$$\\frac{2^{32}}{8\\text{ KB}} = \\frac{2^{32}}{2^{13}} = 2^{19}$$<br>Answer: (a).`
  },
  {
    id: 13267, displayId: "Q67", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q67–Q68):</em> 32-bit VA space, 4 KB page size, 4 GB physical memory, 16-bit PID, 12 bits of access info, 4-byte single-level PTE. Single-level PTE stores access info + PPN; inverted PTE stores access info + PID + VPN. PTEs are byte aligned.<br><br>How much space (in MB) is needed in memory for a single-level page table?`,
    answer: "4",
    solution: `Number of pages = $2^{32}/2^{12} = 2^{20}$.<br>PTE = $20 + 12 = 32$ bits = 4 bytes.<br>Total size = $2^{20} \\times 4\\text{ bytes} = 4\\text{ MB}$.<br>Answer: 4.`
  },
  {
    id: 13268, displayId: "Q68", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q67–Q68):</em> 32-bit VA, 4 KB page, 4 GB PM, 16-bit PID, 12 access bits, inverted PTE = access info + PID + VPN.<br><br>How much space (in MB) is needed in memory for an inverted page table?`,
    answer: "6",
    solution: `Number of frames = $2^{32}/2^{12} = 2^{20}$.<br>Inverted PTE = $12 + 16 + (32 - 12) = 48$ bits = 6 bytes.<br>Total size = $2^{20} \\times 6\\text{ bytes} = 6\\text{ MB}$.<br>Answer: 6.`
  },
  {
    id: 13269, displayId: "Q69", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q69–Q71):</em> Consider a paging system with the page table stored in main memory.<br><br>If a memory reference takes 200 nanoseconds, how long does a paged memory reference take? (in ns)`,
    answer: "400",
    solution: `One access to read the page table entry in main memory + one access to read the actual data = $200 + 200 = 400$ ns.<br>Answer: 400.`
  },
  {
    id: 13270, displayId: "Q70", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q69–Q71):</em> Memory access = 200 ns.<br><br>If we add a TLB, and 75% of all page-table references are found in the TLB, what is the effective memory reference time (in ns)? (Assume TLB lookup time is zero.)`,
    answer: "250",
    solution: `$$\\text{EMAT} = 0.75(0 + 200) + 0.25(0 + 2 \\times 200) = 150 + 100 = 250\\text{ ns}$$<br>Answer: 250.`
  },
  {
    id: 13271, displayId: "Q71", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q69–Q71):</em> Memory access = 200 ns.<br><br>What if the time to access the TLB is actually 2 ns and 75% of all page references are found in the TLB? (in ns)`,
    answer: "252",
    solution: `$$\\text{EMAT} = 0.75(2 + 200) + 0.25(2 + 2 \\times 200) = 252\\text{ ns}$$<br>Answer: 252.`
  },
  {
    id: 13272, displayId: "Q72", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `Consider a paging system with a single-level page table stored in memory. A memory reference takes 200 nanoseconds to access a page in memory, and a page fault takes 400 nanoseconds. If 75% of all page-table references are found in physical memory, what is the effective address translation time (in ns)?`,
    answer: "300",
    solution: `Address translation requires one memory access (200 ns) to read the page table entry. On a page fault (25% of the time), an extra 400 ns is needed to load the page from disk:<br>$$\\text{EAT}_{\\text{trans}} = 0.75(200) + 0.25(200 + 400) = 150 + 150 = 300\\text{ ns}$$<br>Answer: 300.`
  },
  {
    id: 13273, displayId: "Q73", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `A computer system has a page fault rate of 60%, a page fault service time of 25 milliseconds, and a memory access time of 100 ns. The effective access time with a single-level page table (in ms) is:`,
    answer: "15.00004",
    solution: `<em>PDF quirk:</em> The PDF lists <strong>15.00004 ms or 115.00004 ms</strong> depending on whether the page table is assumed to be in a register or in main memory:<br>&bull; Using the PDF's formula with page table in register: $0.4 \\times 100\\text{ ns} + 0.6 \\times 25 \\times 10^6\\text{ ns} \\approx 15.00004\\text{ ms}$.<br>&bull; With the PDF's second formula (page table not in register, adding 100 ns): the PDF writes <code>100 + 0.4*100 + 0.6*25*10^6 = 115.00004</code> (a decimal/unit typo for <code>15.00014 ms</code> since 100 ns = 0.0001 ms, not 100 ms!).<br>Answer: 15.00004 ms.`
  },
  {
    id: 13274, displayId: "Q74", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q74–Q77):</em> TLB lookup time = 20 ns, TLB hit ratio = 99%, Memory access time = 100 ns, Page fault rate = 0.05%, Swap page time (in or out) = 5,000,000 ns.<br><br>What is the total access time if the page is found in the TLB?`,
    options: [
      { key: "a", text: "20 ns" },
      { key: "b", text: "100 ns" },
      { key: "c", text: "120 ns" },
      { key: "d", text: "220 ns" }
    ],
    answer: "c",
    solution: `TLB hit time = TLB lookup + memory access = $20 + 100 = 120$ ns.<br>Answer: (c).`
  },
  {
    id: 13275, displayId: "Q75", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q74–Q77):</em> TLB = 20 ns, Memory = 100 ns.<br><br>What is the total access time if the page is not found in the TLB but is found in the page table?`,
    options: [
      { key: "a", text: "20 ns" },
      { key: "b", text: "100 ns" },
      { key: "c", text: "120 ns" },
      { key: "d", text: "220 ns" }
    ],
    answer: "d",
    solution: `TLB lookup + page table access + data access = $20 + 100 + 100 = 220$ ns.<br>Answer: (d).`
  },
  {
    id: 13276, displayId: "Q76", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 2,
    question: `<em>Shared Data (Q74–Q77):</em> TLB = 20 ns, Memory = 100 ns, Swap time (in or out) = 5,000,000 ns.<br><br>What is the total access time if a page is not found in the TLB and the page table (assume all pages currently in memory are dirty)?`,
    options: [
      { key: "a", text: "10000120 ns" },
      { key: "b", text: "10000200 ns" },
      { key: "c", text: "10000020 ns" },
      { key: "d", text: "5000220 ns" }
    ],
    answer: "a",
    solution: `Dirty victim must be swapped out and the new page swapped in ($2 \\times 5\\,000\\,000 = 10\\,000\\,000$ ns).<br>PDF calculation: $20 + 100 + 2 \\times 5\\,000\\,000 = 10\\,000\\,120$ ns.<br>Answer: (a).`
  },
  {
    id: 13277, displayId: "Q77", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q74–Q77):</em> TLB = 20 ns, hit = 99%, Memory = 100 ns, PF rate = 0.05%, swap (in or out) = 5,000,000 ns.<br><br>What is the effective access time (in ns) if we assume that 50% of pages currently in memory are dirty? (Rounded off to two decimal places)`,
    answer: "158.50",
    solution: `$$\\text{EAT} = 0.99(20+100) + 0.01\\big(20 + 100 + 0.9995(100) + 0.0005(0.5 \\times 2 \\times 5\\,000\\,000 + 0.5 \\times 5\\,000\\,000)\\big)$$<br>$$= 118.8 + 0.01(219.95 + 3750) = 158.4995 \\approx 158.50\\text{ ns}$$<br>Answer: 158.50.`
  },
  {
    id: 13278, displayId: "Q78", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `Assume that a main memory access takes 100 ns. If we are using a two-level page table and have a 50% TLB hit ratio, the effective memory access time is (assume no memory cache and no page faults):`,
    options: [
      { key: "a", text: "100 ns" },
      { key: "b", text: "200 ns" },
      { key: "c", text: "300 ns" },
      { key: "d", text: "400 ns" }
    ],
    answer: "b",
    solution: `With TLB access time neglected (0 ns), a TLB miss needs 2 page table accesses + 1 data access = $3 \\times 100 = 300$ ns.<br>$$\\text{EMAT} = 0.5(100) + 0.5(300) = 200\\text{ ns}$$<br>Answer: (b).`
  },
  {
    id: 13279, displayId: "Q79", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `Let TLB hit ratio be 80% and assume memory access time is 100 ns. One TLB miss requires an extra memory access to the page table for the frame number. The Effective Access Time to read a virtual address is ______ % slowdown, compared to no-paging.`,
    answer: "20",
    solution: `$$\\text{EAT} = 0.8(100) + 0.2(2 \\times 100) = 80 + 40 = 120\\text{ ns}$$<br>Compared to 100 ns (no paging): $\\frac{120 - 100}{100} \\times 100\\% = 20\\%$ slowdown.<br>Answer: 20.`
  },
  {
    id: 13280, displayId: "Q80", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 2,
    question: `What is the probability of a page fault, using demand paging, if the effective access time is 10 microseconds, the RAM access time is 250 nanoseconds, and the page fault time is 200 milliseconds? Assume that accessing the page table entry takes no time.`,
    options: [
      { key: "a", text: "0.0049 %" },
      { key: "b", text: "1 %" },
      { key: "c", text: "0.00025 %" },
      { key: "d", text: "0.5 %" }
    ],
    answer: "a",
    solution: `Converting all times to microseconds: EAT = 10 μs, RAM = 0.25 μs, PF time = 200,000 μs.<br>$$10 = (1 - p)(0.25) + p(200000) \\implies p = \\frac{9.75}{199999.75} \\approx 0.00004875 \\approx 0.0049\\%$$<br>Answer: (a).`
  },
  {
    id: 13281, displayId: "Q81", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `Consider the following virtual page reference string: <code>7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1</code>. How many page faults would occur if <strong>FIFO</strong> page replacement was used with <strong>three frames</strong> in memory?`,
    answer: "15",
    solution: `Tracing FIFO with 3 frames (<code>*</code> = fault):<br>7*, 0*, 1*, 2*, 0, 3*, 0*, 4*, 2*, 3*, 0*, 3, 2, 1*, 2*, 0, 1, 7*, 0*, 1*<br>Total page faults = <strong>15</strong>.<br>Answer: 15.`
  },
  {
    id: 13282, displayId: "Q82", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `Consider a computer that has a page size of 1024 bytes. Consider the following virtual address reference string for a process:<br><code>350, 2054, 3320, 2441, 2220, 1321, 3764, 2944, 5200, 410, 5011, 4090, 3550, 25, 100</code>.<br>The number of page faults generated for this string when the page replacement policy is <strong>optimal</strong> and there are <strong>three</strong> page frames allocated to the process is:`,
    answer: "7",
    solution: `Dividing each VA by 1024 (floor) gives the page reference string:<br><code>0, 2, 3, 2, 2, 1, 3, 2, 5, 0, 4, 3, 3, 0, 0</code>.<br>With 3 frames under Optimal replacement:<br>0* [0], 2* [0,2], 3* [0,2,3], 2, 2, 1* [1,2,3], 3, 2, 5* [5,2,3], 0* [0,2,3], 4* [0,4,3], 3, 3, 0, 0.<br>Total page faults = <strong>7</strong>.<br>Answer: 7.`
  },
  {
    id: 13283, displayId: "Q83", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `What is the minimum number of page faults for an <strong>optimal</strong> page-replacement strategy for the reference string <code>1,2,3,4,5,3,4,1,6,7,8,7,8,9,7,8,9,5,4,5,4,2</code> with <strong>four</strong> page frames?`,
    answer: "11",
    solution: `Tracing Optimal with 4 frames:<br>1*, 2*, 3*, 4*, 5* (replace 2), 3, 4, 1, 6* (replace 1), 7* (replace 3), 8* (replace 6), 7, 8, 9* (replace 4), 7, 8, 9, 5, 4* (replace 7), 5, 4, 2* (replace 8).<br>Total page faults = <strong>11</strong>.<br>Answer: 11.`
  },
  {
    id: 13284, displayId: "Q84", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `What is the minimum number of page faults for a <strong>FIFO</strong> page-replacement strategy for the reference string <code>1,2,3,4,5,3,4,1,6,7,8,7,8,9,7,8,9,5,4,5,4,2</code> with <strong>three</strong> page frames?`,
    answer: "13",
    solution: `<em>PDF note:</em> The question asks for <strong>three</strong> page frames, and the PDF reports <strong>13</strong> page faults (its diagram mistakenly draws 4 frame boxes for steps 2–10, which corresponds to 13 faults with 4 frames). We retain the PDF's official answer <strong>13</strong>.<br>Answer: 13.`
  },
  {
    id: 13285, displayId: "Q85", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `What is the minimum number of page faults for an <strong>LRU</strong> page-replacement strategy for the reference string <code>1,2,3,4,5,3,4,1,6,7,8,7,8,9,7,8,9,5,4,5,4,2</code> with <strong>four</strong> page frames?`,
    answer: "13",
    solution: `Tracing LRU with 4 frames (<code>*</code> = fault):<br>1*, 2*, 3*, 4*, 5*, 3, 4, 1*, 6*, 7*, 8*, 7, 8, 9*, 7, 8, 9, 5*, 4*, 5, 4, 2*.<br>Total page faults = <strong>13</strong>.<br>Answer: 13.`
  },
  {
    id: 13286, displayId: "Q86", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `What is the minimum number of page faults for an <strong>MRU</strong> page-replacement strategy for the reference string <code>1,2,3,4,5,3,4,1,6,7,8,7,8,9,7,8,9,5,4,5,4,2</code> with <strong>three</strong> page frames?`,
    answer: "17",
    solution: `In MRU (Most Recently Used), the page referenced most recently is evicted on a fault. Tracing the PDF table with 3 frames yields <strong>17</strong> page faults.<br>Answer: 17.`
  },
  {
    id: 13287, displayId: "Q87", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `What is the minimum number of page faults for a <strong>Second Chance (clock)</strong> page-replacement strategy for the reference string <code>1,2,3,4,5,3,4,1,6,7,8,7,8,9,7,8,9,5,4,5,4,2</code> with <strong>three</strong> page frames?`,
    answer: "13",
    solution: `Second Chance (clock) checks each page's reference bit in FIFO order, clearing it if 1 and evicting the first page with bit 0. Tracing the PDF table gives <strong>13</strong> page faults.<br>Answer: 13.`
  },
  {
    id: 13288, displayId: "Q88", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `Consider the following virtual page reference string:<br><code>1,2,3,4,5,3,4,1,6,7,8,7,8,9,7,8,9,5,4,5,4</code>.<br>Given a window size of 4 and assuming the primary memory is initially unloaded, how many page faults will the given reference stream incur using the working set model?`,
    answer: "12",
    solution: `With working set window $\\Delta = 4$, a page fault occurs whenever the referenced page is not among the previous 4 references (starting from empty memory):<br>Faults occur at positions: 1, 2, 3, 4, 5, 1, 6, 7, 8, 9, 5, 4 → total <strong>12</strong> page faults.<br>Answer: 12.`
  },
  {
    id: 13289, displayId: "Q89", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 2,
    question: `Consider the following page reference string: <code>1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6</code>. At what minimum number of frame allocation &gt; 1 do the FIFO, LRU and Optimal page replacement algorithms give the same number of page faults?`,
    answer: "7",
    solution: `When the number of frames is at least the number of distinct pages referenced, no replacement is ever needed, so FIFO, LRU, and Optimal all incur the exact same number of page faults.<br>Distinct pages = {1, 2, 3, 4, 5, 6, 7} → <strong>7</strong>.<br>Answer: 7.`
  },
  {
    id: 13290, displayId: "Q90", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q90–Q91):</em> Assume that you have a page-reference string for a process with four frames (initially all empty). The page-reference string has length 15; 10 distinct page numbers occur in it.<br><br>What is a <strong>lower bound</strong> on the number of page faults for any page-replacement algorithm?`,
    answer: "10",
    solution: `Every distinct page must be loaded into memory at least once (cold/compulsory misses).<br>Lower bound = number of distinct pages = <strong>10</strong>.<br>Answer: 10.`
  },
  {
    id: 13291, displayId: "Q91", subject: "Operating Systems", topic: "Memory Management", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q90–Q91):</em> 4 frames (initially empty), reference string length 15, 10 distinct pages.<br><br>What is an <strong>upper bound</strong> on the number of page faults for any page-replacement algorithm?`,
    answer: "15",
    solution: `In the worst case, every reference in the string could cause a page fault.<br>Upper bound = length of the reference string = <strong>15</strong>.<br>Answer: 15.`
  },
  {
    id: 13292, displayId: "Q92", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q92–Q93):</em> Reference string: <code>0 1 2 3 4 1 3 1 2 3 1 2 3 1 2 1 3 4 1 3 4 1 2 1 0</code>.<br><br>For the clock page replacement algorithm, let the number of page hits be $x$ and the number of page faults be $y$. What is the value of $x + y$ if frame size is 3?`,
    options: [
      { key: "a", text: "19" },
      { key: "b", text: "15" },
      { key: "c", text: "20" },
      { key: "d", text: "25" }
    ],
    answer: "d",
    solution: `Every memory reference is either a page hit or a page fault, so $x + y$ equals the length of the reference string, which is <strong>25</strong>.<br>Answer: (d).`
  },
  {
    id: 13293, displayId: "Q93", subject: "Operating Systems", topic: "Memory Management", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q92–Q93):</em> Reference string: <code>0 1 2 3 4 1 3 1 2 3 1 2 3 1 2 1 3 4 1 3 4 1 2 1 0</code>.<br><br>What is the working set (WS) at the end of the execution if $\\Delta$ (window size) = 4?`,
    options: [
      { key: "a", text: "{0,1,2}" },
      { key: "b", text: "{1,2,3,4}" },
      { key: "c", text: "{0,1,2,3}" },
      { key: "d", text: "{4,1,2}" }
    ],
    answer: "a",
    solution: `The last 4 references in the string are <code>1, 2, 1, 0</code>.<br>The set of distinct pages in this window is <code>{0, 1, 2}</code>.<br>Answer: (a).`
  }
];
