window.OS_PROC1 = [
  {
    id: 13001, displayId: "Q1", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following is/are the functions of an operating system?`,
    options: [
      { key: "a", text: "Sharing hardware among users and allowing users to share data among themselves." },
      { key: "b", text: "Recovering from errors." },
      { key: "c", text: "Preventing users from interfering with one another." },
      { key: "d", text: "Scheduling resources among users." }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four statements are core functions of an operating system:<br>&bull; (a) Sharing hardware resources and data among users is a primary function of an OS.<br>&bull; (b) Error detection and recovery (e.g., Windows troubleshooter, handling hardware/software faults).<br>&bull; (c) Protection and isolation prevent users from interfering with one another.<br>&bull; (d) Resource scheduling allocates CPU, memory, and I/O devices among users.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 13002, displayId: "Q2", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following instructions is/are privileged (the instructions that can run only in Kernel Mode are called Privileged Instructions)?`,
    options: [
      { key: "a", text: "Set value of timer." },
      { key: "b", text: "Read the clock." },
      { key: "c", text: "Clear the memory or remove a process from the memory." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "c"],
    solution: `Instructions that modify hardware state or affect other processes must be privileged:<br>&bull; (a) <strong>Set value of timer</strong> modifies the hardware timer, so it is privileged.<br>&bull; (b) <strong>Read the clock</strong> only reads the time without modifying anything, so it is non-privileged.<br>&bull; (c) <strong>Clear physical memory / remove a process</strong> could wipe out OS code/data or other processes, so it is privileged.<br>Answer: (a), (c).`
  },
  {
    id: 13003, displayId: "Q3", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following instructions is/are privileged (the instructions that can run only in Kernel Mode are called Privileged Instructions)?`,
    options: [
      { key: "a", text: "Generate any trap instruction." },
      { key: "b", text: "Turn off all interrupts." },
      { key: "c", text: "Modify entries in device-status table." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["b", "c"],
    solution: `&bull; (a) Generating a trap is non-privileged: user programs issue traps (e.g., system calls like <code>printf</code> invoking <code>write</code>) to request OS services.<br>&bull; (b) Turning off all interrupts is privileged; otherwise a user process could monopolize the CPU forever.<br>&bull; (c) Modifying entries in the device-status table is privileged because it controls hardware I/O state.<br>Answer: (b), (c).`
  },
  {
    id: 13004, displayId: "Q4", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following instructions is/are privileged (the instructions that can run only in Kernel Mode are called Privileged Instructions)?`,
    options: [
      { key: "a", text: "Set the system clock." },
      { key: "b", text: "Read the system clock." },
      { key: "c", text: "Clear locations in virtual memory." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a"],
    solution: `&bull; (a) Setting (modifying) the system clock is a privileged instruction.<br>&bull; (b) Reading the system clock is unprivileged.<br>&bull; (c) Clearing locations in a process's own virtual memory is unprivileged because it does not harm the OS or other processes (unlike clearing physical memory directly).<br>Answer: (a).`
  },
  {
    id: 13005, displayId: "Q5", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following instructions is/are privileged instructions (the instructions that can run only in Kernel Mode are called Privileged Instructions)?`,
    options: [
      { key: "a", text: "Instructions related to accessing I/O devices." },
      { key: "b", text: "Switch from user to kernel mode." },
      { key: "c", text: "Switch from kernel to user mode." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "b", "c"],
    solution: `&bull; (a) For security and isolation, accessing I/O devices directly is privileged.<br>&bull; (b) Switching from user to kernel mode must be controlled/privileged (otherwise any user could enter kernel mode and run arbitrary privileged instructions).<br>&bull; (c) Switching from kernel to user mode is performed explicitly by the OS using a privileged instruction (e.g., return from exception, RFE).<br>Answer: (a), (b), (c).`
  },
  {
    id: 13006, displayId: "Q6", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following instructions is/are privileged (the instructions that can run only in Kernel Mode are called Privileged Instructions)?`,
    options: [
      { key: "a", text: "Send a character to a printer." },
      { key: "b", text: "Reading the status of processor." },
      { key: "c", text: "Write a value into the interrupt vector." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "c"],
    solution: `&bull; (a) Sending output to a printer accesses I/O hardware, so it is privileged.<br>&bull; (b) Reading the processor status is non-privileged.<br>&bull; (c) Writing into the interrupt vector modifies how interrupts are handled by the OS, so it is privileged.<br>Answer: (a), (c).`
  },
  {
    id: 13007, displayId: "Q7", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Why separate user mode and kernel mode?`,
    options: [
      { key: "a", text: "So the OS cannot modify application's data" },
      { key: "b", text: "To prevent user applications from executing protected instructions" },
      { key: "c", text: "It is a performance optimization" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Dual-mode operation (user mode and kernel mode) provides hardware protection by preventing user applications from directly executing privileged/protected instructions.<br>Answer: (b).`
  },
  {
    id: 13008, displayId: "Q8", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are true when the kernel switches execution from the current process to another process?`,
    options: [
      { key: "a", text: "The kernel must save the register values (including IP (Instruction Pointer), SP (stack pointer) etc.) of the current process to memory." },
      { key: "b", text: "The kernel must save the content of the current process's memory on disk." },
      { key: "c", text: "The kernel must close all the files opened by the current process." },
      { key: "d", text: "The kernel must make the page table of the next process active." }
    ],
    answer: ["a", "d"],
    solution: `When performing a context switch:<br>&bull; (a) True &mdash; the CPU register state (IP/PC, SP, general-purpose registers) must be saved in the PCB in memory so it can be restored later.<br>&bull; (b) False &mdash; process memory does not need to be written to disk on every context switch.<br>&bull; (c) False &mdash; open files remain open across context switches.<br>&bull; (d) True &mdash; each process has its own page table, so the kernel switches the active page table register (e.g., CR3) to the next process's page table.<br>Answer: (a), (d).`
  },
  {
    id: 13009, displayId: "Q9", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are true about processes?`,
    options: [
      { key: "a", text: "Any process can access any other process's memory by default." },
      { key: "b", text: "Timer interrupts are generally required for a kernel to correctly isolate processes." },
      { key: "c", text: "The kernel must run one process to completion before it starts another process." },
      { key: "d", text: "A user-level process can crash the kernel if not programmed carefully." }
    ],
    answer: ["b"],
    solution: `In modern multitasking operating systems, a hardware timer interrupt is required so the OS can regain control of the CPU and properly time-share/isolate processes. Statements (a), (c), and (d) are false.<br>Answer: (b).`
  },
  {
    id: 13010, displayId: "Q10", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Which of the following does NOT happen when an interrupt occurs?`,
    options: [
      { key: "a", text: "The processor switches to privileged mode." },
      { key: "b", text: "The processor's registers are saved so that they can be restored later." },
      { key: "c", text: "The processor jumps to an address that is found in the interrupt vector." },
      { key: "d", text: "The processor resets the automatic timer to a standard value." }
    ],
    answer: "d",
    solution: `On an interrupt, the hardware switches to kernel/privileged mode, saves the context/registers, and jumps to the handler via the interrupt vector. Resetting the timer to a standard value is not something the processor does automatically for every interrupt.<br>Answer: (d).`
  },
  {
    id: 13011, displayId: "Q11", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `An I/O-bound process _________.`,
    options: [
      { key: "a", text: "Spends equal time seeking I/O operations and doing computational work" },
      { key: "b", text: "Spends more of its time doing computational work than seeking I/O operations" },
      { key: "c", text: "Spends more of its time seeking I/O operations than doing computational work" },
      { key: "d", text: "Spends less of its time seeking I/O operations than doing computational work" }
    ],
    answer: "c",
    solution: `By definition, an I/O-bound process spends more time doing/waiting on I/O operations than doing CPU computation.<br>Answer: (c).`
  },
  {
    id: 13012, displayId: "Q12", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `How did a time-sharing operating system differ from a batch operating system?`,
    options: [
      { key: "a", text: "The response time was slower on a time-sharing system." },
      { key: "b", text: "Security was simpler in time-sharing systems." },
      { key: "c", text: "Time-sharing systems allowed multiple processes to be running simultaneously." },
      { key: "d", text: "Compared to a batch system many of the scheduling decisions could no longer be made by the operating system." }
    ],
    answer: "c",
    solution: `In time-sharing systems, processes are rapidly context-switched to give the illusion of simultaneous (concurrent) execution and better response time. In a simple batch OS, jobs typically run one after another to completion.<br>Answer: (c).`
  },
  {
    id: 13013, displayId: "Q13", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `In the following process state transition diagram for a uni-processor system, which of the arrows is/are invalid transition(s)?<pre class="code-block"><code>States: Running, Ready, Blocked
1: Running --&gt; Ready
2: Ready   --&gt; Running
3: Blocked --&gt; Ready
4: Ready   --&gt; Blocked
5: Running --&gt; Blocked
6: Blocked --&gt; Running</code></pre>`,
    options: [
      { key: "a", text: "6 only" },
      { key: "b", text: "4 and 6 only" },
      { key: "c", text: "2, 4 and 5 only" },
      { key: "d", text: "2, 4 and 6 only" }
    ],
    answer: "b",
    solution: `&bull; Transition 4 (<code>Ready &rarr; Blocked</code>) is invalid because a ready process is not running and cannot issue an I/O request.<br>&bull; Transition 6 (<code>Blocked &rarr; Running</code>) is invalid because a blocked process must first move to the <code>Ready</code> state when its I/O completes before being dispatched to <code>Running</code>.<br>Answer: (b) 4 and 6 only.`
  },
  {
    id: 13014, displayId: "Q14", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `Consider the following statements about process states and state transitions for a uni-processor system using preemptive scheduling:<br>1. A process state changes from NEW to READY when it is admitted to the system by the long-term scheduler.<br>2. Process state changes from RUNNING to WAITING when its time slice expires.<br>3. Process state changes from WAITING to RUNNING when its I/O requirements complete.<br>4. Only processes in the READY state can change into RUNNING state.<br>5. If a process is preempted, its state changes to READY.<br>6. There can be several processes in the READY state, but only one in the RUNNING state.<br>How many of the above statement(s) is/are TRUE?`,
    answer: "4",
    solution: `&bull; 1: <strong>True</strong> (long-term scheduler admits NEW &rarr; READY).<br>&bull; 2: <strong>False</strong> (time slice expiry moves RUNNING &rarr; READY, not WAITING).<br>&bull; 3: <strong>False</strong> (I/O completion moves WAITING &rarr; READY, not directly to RUNNING).<br>&bull; 4: <strong>True</strong>.<br>&bull; 5: <strong>True</strong>.<br>&bull; 6: <strong>True</strong> (uni-processor).<br>Total TRUE statements = $4$.`
  },
  {
    id: 13015, displayId: "Q15", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Assume a system with three processes (X, Y, Z) and a single CPU. Priorities: $X &gt; Y &gt; Z$. Priority-based preemptive scheduler. Cumulative timeline:<br>State codes: <code>1 = RUNNING</code>, <code>2 = READY</code>, <code>3 = BLOCKED</code>, <code>4 = NEW</code>, <code>5 = Not enough information / None of the above</code>.<br><br>Process X is loaded into memory and begins; it is the only user-level process in the system. Process X is in which state? (Enter the state code 1&ndash;5)`,
    answer: "1",
    solution: `Since X is the only user-level process in the system, it is immediately scheduled onto the CPU and is in the <strong>RUNNING</strong> state (code $1$).`
  },
  {
    id: 13016, displayId: "Q16", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Three processes $X &gt; Y &gt; Z$, single CPU, preemptive priority scheduler. Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process X creates a new child process Y. Process X is in which state? (Enter the state code 1&ndash;5)`,
    answer: "1",
    solution: `Since priority of $X &gt; Y$, the scheduler keeps X on the CPU. Thus X remains in the <strong>RUNNING</strong> state (code $1$).`
  },
  {
    id: 13017, displayId: "Q17", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q16 (Process X created child Y; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process Y is in which state? (Enter the state code 1&ndash;5)`,
    answer: "2",
    solution: `Because X has higher priority and keeps running, the newly created process Y waits in the ready queue: <strong>READY</strong> state (code $2$).`
  },
  {
    id: 13018, displayId: "Q18", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q17 ($X$ running, $Y$ ready; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>The running process issues an I/O request to the disk. Process X is in which state? (Enter the state code 1&ndash;5)`,
    answer: "3",
    solution: `The running process is X. When it issues a disk I/O request, it moves to the <strong>BLOCKED</strong> state (code $3$). <em>(Note: The PDF omits the numeric digit after "Ans :-", though its explanation correctly states the process gets blocked.)</em>`
  },
  {
    id: 13019, displayId: "Q19", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q18 (X blocked on I/O; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process Y is in which state? (Enter the state code 1&ndash;5)`,
    answer: "1",
    solution: `Since X is blocked, the CPU is assigned to the highest-priority ready process, which is Y. So Y is in the <strong>RUNNING</strong> state (code $1$).`
  },
  {
    id: 13020, displayId: "Q20", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q19 (X blocked, Y running; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>The running process creates a new child process Z. Process X is in which state? (Enter the state code 1&ndash;5)`,
    answer: "3",
    solution: `Until X's I/O request completes, X remains in the <strong>BLOCKED</strong> state (code $3$).`
  },
  {
    id: 13021, displayId: "Q21", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q20 (X blocked, Y created Z; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process Y is in which state? (Enter the state code 1&ndash;5)`,
    answer: "1",
    solution: `X is blocked and priority $Y &gt; Z$, so Y continues in the <strong>RUNNING</strong> state (code $1$).`
  },
  {
    id: 13022, displayId: "Q22", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q21 (X blocked, Y running, Z created; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process Z is in which state? (Enter the state code 1&ndash;5)`,
    answer: "2",
    solution: `Z has lower priority than Y (which is running), so Z waits in the <strong>READY</strong> state (code $2$).`
  },
  {
    id: 13023, displayId: "Q23", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q22 (X blocked, Y running, Z ready; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>The previously issued I/O request completes. Process X is in which state? (Enter the state code 1&ndash;5)`,
    answer: "1",
    solution: `X's I/O completes so X moves to READY, and because X has the highest priority ($X &gt; Y &gt; Z$), the preemptive scheduler immediately preempts Y and runs X. Thus X is <strong>RUNNING</strong> (code $1$).`
  },
  {
    id: 13024, displayId: "Q24", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q23 (X preempted Y; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process Y is in which state? (Enter the state code 1&ndash;5)`,
    answer: "2",
    solution: `Y was preempted by the higher-priority process X, so Y is in the <strong>READY</strong> state (code $2$).`
  },
  {
    id: 13025, displayId: "Q25", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q24 ($X$ running, $Y$ ready; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process Z is in which state? (Enter the state code 1&ndash;5)`,
    answer: "2",
    solution: `Z remains in the <strong>READY</strong> state (code $2$).`
  },
  {
    id: 13026, displayId: "Q26", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q25 ($X$ running, $Y$ and $Z$ ready; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>The running process completes. Process X is in which state? (Enter the state code 1&ndash;5)`,
    answer: "5",
    solution: `X was running and terminates (<code>TERMINATED</code>), which is not listed among codes 1&ndash;4. Therefore, code $5$ (<strong>None of the above</strong>) applies. <em>(Note: The PDF gives Ans: 5 with the slightly awkward phrasing "When running process completes then process X state is not known", though Q27 confirms X is terminated.)</em>`
  },
  {
    id: 13027, displayId: "Q27", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q26 ($X$ terminated; $Y, Z$ ready; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process Y is in which state? (Enter the state code 1&ndash;5)`,
    answer: "1",
    solution: `With X terminated, Y has the highest remaining priority ($Y &gt; Z$) and is allotted the CPU: <strong>RUNNING</strong> state (code $1$).`
  },
  {
    id: 13028, displayId: "Q28", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q15&ndash;Q28):</strong> Continuing from Q27 ($X$ terminated, $Y$ running; $X &gt; Y &gt; Z$). Codes: <code>1=RUNNING, 2=READY, 3=BLOCKED, 4=NEW, 5=Not enough info/None</code>.<br><br>Process Z is in which state? (Enter the state code 1&ndash;5)`,
    answer: "2",
    solution: `Z continues waiting in the <strong>READY</strong> state (code $2$).`
  },
  {
    id: 13029, displayId: "Q29", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Consider the following partial seven-state process transition diagram for a uni-processor system:<pre class="code-block"><code>1: Blocked           --&gt; Ready
2: Ready             --&gt; Ready Suspended
3: Blocked Suspended --&gt; Ready Suspended
4: Blocked Suspended --&gt; Blocked
5: Blocked           --&gt; Blocked Suspended
6: Ready Suspended   --&gt; Blocked Suspended
7: Ready Suspended   --&gt; Ready
8: Ready             --&gt; Blocked Suspended
9: Ready Suspended   --&gt; Blocked</code></pre>Which of the following transitions is/are invalid for a uni-processor system?`,
    options: [
      { key: "a", text: "8 and 9 only" },
      { key: "b", text: "6, 9 and 5 only" },
      { key: "c", text: "3, 8 and 9 only" },
      { key: "d", text: "None of the mentioned" }
    ],
    answer: "c",
    solution: `In the standard 7-state model (New, Ready, Running, Blocked, Exit, Ready Suspended, Blocked Suspended), transitions <strong>3</strong>, <strong>8</strong>, and <strong>9</strong> are marked invalid by the PDF diagram/key (a Ready/Ready-Suspended process cannot directly transition to Blocked or Blocked-Suspended).<br>Answer: (c) 3, 8 and 9 only.`
  },
  {
    id: 13030, displayId: "Q30", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `It is desirable to __________.`,
    options: [
      { key: "a", text: "Minimize CPU utilization and throughput and to maximize turnaround time, waiting time, and response time." },
      { key: "b", text: "Maximize CPU utilization and throughput and to minimize turnaround time, waiting time, and response time." },
      { key: "c", text: "Maximize CPU utilization and turnaround time and to minimize throughput, waiting time, and response time." },
      { key: "d", text: "Minimize waiting time and throughput and to maximize turnaround time, CPU utilization, and response time." }
    ],
    answer: "b",
    solution: `A good CPU scheduling algorithm aims to maximize CPU utilization and throughput while minimizing turnaround time, waiting time, and response time.<br>Answer: (b).`
  },
  {
    id: 13031, displayId: "Q31", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Suppose that the operating system is running a <em>non-preemptive</em> scheduler and that process P is currently running. A context switch can occur:<br>1. When P terminates.<br>2. When P blocks.<br>3. When another process unblocks.<br>4. When another process enters.<br>5. When the time quantum is exhausted.<br>6. When the priority of some other process exceeds the priority of P.`,
    options: [
      { key: "a", text: "1, 2 only" },
      { key: "b", text: "3, 4 and 6 only" },
      { key: "c", text: "1, 2, 4 and 6 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "a",
    solution: `In a non-preemptive scheduler, a running process holds the CPU until it voluntarily relinquishes it by either <strong>terminating</strong> (1) or <strong>blocking</strong> (2). Events 3, 4, 5, and 6 do not preempt P.<br>Answer: (a) 1, 2 only.`
  },
  {
    id: 13032, displayId: "Q32", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `<strong>Common Data (Q32&ndash;Q35):</strong> Consider the following CPU processes:<pre class="code-block"><code>Process | Arrival Time | CPU Burst | Priority
P1      | 0            | 45        | 5 (lower)
P2      | 10           | 30        | 2
P3      | 10           | 15        | 1 (higher)
P4      | 80           | 60        | 4
P5      | 85           | 45        | 3</code></pre>If the CPU scheduling policy is First Come First Serve (FCFS), the average turnaround time will be __________.`,
    answer: "74",
    solution: `Gantt chart: <code>P1(0&ndash;45) | P2(45&ndash;75) | P3(75&ndash;90) | P4(90&ndash;150) | P5(150&ndash;195)</code><br>Turnaround time $\\text{TAT} = \\text{CT} - \\text{AT}$:<br>&bull; P1: $45 - 0 = 45$<br>&bull; P2: $75 - 10 = 65$<br>&bull; P3: $90 - 10 = 80$<br>&bull; P4: $150 - 80 = 70$<br>&bull; P5: $195 - 85 = 110$<br>Average TAT $= \\frac{45 + 65 + 80 + 70 + 110}{5} = \\frac{370}{5} = 74$.`
  },
  {
    id: 13033, displayId: "Q33", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `<strong>Common Data (Q32&ndash;Q35):</strong> Consider the following CPU processes:<pre class="code-block"><code>Process | Arrival Time | CPU Burst | Priority
P1      | 0            | 45        | 5 (lower)
P2      | 10           | 30        | 2
P3      | 10           | 15        | 1 (higher)
P4      | 80           | 60        | 4
P5      | 85           | 45        | 3</code></pre>If the CPU scheduling policy is Round Robin with time quantum of 15, the average waiting time will be __________.`,
    answer: "41",
    solution: `Gantt chart (quantum $= 15$):<br><code>P1(0-15) | P2(15-30) | P3(30-45) | P1(45-60) | P2(60-75) | P1(75-90) | P4(90-105) | P5(105-120) | P4(120-135) | P5(135-150) | P4(150-165) | P5(165-180) | P4(180-195)</code><br>Waiting time $\\text{WT} = \\text{CT} - \\text{BT} - \\text{AT}$:<br>&bull; P1: $90 - 45 - 0 = 45$<br>&bull; P2: $75 - 30 - 10 = 35$<br>&bull; P3: $45 - 15 - 10 = 20$<br>&bull; P4: $195 - 60 - 80 = 55$<br>&bull; P5: $180 - 45 - 85 = 50$<br>Average WT $= \\frac{45 + 35 + 20 + 55 + 50}{5} = \\frac{205}{5} = 41$.`
  },
  {
    id: 13034, displayId: "Q34", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `<strong>Common Data (Q32&ndash;Q35):</strong> Consider the following CPU processes:<pre class="code-block"><code>Process | Arrival Time | CPU Burst | Priority
P1      | 0            | 45        | 5 (lower)
P2      | 10           | 30        | 2
P3      | 10           | 15        | 1 (higher)
P4      | 80           | 60        | 4
P5      | 85           | 45        | 3</code></pre>If the CPU scheduling policy is Shortest Remaining Time First (SRTF), the average waiting time will be __________.`,
    answer: "24",
    solution: `Gantt chart:<br><code>P1(0-10) | P3(10-25) | P2(25-55) | P1(55-90) | P5(90-135) | P4(135-195)</code><br>Waiting time $\\text{WT} = \\text{CT} - \\text{BT} - \\text{AT}$:<br>&bull; P1: $90 - 45 - 0 = 45$<br>&bull; P2: $55 - 30 - 10 = 15$<br>&bull; P3: $25 - 15 - 10 = 0$<br>&bull; P4: $195 - 60 - 80 = 55$<br>&bull; P5: $135 - 45 - 85 = 5$<br>Average WT $= \\frac{45 + 15 + 0 + 55 + 5}{5} = \\frac{120}{5} = 24$.`
  },
  {
    id: 13035, displayId: "Q35", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `<strong>Common Data (Q32&ndash;Q35):</strong> Consider the following CPU processes:<pre class="code-block"><code>Process | Arrival Time | CPU Burst | Priority
P1      | 0            | 45        | 5 (lower)
P2      | 10           | 30        | 2
P3      | 10           | 15        | 1 (higher)
P4      | 80           | 60        | 4
P5      | 85           | 45        | 3</code></pre>If the CPU scheduling policy is priority scheduling with preemption, the average response time will be __________.`,
    answer: "3",
    solution: `Gantt chart (lower number = higher priority):<br><code>P1(0-10) | P3(10-25) | P2(25-55) | P1(55-80) | P4(80-85) | P5(85-130) | P4(130-185) | P1(185-195)</code><br>Response time $= \\text{First CPU time} - \\text{AT}$:<br>&bull; P1: $0 - 0 = 0$<br>&bull; P2: $25 - 10 = 15$<br>&bull; P3: $10 - 10 = 0$<br>&bull; P4: $80 - 80 = 0$<br>&bull; P5: $85 - 85 = 0$<br>Average Response Time $= \\frac{0 + 15 + 0 + 0 + 0}{5} = \\frac{15}{5} = 3$.`
  },
  {
    id: 13036, displayId: "Q36", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q36&ndash;Q42):</strong> Five processes P1&ndash;P5 arrive in this order at the same time ($t = 0$) with the following CPU burst and priority values (smaller value = higher priority):<pre class="code-block"><code>Process | CPU Burst Time | Priority
P1      | 4              | 2
P2      | 6              | 4
P3      | 2              | 1
P4      | 5              | 3
P5      | 3              | 5</code></pre>Using FCFS, what is the CPU utilization in %?`,
    options: [
      { key: "a", text: "100" },
      { key: "b", text: "75" },
      { key: "c", text: "50" },
      { key: "d", text: "25" }
    ],
    answer: "a",
    solution: `Gantt chart: <code>P1(0-4) | P2(4-10) | P3(10-12) | P4(12-17) | P5(17-20)</code>.<br>$\\text{CPU utilization} = \\frac{\\text{Busy time}}{\\text{Total time}} = \\frac{20}{20} = 100\\%$.<br>Answer: (a).`
  },
  {
    id: 13037, displayId: "Q37", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q36&ndash;Q42):</strong> Same five processes arriving at $t = 0$ (Bursts: P1=4, P2=6, P3=2, P4=5, P5=3).<br>Using FCFS, what is the throughput?`,
    options: [
      { key: "a", text: "0.50" },
      { key: "b", text: "0.75" },
      { key: "c", text: "0.25" },
      { key: "d", text: "0.125" }
    ],
    answer: "c",
    solution: `$\\text{Throughput} = \\frac{\\text{Number of processes}}{\\text{Total time}} = \\frac{5}{20} = 0.25$.<br>Answer: (c).`
  },
  {
    id: 13038, displayId: "Q38", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q36&ndash;Q42):</strong> Same five processes arriving at $t = 0$ (Bursts: P1=4, P2=6, P3=2, P4=5, P5=3).<br>Using FCFS, what is the average turnaround time for the processes?`,
    options: [
      { key: "a", text: "12.4" },
      { key: "b", text: "11.8" },
      { key: "c", text: "12.6" },
      { key: "d", text: "12.2" }
    ],
    answer: "c",
    solution: `Gantt chart: <code>P1(0-4) | P2(4-10) | P3(10-12) | P4(12-17) | P5(17-20)</code>.<br>TATs: $4, 10, 12, 17, 20$.<br>Average TAT $= \\frac{4 + 10 + 12 + 17 + 20}{5} = \\frac{63}{5} = 12.6$.<br>Answer: (c).`
  },
  {
    id: 13039, displayId: "Q39", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q36&ndash;Q42):</strong> Same five processes arriving at $t = 0$ (Bursts: P1=4, P2=6, P3=2, P4=5, P5=3).<br>Using SJF, what is the average turnaround time for the processes?`,
    options: [
      { key: "a", text: "10.2" },
      { key: "b", text: "10" },
      { key: "c", text: "10.4" },
      { key: "d", text: "10.8" }
    ],
    answer: "b",
    solution: `Order by burst time: <code>P3(0-2) | P5(2-5) | P1(5-9) | P4(9-14) | P2(14-20)</code>.<br>TATs: P1=9, P2=20, P3=2, P4=14, P5=5.<br>Average TAT $= \\frac{9 + 20 + 2 + 14 + 5}{5} = \\frac{50}{5} = 10$.<br>Answer: (b).`
  },
  {
    id: 13040, displayId: "Q40", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q36&ndash;Q42):</strong> Same five processes arriving at $t = 0$ (Bursts: P1=4, P2=6, P3=2, P4=5, P5=3).<br>Using SRTF, what is the average turnaround time for the processes?`,
    options: [
      { key: "a", text: "10" },
      { key: "b", text: "9.8" },
      { key: "c", text: "9.6" },
      { key: "d", text: "9.4" }
    ],
    answer: "a",
    solution: `Since all processes arrive at $t = 0$, SRTF produces the exact same Gantt chart as non-preemptive SJF.<br>Average TAT $= 10$.<br>Answer: (a).`
  },
  {
    id: 13041, displayId: "Q41", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q36&ndash;Q42):</strong> Same five processes arriving at $t = 0$ (Bursts/Priorities: P1=4/2, P2=6/4, P3=2/1, P4=5/3, P5=3/5; smaller = higher priority).<br>Using non-preemptive priority scheduling, what is the average turnaround time for the processes?`,
    options: [
      { key: "a", text: "11" },
      { key: "b", text: "11.2" },
      { key: "c", text: "11.1" },
      { key: "d", text: "10.9" }
    ],
    answer: "b",
    solution: `Order by priority: <code>P3(0-2) | P1(2-6) | P4(6-11) | P2(11-17) | P5(17-20)</code>.<br>TATs: P1=6, P2=17, P3=2, P4=11, P5=20.<br>Average TAT $= \\frac{6 + 17 + 2 + 11 + 20}{5} = \\frac{56}{5} = 11.2$.<br>Answer: (b).`
  },
  {
    id: 13042, displayId: "Q42", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q36&ndash;Q42):</strong> Same five processes arriving at $t = 0$ (Bursts/Priorities: P1=4/2, P2=6/4, P3=2/1, P4=5/3, P5=3/5; smaller = higher priority).<br>Using preemptive priority scheduling, what is the average turnaround time for the processes?`,
    options: [
      { key: "a", text: "11" },
      { key: "b", text: "11.2" },
      { key: "c", text: "11.1" },
      { key: "d", text: "10.9" }
    ],
    answer: "b",
    solution: `Because all processes arrive simultaneously at $t = 0$, the Gantt chart is identical to non-preemptive priority scheduling.<br>Average TAT $= 11.2$.<br>Answer: (b).`
  },
  {
    id: 13043, displayId: "Q43", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q43&ndash;Q44):</strong> Consider the following jobs:<pre class="code-block"><code>Job | Arrival Time | Service Time
A   | 0            | 3
B   | 2            | 5
C   | 4            | 2
D   | 6            | 1
E   | 8            | 4</code></pre>In what order would these jobs run if the scheduling algorithm were First Come First Serve (FCFS)?`,
    options: [
      { key: "a", text: "E, D, C, B, A" },
      { key: "b", text: "D, C, A, E, B" },
      { key: "c", text: "A, B, C, D, E" },
      { key: "d", text: "A, E, B, D, C" }
    ],
    answer: "c",
    solution: `Jobs arrive in the order A (0), B (2), C (4), D (6), E (8), so FCFS runs them in order <code>A, B, C, D, E</code>.<br>Answer: (c).`
  },
  {
    id: 13044, displayId: "Q44", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `<strong>Common Data (Q43&ndash;Q44):</strong> Same jobs (A: 0/3, B: 2/5, C: 4/2, D: 6/1, E: 8/4).<br>In what order would these jobs run if the scheduling algorithm were Shortest Job Next (non-preemptive SJF)?`,
    options: [
      { key: "a", text: "A, B, C, E, D" },
      { key: "b", text: "A, C, B, D, E" },
      { key: "c", text: "A, B, C, D, E" },
      { key: "d", text: "A, B, D, C, E" }
    ],
    answer: "d",
    solution: `&bull; At $t=0$: only A has arrived &rarr; runs A ($0&ndash;3$).<br>&bull; At $t=3$: only B has arrived &rarr; runs B ($3&ndash;8$).<br>&bull; At $t=8$: C (2), D (1), and E (4) have all arrived. Shortest is D (1) &rarr; runs D ($8&ndash;9$), then C (2) ($9&ndash;11$), then E (4) ($11&ndash;15$).<br>Order: <code>A, B, D, C, E</code>.<br>Answer: (d).`
  },
  {
    id: 13045, displayId: "Q45", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 2,
    question: `Consider the following set of processes (times in ms):<pre class="code-block"><code>Process | Arrival Time | Burst Time
P1      | 0            | 5
P2      | 1            | 3
P3      | 2            | 3
P4      | 4            | 1</code></pre>What is the average turnaround time for these processes with the preemptive Shortest Remaining Time First (SRTF) algorithm?`,
    options: [
      { key: "a", text: "5.75" },
      { key: "b", text: "5.50" },
      { key: "c", text: "6.00" },
      { key: "d", text: "6.25" }
    ],
    answer: "b",
    solution: `Gantt chart: <code>P1(0-1) | P2(1-4) | P4(4-5) | P3(5-8) | P1(8-12)</code>.<br>TATs: P1 $= 12-0 = 12$, P2 $= 4-1 = 3$, P3 $= 8-2 = 6$, P4 $= 5-4 = 1$.<br>Average TAT $= \\frac{12 + 3 + 6 + 1}{4} = \\frac{22}{4} = 5.50$.<br>Answer: (b).`
  },
  {
    id: 13046, displayId: "Q46", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 2,
    question: `Consider the following table of arrival time and burst time for three processes P0, P1 and P2:<pre class="code-block"><code>Process | Arrival Time | Burst Time
P0      | 0 ms         | 9 ms
P1      | 1 ms         | 4 ms
P2      | 2 ms         | 9 ms</code></pre>The preemptive shortest job first scheduling algorithm is used. Scheduling is carried out only at arrival or completion of processes. What is the average waiting time for the three processes?`,
    options: [
      { key: "a", text: "5.0 ms" },
      { key: "b", text: "4.33 ms" },
      { key: "c", text: "6.33 ms" },
      { key: "d", text: "7.33 ms" }
    ],
    answer: "a",
    solution: `Gantt chart: <code>P0(0-1) | P1(1-5) | P0(5-13) | P2(13-22)</code>.<br>Waiting times: P0 $= 13-0-9 = 4$, P1 $= 5-1-4 = 0$, P2 $= 22-2-9 = 11$.<br>Average WT $= \\frac{4 + 0 + 11}{3} = \\frac{15}{3} = 5.0\\text{ ms}$.<br>Answer: (a).`
  },
  {
    id: 13047, displayId: "Q47", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 2,
    question: `Consider the following set of processes arriving at $t = 0$ (CPU burst times in ms):<pre class="code-block"><code>Process | Burst Time
P1      | 6
P2      | 3
P3      | 1
P4      | 7</code></pre>Assuming the processes are scheduled with Round-Robin, which of the following is NOT true about the average turnaround time?`,
    options: [
      { key: "a", text: "If the time quantum is 1, then the average turnaround time is 11." },
      { key: "b", text: "If the time quantum is 2, then the average turnaround time is 11.5." },
      { key: "c", text: "If the time quantum is 3, then the average turnaround time is 10.75." },
      { key: "d", text: "If the time quantum is 5, then the average turnaround time is 10.5." }
    ],
    answer: "d",
    solution: `&bull; Quantum $1$: TATs $(15, 9, 3, 17) \\Rightarrow \\frac{44}{4} = 11$ (true).<br>&bull; Quantum $2$: TATs $(14, 10, 5, 17) \\Rightarrow \\frac{46}{4} = 11.5$ (true).<br>&bull; Quantum $3$: TATs $(13, 6, 7, 17) \\Rightarrow \\frac{43}{4} = 10.75$ (true).<br>&bull; Quantum $5$: Gantt chart <code>P1(0-5) | P2(5-8) | P3(8-9) | P4(9-14) | P1(14-15) | P4(15-17)</code>. TATs $(15, 8, 9, 17) \\Rightarrow \\frac{49}{4} = 12.25 \\ne 10.5$ (false).<br>Answer: (d).`
  },
  {
    id: 13048, displayId: "Q48", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Consider the following set of processes arriving at $t = 0$ (CPU burst times in ms):<pre class="code-block"><code>Process | Burst Time
P1      | 6
P2      | 8
P3      | 7
P4      | 3</code></pre>Assuming the processes are scheduled with SJF, which of the following is NOT true?`,
    options: [
      { key: "a", text: "The waiting time for process P1 is 3ms." },
      { key: "b", text: "The waiting time for process P2 is 15ms." },
      { key: "c", text: "The waiting time for process P4 is 0ms." },
      { key: "d", text: "The waiting time for process P3 is 9ms." }
    ],
    answer: "b",
    solution: `SJF order: <code>P4(0-3) | P1(3-9) | P3(9-16) | P2(16-24)</code>.<br>Waiting times: P4 $= 0$, P1 $= 3$, P3 $= 9$, P2 $= 16\\text{ ms}$.<br>Thus (b) claiming P2's waiting time is 15 ms is NOT true.<br>Answer: (b).`
  },
  {
    id: 13049, displayId: "Q49", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Assume the OS schedules a workload containing three jobs with the following characteristics:<pre class="code-block"><code>Job | Arrival Time | CPU Burst
A   | 0            | 10
B   | 5            | 8
C   | 12           | 2</code></pre>Which scheduler minimizes the completion time of the entire workload?`,
    options: [
      { key: "a", text: "SRTF" },
      { key: "b", text: "RR" },
      { key: "c", text: "SJF" },
      { key: "d", text: "FCFS" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `When context switching overhead is zero and the CPU is never idle while jobs are waiting, the completion time (makespan) of the entire workload is simply the sum of burst times ($10 + 8 + 2 = 20$), which is identical for all work-conserving scheduling policies.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 13050, displayId: "Q50", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the following 3 processes (lower number = higher priority):<pre class="code-block"><code>Process | Arrival Time | CPU Burst Time | Priority
P1      | 0            | 5              | 3
P2      | 2            | 4              | 1
P3      | 4            | 6              | 2</code></pre>Using non-preemptive priority scheduling, what is the average waiting time for the processes?`,
    answer: "2.67",
    solution: `Gantt chart: <code>P1(0-5) | P2(5-9) | P3(9-15)</code>.<br>Waiting times ($\\text{CT} - \\text{AT} - \\text{BT}$): P1 $= 5-0-5 = 0$, P2 $= 9-2-4 = 3$, P3 $= 15-4-6 = 5$.<br>Average WT $= \\frac{0 + 3 + 5}{3} = \\frac{8}{3} \\approx 2.67$.`
  },
  {
    id: 13051, displayId: "Q51", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the following four processes (lower number = higher priority):<pre class="code-block"><code>Process | Arrival Time | CPU Burst | Priority
P1      | 1            | 5         | 4
P2      | 0            | 6         | 2
P3      | 3            | 3         | 1
P4      | 2            | 7         | 3</code></pre>Using preemptive priority scheduling, what is the average waiting time for the processes?`,
    answer: "6.25",
    solution: `Gantt chart: <code>P2(0-3) | P3(3-6) | P2(6-9) | P4(9-16) | P1(16-21)</code>.<br>Waiting times: P1 $= 21-1-5 = 15$, P2 $= 9-0-6 = 3$, P3 $= 6-3-3 = 0$, P4 $= 16-2-7 = 7$.<br>Average WT $= \\frac{15 + 3 + 0 + 7}{4} = \\frac{25}{4} = 6.25$.`
  },
  {
    id: 13052, displayId: "Q52", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `<strong>Common Data (Q52&ndash;Q53):</strong> Consider the following 5 processes (smaller number = higher priority):<pre class="code-block"><code>Process | Arrival Time | CPU Time | Priority
P1      | 0            | 10       | 5
P2      | 0            | 7        | 2
P3      | 4            | 5        | 1
P4      | 10           | 15       | 4
P5      | 20           | 3        | 3</code></pre>What is the average response time using non-preemptive priority scheduling?`,
    answer: "8.4",
    solution: `Gantt chart: <code>P2(0-7) | P3(7-12) | P4(12-27) | P5(27-30) | P1(30-40)</code>.<br>Response times ($\\text{First CPU} - \\text{AT}$): P1 $= 30-0 = 30$, P2 $= 0-0 = 0$, P3 $= 7-4 = 3$, P4 $= 12-10 = 2$, P5 $= 27-20 = 7$.<br>Average RT $= \\frac{30 + 0 + 3 + 2 + 7}{5} = \\frac{42}{5} = 8.4$.`
  },
  {
    id: 13053, displayId: "Q53", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `<strong>Common Data (Q52&ndash;Q53):</strong> Same 5 processes (smaller number = higher priority):<pre class="code-block"><code>Process | Arrival Time | CPU Time | Priority
P1      | 0            | 10       | 5
P2      | 0            | 7        | 2
P3      | 4            | 5        | 1
P4      | 10           | 15       | 4
P5      | 20           | 3        | 3</code></pre>What is the average response time using preemptive priority scheduling?`,
    answer: "6.4",
    solution: `Gantt chart: <code>P2(0-4) | P3(4-9) | P2(9-12) | P4(12-20) | P5(20-23) | P4(23-30) | P1(30-40)</code>.<br>Response times: P1 $= 30-0 = 30$, P2 $= 0-0 = 0$, P3 $= 4-4 = 0$, P4 $= 12-10 = 2$, P5 $= 20-20 = 0$.<br>Average RT $= \\frac{30 + 0 + 0 + 2 + 0}{5} = \\frac{32}{5} = 6.4$.`
  },
  {
    id: 13054, displayId: "Q54", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider a set of 5 processes whose arrival time and CPU burst time are given as follows:<pre class="code-block"><code>Process | Arrival Time (ms) | CPU Burst (ms)
P1      | 0                 | 10
P2      | 0                 | 5
P3      | 2                 | 3
P4      | 5                 | 20
P5      | 10                | 2</code></pre>Using FCFS scheduling, what is the CPU utilization (in percentage) when the context switching time between processes is $0.001\\text{ sec}$?`,
    answer: "90.90",
    solution: `Context switching time $= 0.001\\text{ s} = 1\\text{ ms}$. There are 4 context switches between the 5 processes.<br>Total busy CPU time $= 10 + 5 + 3 + 20 + 2 = 40\\text{ ms}$.<br>Total elapsed time $= 40 + 4(1) = 44\\text{ ms}$.<br>$\\text{CPU utilization} = \\frac{40}{44} \\times 100 = 90.90\\%$.`
  },
  {
    id: 13055, displayId: "Q55", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the following 5 processes with their arrival and CPU burst times:<pre class="code-block"><code>Process | Arrival Time (ms) | CPU Burst (ms)
P1      | 1                 | 10
P2      | 0                 | 5
P3      | 2                 | 3
P4      | 1                 | 20
P5      | 7                 | 2</code></pre>If the CPU scheduling policy is SJF and context switching time between processes is $0.01\\text{ sec}$, what is the CPU utilization (in percentage)?`,
    answer: "50",
    solution: `Context switching time $= 0.01\\text{ s} = 10\\text{ ms}$.<br>Order (non-preemptive SJF): <code>P2(0-5) | CS(5-15) | P5(15-17) | CS(17-27) | P3(27-30) | CS(30-40) | P1(40-50) | CS(50-60) | P4(60-80)</code>.<br>Total busy time $= 5 + 2 + 3 + 10 + 20 = 40\\text{ ms}$; total elapsed time $= 80\\text{ ms}$.<br>$\\text{CPU utilization} = \\frac{40}{80} \\times 100 = 50\\%$.`
  }
];
