window.OS_FS = [
  {
    id: 13320, displayId: "Q1", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MSQ", marks: 1,
    question: `Which one of the following statements is/are <strong>false</strong>?`,
    options: [
      { key: "a", text: "The memory usage of bitmapped free memory management depends on the amount of memory in the disk." },
      { key: "b", text: "Linked list free memory management requires extra hardware." },
      { key: "c", text: "Linked list free memory management incurs more overhead when memory is freed." },
      { key: "d", text: "In hard-link implementation, OS maintains a link count initialized to 1." }
    ],
    answer: ["b"],
    solution: `&bull; (a) True: Bit-vector size scales with the total number of blocks on the disk.<br>&bull; (b) False: Linked list free-space management does not require extra hardware.<br>&bull; (c) True: Updating linked list pointers incurs overhead on deallocation.<br>&bull; (d) True: Hard links maintain a reference count initialized to 1.<br>Answer: (b).`
  },
  {
    id: 13321, displayId: "Q2", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are <strong>correct</strong>?`,
    options: [
      { key: "a", text: "A contiguous allocation is the best allocation policy." },
      { key: "b", text: "An indexed allocation policy affords faster information retrieval than the chained allocation policy." },
      { key: "c", text: "Absolute path names begin by identifying path from the root." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["b", "c"],
    solution: `&bull; (a) False: Contiguous allocation suffers from external fragmentation and requires compaction.<br>&bull; (b) True: Indexed allocation supports direct (random) access, faster than chained/linked allocation.<br>&bull; (c) True: Absolute path names always start from the root directory.<br>Answer: (b), (c).`
  },
  {
    id: 13322, displayId: "Q3", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Which two schemes are commonly used to manage disk free-space?`,
    options: [
      { key: "a", text: "Hash and linked list" },
      { key: "b", text: "Hash and bit-vector" },
      { key: "c", text: "FIFO and bit-vector" },
      { key: "d", text: "Bit vector and linked list" }
    ],
    answer: "d",
    solution: `<strong>Bit vector (bitmap)</strong> and <strong>linked list</strong> are the two standard schemes used to manage disk free space.<br>Answer: (d).`
  },
  {
    id: 13323, displayId: "Q4", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `The FAT approach is an optimization of which other approach?`,
    options: [
      { key: "a", text: "Linked" },
      { key: "b", text: "Indexed" },
      { key: "c", text: "Contiguous" },
      { key: "d", text: "Extent-based" }
    ],
    answer: "a",
    solution: `FAT (File Allocation Table) optimizes <strong>linked</strong> allocation by moving all next-block pointers out of the data blocks into a separate table that can be cached in main memory.<br>Answer: (a).`
  },
  {
    id: 13324, displayId: "Q5", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Extent-based allocation allows a file to consist of multiple contiguous regions instead of just a single contiguous region. Therefore, when the file grows, if there is no free space at the end of the last region, a new extent can be added. Extent-based allocations allow files to grow more easily than which other allocation policy?`,
    options: [
      { key: "a", text: "Linked" },
      { key: "b", text: "Contiguous" },
      { key: "c", text: "FAT" },
      { key: "d", text: "Multi-level Indexed" }
    ],
    answer: "b",
    solution: `In <strong>contiguous</strong> allocation, growing a file when adjacent space is unavailable requires copying/shifting the entire file. Extent-based allocation avoids this by adding a new extent.<br>Answer: (b).`
  },
  {
    id: 13325, displayId: "Q6", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Which approach has the worst support for reading/writing files with a random-access pattern?`,
    options: [
      { key: "a", text: "Linked" },
      { key: "b", text: "Indexed" },
      { key: "c", text: "Contiguous" },
      { key: "d", text: "FAT" }
    ],
    answer: "a",
    solution: `The <strong>linked</strong> approach requires sequentially traversing all preceding disk blocks to locate a random block in the file.<br>Answer: (a).`
  },
  {
    id: 13326, displayId: "Q7", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Which allocation schemes suffer from internal fragmentation?`,
    options: [
      { key: "a", text: "Linked" },
      { key: "b", text: "Indexed" },
      { key: "c", text: "FAT" },
      { key: "d", text: "All the mentioned" }
    ],
    answer: "d",
    solution: `Linked, Indexed, and FAT all allocate fixed-size blocks/clusters, so the last block of a file can be partially unused, causing internal fragmentation.<br>Answer: (d).`
  },
  {
    id: 13327, displayId: "Q8", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Which allocation scheme may limit the maximum size of a file to less than that of the entire disk even when this is the only file on the disk?`,
    options: [
      { key: "a", text: "Linked" },
      { key: "b", text: "Contiguous" },
      { key: "c", text: "FAT" },
      { key: "d", text: "Multi-level Indexed" }
    ],
    answer: "d",
    solution: `<strong>Multi-level indexing</strong> limits the maximum file size to the blocks addressable via the fixed inode structure (direct, single-, double-, and triple-indirect pointers), independent of disk size.<br>Answer: (d).`
  },
  {
    id: 13328, displayId: "Q9", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 2,
    question: `Match the file allocation algorithm with the metadata it requires to track where all of the file data is located:<br>1. Linked &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; a. Single pointer to file-data and its size<br>2. Indexed &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; b. Array containing multiple pointers and their sizes<br>3. Contiguous &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; c. Pointer to first block of file<br>4. Extent-based &nbsp;&nbsp;&nbsp; d. Array containing pointers to every block of file`,
    options: [
      { key: "a", text: "1 – c, 2 – d, 3 – a, 4 – b" },
      { key: "b", text: "1 – a, 2 – d, 3 – c, 4 – b" },
      { key: "c", text: "1 – c, 2 – a, 3 – d, 4 – b" },
      { key: "d", text: "1 – a, 2 – d, 3 – b, 4 – c" }
    ],
    answer: "a",
    solution: `Linked → pointer to first block (c); Indexed → array of pointers to every block (d); Contiguous → single pointer and size (a); Extent-based → array of extent pointers and sizes (b).<br>Answer: (a).`
  },
  {
    id: 13329, displayId: "Q10", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 2,
    question: `Match each file allocation policy with the most similar memory allocation policy (memory policies may be used more than once):<br>1. Linked &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; a. Base and Bounds<br>2. Multi-level Indexed &nbsp; b. Paging<br>3. Contiguous &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; c. Segmentation<br>4. Extent-based &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; d. None of the above<br>5. FAT`,
    options: [
      { key: "a", text: "1 – d, 2 – b, 3 – a, 4 – c, 5 – d" },
      { key: "b", text: "1 – d, 2 – b, 3 – c, 4 – c, 5 – b" },
      { key: "c", text: "1 – d, 2 – b, 3 – c, 4 – a, 5 – b" },
      { key: "d", text: "1 – b, 2 – b, 3 – c, 4 – c, 5 – b" }
    ],
    answer: "a",
    solution: `Multi-level indexed ≈ Paging (b); Contiguous ≈ Base and Bounds (a); Extent-based ≈ Segmentation (c); Linked and FAT → None of the above (d).<br>Answer: (a).`
  },
  {
    id: 13330, displayId: "Q11", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `In __________ allocation method for disk block allocation in a file system, insertion and deletion of blocks in a file is easy.`,
    options: [
      { key: "a", text: "Index" },
      { key: "b", text: "Linked" },
      { key: "c", text: "Contiguous" },
      { key: "d", text: "Bit Map" }
    ],
    answer: "b",
    solution: `In <strong>linked</strong> allocation, inserting or deleting a block only requires updating pointers (no shifting of subsequent blocks).<br><em>PDF note:</em> The PDF mistakenly labels the third option as <code>(d) Contiguous</code> instead of <code>(c)</code>.<br>Answer: (b).`
  },
  {
    id: 13331, displayId: "Q12", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Consider an index-based file system with a 2-level indexing. Assume that each index takes 4 bytes. What is the maximum file size (in bytes) under this arrangement, if a disk block is 1024 bytes?`,
    options: [
      { key: "a", text: "2^18" },
      { key: "b", text: "2^26" },
      { key: "c", text: "2^16" },
      { key: "d", text: "2^28" }
    ],
    answer: "b",
    solution: `Number of pointers per block = $\\frac{1024}{4} = 256 = 2^8$.<br>With 2-level indexing: $(256 \\times 256) \\times 1024 = 2^{16} \\times 2^{10} = 2^{26}$ bytes.<br>Answer: (b).`
  },
  {
    id: 13332, displayId: "Q13", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q13–Q14):</em> Consider a file system on a disk that has both logical and physical block sizes of 512 bytes. Assume the information about each file is already in memory. Suppose we are currently at logical block 10 and want to access logical block 4.<br><br>How many physical blocks must be read from the disk if the <strong>contiguous</strong> allocation strategy is used?`,
    answer: "1",
    solution: `Contiguous allocation supports direct/random access: logical block 4 can be computed directly as <code>start + 4</code>, requiring only <strong>1</strong> disk read.<br>Answer: 1.`
  },
  {
    id: 13333, displayId: "Q14", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q13–Q14):</em> Logical/physical block size = 512 bytes, currently at block 10, want block 4.<br><br>How many physical blocks must be read from the disk if the <strong>indexed</strong> allocation strategy is used?`,
    answer: "2",
    solution: `One disk read for the index block and one disk read for the data block (block 4) = <strong>2</strong> physical block reads.<br>Answer: 2.`
  },
  {
    id: 13334, displayId: "Q15", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Given a file of 100 blocks, what is the minimum number of disk I/O operations to insert a block in the middle of the file if <strong>contiguous</strong> allocation is used (assume the block to be inserted is already in memory)?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "52" },
      { key: "c", text: "101" },
      { key: "d", text: "151" }
    ],
    answer: "c",
    solution: `To make room at the middle, 50 blocks must be shifted (50 reads + 50 writes = 100 I/Os), plus 1 write for the new block = <strong>101</strong> I/O operations.<br>Answer: (c).`
  },
  {
    id: 13335, displayId: "Q16", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Given a file of 100 blocks, what is the minimum number of disk I/O operations needed to insert a block in the middle of the file if <strong>linked list</strong> allocation is used (assume the block to be inserted is already in memory)?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "52" },
      { key: "c", text: "101" },
      { key: "d", text: "151" }
    ],
    answer: "b",
    solution: `Traverse 50 blocks (50 reads), update the pointer of the 50th block (1 write), and write the new block (1 write) = $50 + 1 + 1 = 52$ I/O operations.<br>Answer: (b).`
  },
  {
    id: 13336, displayId: "Q17", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q17–Q20):</em> Consider an indexed file allocation using inodes. An inode contains 14 direct indexes, 1 indirect index, 2 double indexes, and 3 triple indexes. The system contains 10,485 files, disk size is 1 PB ($2^{50}$ B), and disk sector/block size is 1 KB ($2^{10}$ B).<br><br>What is the size of an inode in this allocation scheme (in bytes)?`,
    answer: "100",
    solution: `Number of disk blocks = $2^{50}/2^{10} = 2^{40}$ → 40 bits (5 bytes) per block pointer.<br>Total pointers = $14 + 1 + 2 + 3 = 20$.<br>Inode size = $20 \\times 5 = 100$ bytes.<br>Answer: 100.`
  },
  {
    id: 13337, displayId: "Q18", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q17–Q20):</em> 10,485 files, inode size = 100 bytes.<br><br>How much space of disk is required to store the inodes of all the files (Approx., in bytes)?`,
    answer: "1048500",
    solution: `Total inode space = $100 \\times 10485 = 1048500$ bytes.<br>Answer: 1048500.`
  },
  {
    id: 13338, displayId: "Q19", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q17–Q20):</em> 1 KB block, 5-byte block pointer, 2 double-indirect pointers.<br><br>How large of a file can be addressed by the double-indirect blocks alone (Approx., in MB)?`,
    answer: "82",
    solution: `Pointers per block = $\\lfloor 1024 / 5 \\rfloor = 204$.<br>Size via 2 double-indirect blocks = $2 \\times 204^2 \\times 1024 = 85229568$ bytes $\\approx 81.28\\text{ MB}$ (PDF rounds to <strong>82 MB</strong>).<br>Answer: 82.`
  },
  {
    id: 13339, displayId: "Q20", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 2,
    question: `<em>Shared Data (Q17–Q20):</em> 14 direct, 1 indirect, 2 double, 3 triple; 1 KB block; 204 pointers/block.<br><br>What is the maximum file size in this allocation scheme (Approx., in GB)?`,
    answer: "25",
    solution: `$$(14 + 204 + 2 \\times 204^2 + 3 \\times 204^3) \\times 2^{10}\\text{ bytes} \\approx 25\\text{ GB}$$<br>Answer: 25.`
  },
  {
    id: 13340, displayId: "Q21", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 2,
    question: `A UNIX file system has 2-KB blocks and 8-byte disk addresses. The inode of file 'X' requires 10 direct entries and an indirect block which is half full. How large is the file in blocks?`,
    options: [
      { key: "a", text: "138" },
      { key: "b", text: "264" },
      { key: "c", text: "520" },
      { key: "d", text: "1032" }
    ],
    answer: "a",
    solution: `Pointers per block = $\\frac{2 \\times 1024}{8} = 256$.<br>File size in blocks = $10 + \\frac{256}{2} = 10 + 128 = 138$ blocks.<br><em>PDF note:</em> The PDF writes <code>/4</code> instead of <code>/8</code> in its denominator as a typo, though it obtains the correct value $256$.<br>Answer: (a).`
  },
  {
    id: 13341, displayId: "Q22", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 2,
    question: `A Unix-style inode has 12 direct pointers and one single-, one double-, and one triple-indirect pointer. Disk block size is 8 KB and disk block address is 64 bits. Assume that the inode table is in main memory. How many disk I/O operations are required to read byte <code>16,000,000</code> of a file?`,
    answer: "3",
    solution: `Block size = 8 KB, pointer size = 8 bytes → pointers per block = $8192/8 = 1024$.<br>Direct + single-indirect cover $12 + 1024 = 1036$ blocks.<br>Byte 16,000,000 lies in block $\\lceil 16000000/8192 \\rceil = 1954$, which falls inside the double-indirect range.<br>With the inode in memory, reading it needs 1st-level index + 2nd-level index + data block = <strong>3</strong> disk I/Os.<br>Answer: 3.`
  },
  {
    id: 13342, displayId: "Q23", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 2,
    question: `Consider a UNIX file system with 12 direct pointers, 1 indirect pointer, 1 double-indirect pointer, and 1 triple-indirect pointer in the inode. Assume disk blocks are 1 KB and each block pointer requires 4 bytes. What is the largest possible file (in GB) that can be supported with this design? (Rounded off to two decimal places)`,
    answer: "16.06",
    solution: `Pointers per block = $1024/4 = 256$.<br>Max file size = $(12 + 256 + 256^2 + 256^3) \\times 1\\text{ KB} \\approx 16.06\\text{ GB}$.<br>Answer: 16.06.`
  },
  {
    id: 13343, displayId: "Q24", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `Consider a file system with 4096-byte blocks and 32-bit disk and file block pointers. Each file has 13 direct pointers, 4 singly-indirect pointers, a doubly-indirect pointer, and a triply-indirect pointer. What is the maximum disk size (in TB) that can be supported?`,
    answer: "16",
    solution: `With 32-bit block pointers and 4096-byte ($2^{12}$ B) blocks:<br>$$\\text{Max disk size} = 2^{32} \\times 2^{12} = 2^{44}\\text{ bytes} = 16\\text{ TB}$$<br>Answer: 16.`
  },
  {
    id: 13344, displayId: "Q25", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q25–Q26):</em> An engineer has designed a FAT-like system using 24 bits for each entry, for a 32-GB disk.<br><br>What is the minimum size of a file allocation unit (block) in this system (in KB)?`,
    answer: "2",
    solution: `With 24-bit entries, the disk can have at most $2^{24}$ blocks.<br>Disk size = $32\\text{ GB} = 2^{35}$ bytes.<br>Minimum block size = $\\frac{2^{35}}{2^{24}} = 2^{11}\\text{ bytes} = 2\\text{ KB}$.<br>Answer: 2.`
  },
  {
    id: 13345, displayId: "Q26", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q25–Q26):</em> 24-bit FAT entry, 32-GB disk.<br><br>What is the smallest amount of memory (in bytes) that could possibly be used for the FAT?`,
    answer: "50331648",
    solution: `Each 24-bit entry takes 3 bytes. For $2^{24}$ entries:<br>$$\\text{FAT size} = 2^{24} \\times 3 = 50331648\\text{ bytes}$$<br>Answer: 50331648.`
  },
  {
    id: 13346, displayId: "Q27", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 2,
    question: `A FAT-based file system is being used and the total overhead of each entry in the FAT is 4 bytes in size. Given a $1 \\times 10^9$ bytes disk and data block size of $10^3$ bytes, the maximum size of a file that can be stored on this disk in units of $10^6$ bytes is:`,
    answer: "996",
    solution: `Number of FAT entries = $\\frac{10^9}{10^3} = 10^6$.<br>Space consumed by FAT = $10^6 \\times 4 = 4 \\times 10^6$ bytes.<br>Remaining space = $1000 \\times 10^6 - 4 \\times 10^6 = 996 \\times 10^6$ bytes.<br><em>PDF note:</em> The PDF solution writes <code>100*10^6</code> instead of <code>1000*10^6</code> as a typo, though it arrives at the correct answer 996.<br>Answer: 996.`
  },
  {
    id: 13347, displayId: "Q28", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q28–Q31):</em> Consider a FAT file system with block size 1 KB (1024 bytes).<br>Directory: <code>AA: first block=5, size=1350 B</code> | <code>BB: first block=7, size=2200 B</code>.<br>FAT table: <code>0: Free, 1: Free, 2: -1, 3: 4, 4: -1, 5: 2, 6: Free, 7: 3, 8: Free</code>.<br><br>What is the last block of file <code>AA</code>?`,
    answer: "2",
    solution: `Following the FAT chain from block 5: <code>5 → 2 → -1</code>. Thus the last block of <code>AA</code> is <strong>2</strong>.<br>Answer: 2.`
  },
  {
    id: 13348, displayId: "Q29", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q28–Q31):</em> File <code>AA</code> size = 1350 B, block size = 1024 B.<br><br>How many bytes of the last block of <code>AA</code> are used?`,
    answer: "326",
    solution: `First block holds 1024 bytes; the second (last) block holds $1350 - 1024 = 326$ bytes.<br>Answer: 326.`
  },
  {
    id: 13349, displayId: "Q30", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q28–Q31):</em> File <code>BB</code> starts at block 7; FAT: <code>7→3, 3→4, 4→-1</code>.<br><br>What is the last block of file <code>BB</code>?`,
    answer: "4",
    solution: `Following the FAT chain from block 7: <code>7 → 3 → 4 → -1</code>. Thus the last block of <code>BB</code> is <strong>4</strong>.<br>Answer: 4.`
  },
  {
    id: 13350, displayId: "Q31", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q28–Q31):</em> File <code>BB</code> size = 2200 B, block size = 1024 B.<br><br>How many bytes of the last block of <code>BB</code> are used?`,
    answer: "152",
    solution: `First 2 blocks hold $2 \\times 1024 = 2048$ bytes. Bytes used in the 3rd (last) block = $2200 - 2048 = 152$.<br>Answer: 152.`
  },
  {
    id: 13351, displayId: "Q32", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q32–Q37):</em> A disk drive has 5000 cylinders (0 to 4999). The drive is currently serving cylinder 143; the previous request was at cylinder 125. Pending FIFO queue: <code>86, 1470, 913, 1774, 948, 1509, 1022, 1750, 130</code>.<br><br>Total distance (in cylinders) using <strong>FCFS</strong>:`,
    answer: "7081",
    solution: `Order: 143 → 86 → 1470 → 913 → 1774 → 948 → 1509 → 1022 → 1750 → 130.<br>Distance = $57 + 1384 + 557 + 861 + 826 + 561 + 728 + 48 + 1620 = 7081$.<br>Answer: 7081.`
  },
  {
    id: 13352, displayId: "Q33", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q32–Q37):</em> Cylinders 0–4999, current = 143, prev = 125, queue: <code>86, 1470, 913, 1774, 948, 1509, 1022, 1750, 130</code>.<br><br>Total distance (in cylinders) using <strong>SSTF</strong>:`,
    answer: "1745",
    solution: `Nearest requests from 143: 130 → 86, then sweep up through 913 → 948 → 1022 → 1470 → 1509 → 1750 → 1774.<br>Distance = $(143 - 86) + (1774 - 86) = 57 + 1688 = 1745$.<br>Answer: 1745.`
  },
  {
    id: 13353, displayId: "Q34", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q32–Q37):</em> Cylinders 0–4999, current = 143, prev = 125 (moving towards higher cylinder numbers).<br><br>Total distance (in cylinders) using <strong>SCAN</strong>:`,
    answer: "9769",
    solution: `Moving upwards to cylinder 4999, then reversing down to 86:<br>Distance = $(4999 - 143) + (4999 - 86) = 4856 + 4913 = 9769$.<br>Answer: 9769.`
  },
  {
    id: 13354, displayId: "Q35", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q32–Q37):</em> Cylinders 0–4999, current = 143, prev = 125 (moving upwards).<br><br>Total distance (in cylinders) using <strong>LOOK</strong>:`,
    answer: "3319",
    solution: `Moving upwards to the highest request (1774), then reversing down to the lowest request (86):<br>Distance = $(1774 - 143) + (1774 - 86) = 1631 + 1688 = 3319$.<br>Answer: 3319.`
  },
  {
    id: 13355, displayId: "Q36", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q32–Q37):</em> Cylinders 0–4999, current = 143, prev = 125 (moving upwards).<br><br>Total distance (in cylinders) using <strong>C-SCAN</strong>:`,
    answer: "9985",
    solution: `Moving upwards from 143 to 4999, jumping back to 0, then serving 86 and 130:<br>Distance = $(4999 - 143) + (4999 - 0) + (130 - 0) = 4856 + 4999 + 130 = 9985$.<br>Answer: 9985.`
  },
  {
    id: 13356, displayId: "Q37", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 1,
    question: `<em>Shared Data (Q32–Q37):</em> Cylinders 0–4999, current = 143, prev = 125 (moving upwards).<br><br>Total distance (in cylinders) using <strong>C-LOOK</strong>:`,
    answer: "3363",
    solution: `Moving upwards from 143 to 1774, jumping to 86, then moving to 130:<br>Distance = $(1774 - 143) + (1774 - 86) + (130 - 86) = 1631 + 1688 + 44 = 3363$.<br>Answer: 3363.`
  },
  {
    id: 13357, displayId: "Q38", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q38–Q39):</em> Pending disk requests in <code>[track:sector]</code> form: <code>[10:5], [22:9], [20:21], [21:9], [2:10], [40:45], [6:7], [38:9]</code>. The disk head is currently over cylinder 20.<br><br>What is the sequence of reads under <strong>Shortest Seek Time First (SSTF)</strong>?`,
    options: [
      { key: "a", text: "[20:21], [21:9], [22:9], [10:5], [6:7], [2:10], [38:9], [40:45]" },
      { key: "b", text: "[20:21], [21:9], [22:9], [38:9], [40:45], [10:5], [6:7], [2:10]" },
      { key: "c", text: "[6:7], [2:10], [38:9], [40:45], [20:21], [21:9], [22:9], [10:5]" },
      { key: "d", text: "[40:45], [10:5], [6:7], [2:10], [20:21], [21:9], [22:9], [38:9]" }
    ],
    answer: "a",
    solution: `Starting at track 20, choosing the nearest unserved track at each step:<br>20 → 21 → 22 → 10 (dist 12 &lt; 16 to 38) → 6 → 2 → 38 → 40.<br><em>PDF note:</em> The PDF omits the explicit answer letter header for Q38, though its solution matches option (a).<br>Answer: (a).`
  },
  {
    id: 13358, displayId: "Q39", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `<em>Shared Data (Q38–Q39):</em> Pending requests: <code>[10:5], [22:9], [20:21], [21:9], [2:10], [40:45], [6:7], [38:9]</code>. Head at cylinder 20.<br><br>What is the sequence of reads under <strong>SCAN (initially moving upwards)</strong>?`,
    options: [
      { key: "a", text: "[20:21], [21:9], [22:9], [10:5], [6:7], [2:10], [38:9], [40:45]" },
      { key: "b", text: "[20:21], [21:9], [22:9], [38:9], [40:45], [10:5], [6:7], [2:10]" },
      { key: "c", text: "[6:7], [2:10], [38:9], [40:45], [20:21], [21:9], [22:9], [10:5]" },
      { key: "d", text: "[40:45], [10:5], [6:7], [2:10], [20:21], [21:9], [22:9], [38:9]" }
    ],
    answer: "b",
    solution: `Moving upwards first: 20 → 21 → 22 → 38 → 40, then reversing downwards: 10 → 6 → 2.<br><em>PDF note:</em> The PDF omits the explicit answer letter header for Q39, though its solution matches option (b).<br>Answer: (b).`
  },
  {
    id: 13359, displayId: "Q40", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `A disk has 300 cylinders. The head is currently over cylinder 20 heading outwards (towards higher numbered cylinders). At $t = 0$ we have a queue of requests: <code>25, 36, 28, 124, 56, 18, 178, 236</code>. Assuming moving $X$ cylinders requires $X$ units of time, how long will it take to visit all cylinders using <strong>SSTF</strong>?`,
    options: [
      { key: "a", text: "108" },
      { key: "b", text: "220" },
      { key: "c", text: "160" },
      { key: "d", text: "None of the option" }
    ],
    answer: "b",
    solution: `Order: 20 → 18 → 25 → 28 → 36 → 56 → 124 → 178 → 236.<br>Distance = $2 + 7 + 3 + 8 + 20 + 68 + 54 + 58 = 220$.<br>Answer: (b).`
  },
  {
    id: 13360, displayId: "Q41", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `An OS uses the <strong>LOOK</strong> algorithm to schedule the disk arm. I/O requests are currently pending for tracks <code>1, 3, 8, 11, 15, and 16</code>. The disk arm is currently at track 9 and moving upwards. In what order will these requests be handled?`,
    options: [
      { key: "a", text: "11, 15, 16, 8, 3, 1" },
      { key: "b", text: "1,3,8,11,15,16" },
      { key: "c", text: "8,3,1,11,15,16" },
      { key: "d", text: "11, 15, 16, 1,3,8" }
    ],
    answer: "a",
    solution: `Moving upwards from 9: 11 → 15 → 16, then reversing downwards: 8 → 3 → 1.<br>Answer: (a).`
  },
  {
    id: 13361, displayId: "Q42", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Let there be requests for data blocks in tracks <code>100, 175, 51, 133, 8, 140, 73, and 77</code>, with the head at track 63 moving towards higher tracks (track range 0–200). What is the number of tracks traversed with the <strong>LOOK</strong> disk scheduling algorithm?`,
    options: [
      { key: "a", text: "646" },
      { key: "b", text: "279" },
      { key: "c", text: "280" },
      { key: "d", text: "329" }
    ],
    answer: "b",
    solution: `Upwards: 63 → 73 → 77 → 100 → 133 → 140 → 175 (distance $175 - 63 = 112$).<br>Downwards: 175 → 51 → 8 (distance $175 - 8 = 167$).<br>Total = $112 + 167 = 279$.<br>Answer: (b).`
  },
  {
    id: 13362, displayId: "Q43", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "MCQ", marks: 1,
    question: `Which of the following disk scheduling strategies is likely to give the best throughput?`,
    options: [
      { key: "a", text: "Farthest cylinder next" },
      { key: "b", text: "Nearest cylinder next" },
      { key: "c", text: "First come first served" },
      { key: "d", text: "Elevator algorithm" }
    ],
    answer: "b",
    solution: `<strong>Nearest cylinder next</strong> (SSTF) minimizes seek distance at each step, yielding the highest throughput.<br>Answer: (b).`
  },
  {
    id: 13363, displayId: "Q44", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 2,
    question: `Consider a disk with 100 tracks (1 to 100) and request sequence: <code>45, 20, 90, 10, 50, 60, 80, 25, 70</code>. Initial R/W head position is track 50. Let $x$ be the distance traversed using <strong>SSTF</strong> and $y$ be the distance traversed using <strong>SCAN</strong> (moving towards 100 initially). What is $x - y$?`,
    answer: "-10",
    solution: `&bull; SSTF: 50 → 45 → 60 → 70 → 80 → 90 → 25 → 20 → 10: $x = 5 + 45 + 80 = 130$.<br>&bull; SCAN: 50 → 100 → 10: $y = 50 + 90 = 140$.<br>&bull; $x - y = 130 - 140 = -10$.<br>Answer: -10.`
  },
  {
    id: 13364, displayId: "Q45", subject: "Operating Systems", topic: "File System & Disk Scheduling", type: "NAT", marks: 2,
    question: `Consider a storage disk with 4 platters (0–3), 200 cylinders (0–199), and 256 sectors per track (0–255). Six disk requests of the form <code>[sector, cylinder, platter]</code> arrive simultaneously: <code>[120, 72, 2], [180, 134, 1], [60, 20, 0], [212, 86, 3], [56, 116, 2], [118, 16, 1]</code>. The R/W head is currently at sector 100 of cylinder 80, moving towards higher cylinder numbers. What is the total distance traversed using <strong>SSTF</strong>?`,
    answer: "200",
    solution: `Order of cylinders served under SSTF (nearest unserved cylinder at each step):<br>80 → 86 (+6) → 72 (+14) → 116 (+44) → 134 (+18) → 20 (+114) → 16 (+4).<br>Total distance = $6 + 14 + 44 + 18 + 114 + 4 = 200$.<br><em>PDF note:</em> The PDF explains this accurately with a minor typo ("severed" for "served").<br>Answer: 200.`
  }
];
