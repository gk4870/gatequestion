window.COA_IO = [
  {
    id: 8401, displayId: "Q1", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `A magnetic disc has 1024 cylinders, each with 512 tracks of 256 sectors, and 128 bytes/sector. Maximum capacity (in GB)? ________`,
    answer: "16",
    solution: `$1024 \\times 512 \\times 256 \\times 128 = 2^{10} \\cdot 2^9 \\cdot 2^8 \\cdot 2^7 = 2^{34}\\text{ B} = 16\\text{ GB}$.`
  },
  {
    id: 8402, displayId: "Q2", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `Seek takes 3 ms between adjacent tracks. For a disk with 100 cylinders, time to move from innermost to outermost cylinder?`,
    options: [
      { key: "a", text: "30 microseconds" },
      { key: "b", text: "300 msecs" },
      { key: "c", text: "297 msecs" },
      { key: "d", text: "3 microseconds" }
    ],
    answer: "c",
    solution: `$(100 - 1) \\times 3\\text{ ms} = 297\\text{ ms}$.`
  },
  {
    id: 8403, displayId: "Q3", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Disk: seek time = 3 ms, 10,000 RPM, 600 sectors/track, 8 KB/sector. Average time (ms) to read a random single sector? ________`,
    answer: "6.01",
    solution: `1 rotation $= 6\\text{ ms}$, avg latency $= 3\\text{ ms}$, transfer $= 6/600 = 0.01\\text{ ms}$. Total $= 3 + 3 + 0.01 = 6.01\\text{ ms}$.`
  },
  {
    id: 8404, displayId: "Q4", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Disk: 500 tracks, 100 sectors/track, 500 bytes/sector, avg seek = 250 ms, 6000 RPM. Average time (ms) to transfer a sector? ________`,
    answer: "255.1",
    solution: `1 rotation $= 10\\text{ ms}$, avg latency $= 5\\text{ ms}$, transfer $= 10/100 = 0.1\\text{ ms}$. Total $= 250 + 5 + 0.1 = 255.1\\text{ ms}$.`
  },
  {
    id: 8405, displayId: "Q5", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Disk: 3000 tracks, 600 sectors/track, 1 ms/track seek, 7200 RPM. Average time (ms) to read a random sector (round to 2 decimals)? ________`,
    answer: "1004.18",
    accept: ["1004.18", "1000.18"],
    solution: `Avg seek $= 3000/3 = 1000\\text{ ms}$, 1 rot $= 8.333\\text{ ms}$, avg latency $= 4.167\\text{ ms}$, transfer $= 8.333/600 = 0.0139\\text{ ms}$. Total $= 1004.18\\text{ ms}$.`
  },
  {
    id: 8406, displayId: "Q6", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Disk: avg seek = 4 ms, 15,000 RPM, 512 B/sector, 500 sectors/track. Read a 2500-sector file stored <b>sequentially</b> on 5 adjacent tracks. Minimum time (ms)? ________`,
    answer: "26",
    solution: `1 rot $= 4\\text{ ms}$, avg latency $= 2\\text{ ms}$, transfer (5 tracks) $= 5 \\times 4 = 20\\text{ ms}$. Total $= 4 + 2 + 20 = 26\\text{ ms}$.`
  },
  {
    id: 8407, displayId: "Q7", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Same disk as Q6 (4 ms seek, 2 ms avg latency, 500 sectors/track). Minimum time (in <b>sec</b>) to read 2500 sectors stored <b>randomly</b>? ________`,
    answer: "15.02",
    solution: `$2500 \\times (4 + 2)\\text{ ms} + 20\\text{ ms} = 15020\\text{ ms} = 15.02\\text{ s}$.`
  },
  {
    id: 8408, displayId: "Q8", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Hard disk: 63 sectors/track, 10 platters (2 surfaces each), 1000 cylinders. Sector 1 is $\\langle 0,0,1 \\rangle$. Sector number corresponding to $\\langle 400, 16, 29 \\rangle$? ________`,
    answer: "505037",
    solution: `$400 \\times (20 \\times 63) + 16 \\times 63 + 29 = 504000 + 1008 + 29 = 505037$.`
  },
  {
    id: 8409, displayId: "Q9", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Disk: 16 surfaces, 16384 cylinders, 64 sectors/track, 512 B/sector. A contiguous file of 42797 KB starts at $\\langle 1200, 9, 40 \\rangle$. Cylinder number of the last sector? ________`,
    answer: "1284",
    solution: `Start sector $= 1200(1024) + 9(64) + 40 = 1229416$. File sectors $= 42797 \\times 2 = 85594$. Last $= 1315010$. Cylinder $= \\lfloor 1315010 / 1024 \\rfloor = 1284$.`
  },
  {
    id: 8410, displayId: "Q10", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `When the processor constantly checks the status of an I/O device, this is called:`,
    options: [
      { key: "a", text: "Memory mapped I/O" },
      { key: "b", text: "Asynchronous communication" },
      { key: "c", text: "Interrupt-Driven I/O" },
      { key: "d", text: "Polling" }
    ],
    answer: "d",
    solution: `Repeatedly checking device status flags is <b>polling</b> (programmed I/O).`
  },
  {
    id: 8411, displayId: "Q11", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `What advantage does Interrupt-Driven I/O have over polling?`,
    options: [
      { key: "a", text: "Interrupt-Driven I/O is synchronous while polling is asynchronous" },
      { key: "b", text: "Interrupt-Driven I/O requires no additional hardware" },
      { key: "c", text: "Interrupt-Driven I/O allows the computer to process other tasks while waiting for I/O" },
      { key: "d", text: "Interrupt-Driven I/O can be memory-mapped while polling cannot" }
    ],
    answer: "c",
    solution: `The CPU performs useful work until the device interrupts it.`
  },
  {
    id: 8412, displayId: "Q12", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MSQ", marks: 2,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "In polling, I/O devices set flags that must be periodically checked by the CPU" },
      { key: "b", text: "When using interrupts, the CPU interrupts I/O devices when an I/O event happens" },
      { key: "c", text: "The overhead of polling depends on the polling frequency" },
      { key: "d", text: "Polling is often a viable option for slow and asynchronous devices" }
    ],
    answer: ["a", "c"],
    solution: `(a) True, (b) False (I/O interrupts CPU), (c) True, (d) False.`
  },
  {
    id: 8413, displayId: "Q13", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `When the processor treats I/O devices as memory locations using the same instructions, this is called:`,
    options: [
      { key: "a", text: "Memory mapped I/O" },
      { key: "b", text: "Asynchronous communication" },
      { key: "c", text: "Synchronous communication" },
      { key: "d", text: "Interrupt-Driven I/O" }
    ],
    answer: "a",
    solution: `Definition of <b>Memory-mapped I/O</b>.`
  },
  {
    id: 8414, displayId: "Q14", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MSQ", marks: 2,
    question: `Which of the following is/are advantages of <b>cycle stealing</b> in DMA?`,
    options: [
      { key: "a", text: "It increases the maximum I/O transfer rate." },
      { key: "b", text: "It reduces interference by the DMA controller in CPU memory access." },
      { key: "c", text: "It is beneficial for I/O devices with shorter bursts of data transfer." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "b", "c"],
    solution: `Booklet key selects <b>(a, b, c)</b>.`
  },
  {
    id: 8415, displayId: "Q15", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `The main reason for implementing DMA in a computer system is:`,
    options: [
      { key: "a", text: "To free the CPU from cache coherency problems." },
      { key: "b", text: "To simplify writing interrupt service routines." },
      { key: "c", text: "To remove the need for a buffer on the device interface." },
      { key: "d", text: "To speed up data transfer between an interface and main memory." }
    ],
    answer: "d",
    solution: `DMA transfers data directly between I/O and memory without tying up the CPU for every word.`
  },
  {
    id: 8416, displayId: "Q16", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `In a non-vectored interrupt, the address of the interrupt service routine is:`,
    options: [
      { key: "a", text: "Obtained from interrupt address table." },
      { key: "b", text: "Supplied by the interrupting I/O device." },
      { key: "c", text: "Obtained through vector address generator." },
      { key: "d", text: "Assigned to a fixed memory location." }
    ],
    answer: "d",
    solution: `Non-vectored interrupts jump to a single hardcoded/fixed ISR address.`
  },
  {
    id: 8417, displayId: "Q17", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `Which I/O methods require the CPU to initialize the I/O device?<br>i. Programmed I/O · ii. Interrupt-driven I/O · iii. DMA`,
    options: [
      { key: "a", text: "ii and iii only" },
      { key: "b", text: "iii only" },
      { key: "c", text: "i and ii only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `The CPU initializes the device/controller in all three modes.`
  },
  {
    id: 8418, displayId: "Q18", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `Which I/O methods require the CPU to be able to use interrupts?<br>i. Programmed I/O · ii. Interrupt-driven I/O · iii. DMA`,
    options: [
      { key: "a", text: "ii and iii only" },
      { key: "b", text: "iii only" },
      { key: "c", text: "i and ii only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "a",
    solution: `Interrupt-driven I/O and DMA (completion interrupt) use interrupts.`
  },
  {
    id: 8419, displayId: "Q19", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `Which I/O methods require the CPU to act as a bridge moving data between I/O and main memory?<br>i. Programmed I/O · ii. Interrupt-driven I/O · iii. DMA`,
    options: [
      { key: "a", text: "ii and iii only" },
      { key: "b", text: "iii only" },
      { key: "c", text: "i and ii only" },
      { key: "d", text: "All of the above" }
    ],
    answer: "c",
    solution: `Programmed I/O and Interrupt-driven I/O transfer data via CPU registers; DMA bypasses the CPU.`
  },
  {
    id: 8420, displayId: "Q20", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `A vectored interrupt is one which:`,
    options: [
      { key: "a", text: "Does not require all device interfaces to be polled" },
      { key: "b", text: "Does not require CPU to check interrupt line after fetch-execute" },
      { key: "c", text: "Reduces control lines needed on the bus" },
      { key: "d", text: "Removes the need to enable interrupts on the interface" }
    ],
    answer: "a",
    solution: `The interrupting device supplies its own ISR vector address directly.`
  },
  {
    id: 8421, displayId: "Q21", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `A data bus has 8 data lines. How many memory accesses are needed to transfer a 32-bit instruction?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "d",
    solution: `$32 / 8 = 4$ accesses.`
  },
  {
    id: 8422, displayId: "Q22", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `A printer prints 20 pages/min (4000 chars/page, 1 byte/char). Interrupt handling takes 50 µs per character. Percentage of CPU time consumed? ________%`,
    answer: "6.67",
    solution: `Interrupts/min $= 80000$. Time $= 80000 \\times 50\\mu\\text{s} = 4\\text{ s/min}$. $\\frac{4}{60} \\times 100 = 6.67\\%$.`
  },
  {
    id: 8423, displayId: "Q23", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Polling takes 400 cycles on a 500 MHz clock, 30 times/second. Fraction of CPU time consumed (in %)? ________`,
    answer: "0.0024",
    accept: ["0.002", "0.0024"],
    solution: `$\\frac{30 \\times 400}{500 \\times 10^6} \\times 100 = 0.0024\\%$.`
  },
  {
    id: 8424, displayId: "Q24", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `Read 5000 bytes via programmed I/O on a 16-bit (2-byte) bus; each transfer takes 10 µs. Total CPU time (in ms)? ________`,
    answer: "25",
    solution: `$\\frac{5000}{2} \\times 10\\mu\\text{s} = 25000\\mu\\text{s} = 25\\text{ ms}$.`
  },
  {
    id: 8425, displayId: "Q25", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `Interrupt-driven device transfers 10,000 bytes/sec; interrupt overhead is 50 µs/byte. Percentage of CPU time consumed? ________%`,
    answer: "50",
    solution: `$10000 \\times 50\\mu\\text{s} = 0.5\\text{ s/s} = 50\\%$.`
  },
  {
    id: 8426, displayId: "Q26", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `DMA data count register = 16 bits. Transfer a 32 MB file (byte-addressable). Minimum number of times DMA must acquire the bus? ________`,
    answer: "512",
    solution: `Max/transfer $\\approx 64\\text{ KB}$. $\\frac{32\\text{ MB}}{64\\text{ KB}} = 512$.`
  },
  {
    id: 8427, displayId: "Q27", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Disk transfers at 1 MB/s using DMA (1 KB block). 500 MHz CPU takes 500 cycles to initiate and 1000 cycles to complete. Percentage of CPU time consumed (3 decimals)? ________`,
    answer: "0.293",
    accept: ["0.292", "0.293"],
    solution: `Overhead $= 1500 / (500 \\times 10^6) = 3\\mu\\text{s}$. Block time $= 1024\\mu\\text{s}$. $\\frac{3}{1024} \\times 100 = 0.293\\%$.`
  },
  {
    id: 8428, displayId: "Q28", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `DMA steals 1 cycle per 4-byte word. Input rate = 9600 B/s. CPU runs at 1,000,000 instr/s. CPU slowdown (in %)? ________`,
    answer: "0.24",
    solution: `DMA cycles/s $= 9600/4 = 2400$. Slowdown $= \\frac{2400}{10^6} \\times 100 = 0.24\\%$.`
  },
  {
    id: 8429, displayId: "Q29", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `1 MB/s hard drive, 100 MHz CPU, DMA setup = 500 cycles, interrupt = 300 cycles, block size = 2000 bytes (2 KB). Percentage of CPU time consumed? ________%`,
    answer: "0.4",
    solution: `500 transfers/s $\\times 800$ cycles $= 4 \\times 10^5$ cycles/s. $\\frac{4 \\times 10^5}{10^8} \\times 100 = 0.4\\%$.`
  },
  {
    id: 8430, displayId: "Q30", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Bus cycle = 500 ns, handoff = 250 ns each way, device = 75 KB/s (1 byte/transfer). In <b>burst mode</b>, approximate total time (in <b>ms</b>) to transfer 256 bytes? ________`,
    answer: "3.4",
    solution: `$500\\text{ ns} + \\frac{256}{75\\times10^3}\\text{ s} \\approx 3.4\\text{ ms}$.`
  },
  {
    id: 8431, displayId: "Q31", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `Same parameters as Q30, in <b>cycle stealing mode</b>. Total time (in <b>ns</b>) the device ties up the bus for 256 bytes? ________`,
    answer: "256000",
    solution: `Per byte: $(250 + 250) + 500 = 1000\\text{ ns}$. For 256 bytes: $256 \\times 1000 = 256,000\\text{ ns}$.`
  },
  {
    id: 8432, displayId: "Q32", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `Microinstructions:<pre class="code-block"><code>t1: MAR ← (PC)
t2: MBR ← (memory), PC ← (PC) + 1
t3: IR ← (MBR)
t4: MAR ← (PC)
t5: MBR ← (memory), PC ← (PC) + 1
t6: R1 ← R1 + (MBR)</code></pre>What operation is performed?`,
    options: [
      { key: "a", text: "Add the number NUM to register R1." },
      { key: "b", text: "Add contents of memory location NUM to register R1." },
      { key: "c", text: "Add contents of memory location whose address is at NUM to R1." },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Booklet key selects <b>(b)</b>.`
  },
  {
    id: 8433, displayId: "Q33", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `<code>t1: MAR←(PC); t2: MBR←(mem), PC←PC+1; t3: IR←(MBR)</code> performs which cycle?`,
    options: [
      { key: "a", text: "Fetch cycle" },
      { key: "b", text: "Execute cycle" },
      { key: "c", text: "Indirect cycle" },
      { key: "d", text: "Interrupt cycle" }
    ],
    answer: "a",
    solution: `Loads the next instruction from PC into IR → <b>Fetch cycle</b>.`
  },
  {
    id: 8434, displayId: "Q34", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `<code>t1: MAR←(IR addr); t2: MBR←(mem); t3: R1←R1+(MBR)</code> performs which cycle?`,
    options: [
      { key: "a", text: "Fetch cycle" },
      { key: "b", text: "Execute cycle" },
      { key: "c", text: "Indirect cycle" },
      { key: "d", text: "Interrupt cycle" }
    ],
    answer: "b",
    solution: `Reads the operand and performs ALU addition → <b>Execute cycle</b>.`
  },
  {
    id: 8435, displayId: "Q35", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `<code>t1: MBR←(PC); t2: MAR←save-addr, PC←routine-addr; t3: mem←(MBR)</code> performs which cycle?`,
    options: [
      { key: "a", text: "Fetch cycle" },
      { key: "b", text: "Execute cycle" },
      { key: "c", text: "Indirect cycle" },
      { key: "d", text: "Interrupt cycle" }
    ],
    answer: "d",
    solution: `Saves PC and branches to the interrupt routine → <b>Interrupt cycle</b>.`
  },
  {
    id: 8436, displayId: "Q36", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `<code>t1: MAR←(IR addr); t2: MBR←(mem); t3: IR addr←(MBR addr)</code> performs which cycle?`,
    options: [
      { key: "a", text: "Fetch cycle" },
      { key: "b", text: "Execute cycle" },
      { key: "c", text: "Indirect cycle" },
      { key: "d", text: "Interrupt cycle" }
    ],
    answer: "c",
    solution: `Replaces indirect address in IR with the effective address → <b>Indirect cycle</b>.`
  },
  {
    id: 8437, displayId: "Q37", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `Which control signals transfer data from register <code>R4</code> to <code>R5</code>?`,
    options: [
      { key: "a", text: "R4out, R5in" },
      { key: "b", text: "R4out, MARin, MDRout" },
      { key: "c", text: "R5out, R4in" },
      { key: "d", text: "R5out, MARin, R4in" }
    ],
    answer: "a",
    solution: `Enable output of R4 (<code>R4out</code>) and input latch of R5 (<code>R5in</code>).`
  },
  {
    id: 8438, displayId: "Q38", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `When <code>PCout, MARin, READ</code> are activated simultaneously:<br>1. PC is placed on internal bus · 2. PC moved to MAR and MDR · 3. Fetch initiated · 4. PC moved to MAR`,
    options: [
      { key: "a", text: "1 and 3 only" },
      { key: "b", text: "2, 3 and 4 only" },
      { key: "c", text: "2 and 4 only" },
      { key: "d", text: "1, 3 and 4 only" }
    ],
    answer: "d",
    solution: `Statements 1, 3, and 4 are true.`
  },
  {
    id: 8441, displayId: "Q41", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 2,
    question: `For <code>R0 ← R1 + R2</code> on a single-bus datapath:<br>1. <code>R2r, TEMP1r, ALUADD, TEMP2w</code><br>2. <code>R1r, TEMP1w</code><br>3. <code>PCr, MARw, MEMr</code><br>4. <code>TEMP2r, R0w</code><br>5. <code>MDRr, IRw</code><br>Correct execution order?`,
    options: [
      { key: "a", text: "2,1,4,5,3" },
      { key: "b", text: "1,2,4,3,5" },
      { key: "c", text: "3,5,2,1,4" },
      { key: "d", text: "3,5,1,2,4" }
    ],
    answer: "c",
    solution: `Fetch (3 → 5), move R1 to TEMP1 (2), add R2 + TEMP1 into TEMP2 (1), store TEMP2 into R0 (4).`
  },
  {
    id: 8442, displayId: "Q42", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `Control memory has 1024 words of 32 bits each. Micro-operation field = 16 bits. How many bits in the <b>branch address</b> field? ________`,
    answer: "10",
    solution: `$\\log_2(1024) = 10$ bits.`
  },
  {
    id: 8443, displayId: "Q43", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `In Q42 (32-bit microinstruction, 16-bit micro-op, 10-bit branch address), how many bits are in the <b>select</b> field? ________`,
    answer: "6",
    solution: `$32 - 16 - 10 = 6$ bits.`
  },
  {
    id: 8444, displayId: "Q44", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `If there are 16 status bits, how many bits of the select field select a status bit? ________`,
    answer: "4",
    solution: `$\\log_2(16) = 4$ bits.`
  },
  {
    id: 8445, displayId: "Q45", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `From Q43–Q44 (6-bit select field, 4 status bits), how many bits are left to select an input for the multiplexers? ________`,
    answer: "2",
    solution: `$6 - 4 = 2$ bits.`
  },
  {
    id: 8446, displayId: "Q46", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `If control memory has 4096 words of 24 bits each, how many bits are in the Control Address Register (CAR)? ________`,
    answer: "12",
    solution: `$\\log_2(4096) = 12$ bits.`
  },
  {
    id: 8447, displayId: "Q47", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `Which statements are true for <b>horizontal</b> microinstruction encoding?<br>(a) k control signals → k bits per control word.<br>(b) Parallel activation of several micro-operations can be performed.<br>(c) Parallel activation cannot be performed.`,
    options: [
      { key: "a", text: "Only (a)" },
      { key: "b", text: "Only (b)" },
      { key: "c", text: "Only (c)" },
      { key: "d", text: "Both (a) and (b)" }
    ],
    answer: "d",
    solution: `Horizontal encoding dedicates 1 bit per control signal, allowing full parallelism.`
  },
  {
    id: 8448, displayId: "Q48", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `20 control signals total; 7 are mutually exclusive, remaining 13 are not. Minimum bits required in control word? ________`,
    answer: "16",
    solution: `$\\lceil \\log_2 7 \\rceil + 13 = 3 + 13 = 16$ bits.`
  },
  {
    id: 8449, displayId: "Q49", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `126 control signals. Bits required for horizontal and vertical micro-instruction encoding respectively?`,
    options: [
      { key: "a", text: "126, 7" },
      { key: "b", text: "128, 7" },
      { key: "c", text: "7, 126" },
      { key: "d", text: "126, 8" }
    ],
    answer: "a",
    solution: `Horizontal: $126$. Vertical: $\\lceil \\log_2 126 \\rceil = 7$.`
  },
  {
    id: 8450, displayId: "Q50", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 2,
    question: `4 mutually exclusive groups of control signals: Group 1 = 23, Group 2 = 20, Group 3 = 32, Group 4 = 8. How many bits are saved by vertical over horizontal microprogramming? ________`,
    answer: "65",
    solution: `Horizontal $= 23+20+32+8 = 83$. Vertical $= 5+5+5+3 = 18$. Saved $= 83 - 18 = 65$ bits.`
  },
  {
    id: 8451, displayId: "Q51", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `How many address and data lines are there for a $16\\text{M} \\times 32$ memory system?`,
    options: [
      { key: "a", text: "24 and 5" },
      { key: "b", text: "20 and 32" },
      { key: "c", text: "24 and 32" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `$16\\text{M} = 2^{24}$ → 24 address lines, 32-bit word → 32 data lines.`
  },
  {
    id: 8452, displayId: "Q52", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "MCQ", marks: 1,
    question: `A $1\\text{G} \\times 1$ DRAM is organized as 1M rows and 1K columns. Address bits for row and column?`,
    options: [
      { key: "a", text: "20 and 10" },
      { key: "b", text: "30 and 1" },
      { key: "c", text: "220 and 210" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `$1\\text{M} = 2^{20}$ (20 row bits), $1\\text{K} = 2^{10}$ (10 column bits).`
  },
  {
    id: 8453, displayId: "Q53", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `To build a $1\\text{G} \\times 16$ memory system, how many $256\\text{M} \\times 8$ memory modules are required? ________`,
    answer: "8",
    solution: `$\\frac{1\\text{G}}{256\\text{M}} \\times \\frac{16}{8} = 4 \\times 2 = 8$.`
  },
  {
    id: 8454, displayId: "Q54", subject: "Computer Organization & Architecture", topic: "Input-Output & Control Unit", type: "NAT", marks: 1,
    question: `How many 2-to-4 decoders with enable are needed to build a $16\\text{K} \\times 16$ RAM system from $1024 \\times 8$ chips? ________`,
    answer: "5",
    solution: `Need 16 rows of chips → one 4-to-16 decoder = $4 + 1 = 5$ 2-to-4 decoders.`
  }
];
