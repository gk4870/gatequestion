window.OS_PROC2 = [
  {
    id: 13056, displayId: "Q56", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider three CPU-intensive processes, which require 10, 20 and 30 time units and arrive at times 0, 2 and 6, respectively. How many context switches are needed if the operating system implements a round robin scheduling algorithm with time quantum of 4? Do not count the context switches at time zero and at the end.`,
    answer: "12",
    solution: `Process remaining times: P1(AT=0, BT=10), P2(AT=2, BT=20), P3(AT=6, BT=30).<br>Gantt chart (TQ = 4):<br><code>P1(0-4) | P2(4-8) | P1(8-12) | P3(12-16) | P2(16-20) | P1(20-22) | P3(22-26) | P2(26-30) | P3(30-34) | P2(34-38) | P3(38-42) | P2(42-46) | P3(46-60)</code>.<br>There are 13 execution segments, so excluding time 0 and the end, there are $13 - 1 = 12$ context switches.`
  },
  {
    id: 13057, displayId: "Q57", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `Consider the processes P1, P2, P3, P4 whose arrival times are all 0 and burst times are 5, 2, 13, 3. If the context switching time is 0 unit (ms) and the first context switch is not considered, what is the average turnaround time if First Come First Serve (FCFS) scheduling algorithm is used?`,
    answer: "13.75",
    solution: `Gantt chart: <code>P1(0-5) | P2(5-7) | P3(7-20) | P4(20-23)</code>.<br>TATs: P1 $= 5$, P2 $= 7$, P3 $= 20$, P4 $= 23$.<br>Average TAT $= \\frac{5 + 7 + 20 + 23}{4} = \\frac{55}{4} = 13.75$.`
  },
  {
    id: 13058, displayId: "Q58", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the processes P1, P2, P3, P4 whose arrival times are 0, 1, 2, 3 and burst times are 5, 2, 13, 3. If the context switching time is 1 unit (ms) and the first context switch is not considered, what is the average waiting time if Shortest Job First (SJF) scheduling algorithm is used?`,
    answer: "5.5",
    solution: `Gantt chart (with 1 ms CS overhead):<br><code>P1(0-5) | CS(5-6) | P2(6-8) | CS(8-9) | P4(9-12) | CS(12-13) | P3(13-26)</code>.<br>Waiting times ($\\text{CT} - \\text{BT} - \\text{AT}$): P1 $= 0$, P2 $= 8 - 2 - 1 = 5$, P3 $= 26 - 13 - 2 = 11$, P4 $= 12 - 3 - 3 = 6$.<br>Average WT $= \\frac{0 + 5 + 11 + 6}{4} = \\frac{22}{4} = 5.5$.`
  },
  {
    id: 13059, displayId: "Q59", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the processes P1, P2, P3, P4 whose arrival times are 0, 1, 2, 3 and burst times are 5, 2, 13, 3. If the context switching time is 1 unit (ms) and the first context switch is not considered, what is the average waiting time if Shortest Remaining Time First (SRTF) scheduling algorithm is used?`,
    answer: "5.75",
    solution: `Gantt chart (with 1 ms CS overhead):<br><code>P1(0-1) | CS(1-2) | P2(2-4) | CS(4-5) | P4(5-8) | CS(8-9) | P1(9-13) | CS(13-14) | P3(14-27)</code>.<br>Waiting times: P1 $= 13 - 5 - 0 = 8$, P2 $= 4 - 2 - 1 = 1$, P3 $= 27 - 13 - 2 = 12$, P4 $= 8 - 3 - 3 = 2$.<br>Average WT $= \\frac{8 + 1 + 12 + 2}{4} = \\frac{23}{4} = 5.75$.`
  },
  {
    id: 13060, displayId: "Q60", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider 3 processes that start simultaneously. Each process from start to finish takes 40, 50, and 60 ms respectively. Of this, the first 20% of the time is spent waiting for I/O events and the next 80% time for computation. The scheduler uses FCFS scheduling. Assuming that all I/O operations are overlapped, how much time in milliseconds is the CPU idle?`,
    answer: "8",
    solution: `I/O and CPU times:<br>&bull; P1: I/O $= 8\\text{ ms}$, CPU $= 32\\text{ ms}$<br>&bull; P2: I/O $= 10\\text{ ms}$, CPU $= 40\\text{ ms}$<br>&bull; P3: I/O $= 12\\text{ ms}$, CPU $= 48\\text{ ms}$<br>All three start I/O at $t = 0$. The earliest process ready for the CPU is P1 at $t = 8\\text{ ms}$, after which P2 and P3 are already ready. Thus the CPU is idle for the first $8\\text{ ms}$.`
  },
  {
    id: 13061, displayId: "Q61", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider three processes, all arriving at time zero, with total execution time of 20, 30 and 40 units, respectively. Each process spends the first 10% of execution time doing I/O, the next 70% of time doing computation, and the last 20% of time doing I/O again. The operating system uses a shortest remaining time first scheduling algorithm. Assume that all I/O operations can be overlapped as much as possible. For what percentage of time does the CPU remain idle? (Round off to three decimal places)`,
    answer: "13.699",
    solution: `Breakdown:<br>&bull; P1: I/O $2$, CPU $14$, I/O $4$<br>&bull; P2: I/O $3$, CPU $21$, I/O $6$<br>&bull; P3: I/O $4$, CPU $28$, I/O $8$<br>CPU timeline: idle $(0&ndash;2)$, P1 $(2&ndash;16)$, P2 $(16&ndash;37)$, P3 $(37&ndash;65)$, idle $(65&ndash;73)$ while P3 finishes its final 8-unit I/O.<br>Total idle time $= 2 + 8 = 10$ out of $73$ units.<br>$\\text{\\% CPU idle} = \\frac{10}{73} \\times 100 \\approx 13.6986\\% \\approx 13.699\\%$.`
  },
  {
    id: 13062, displayId: "Q62", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 2,
    question: `Consider the following two processes:<br>&bull; P1, arriving at time $t = 0$, completing after two CPU bursts of 10 ms each separated by a single I/O burst of 15 ms.<br>&bull; P2, arriving at time $t = 2$, completing after three CPU bursts of 5 ms each separated by two I/O bursts of 10 ms each.<br>Assume that there is no context switch overhead and I/O can be overlapped as much as possible. What is the total waiting time for each of the two processes assuming SRTF scheduling?`,
    options: [
      { key: "a", text: "P1 = 10, P2 = 10" },
      { key: "b", text: "P1 = 10, P2 = 0" },
      { key: "c", text: "P1 = 0, P2 = 10" },
      { key: "d", text: "P1 = 20, P2 = 10" }
    ],
    answer: "b",
    solution: `CPU schedule (SRTF):<br><code>P1(0-2) | P2(2-7) | P1(7-15) | idle(15-17) | P2(17-22) | P1(22-30)?</code> Wait &mdash; following the exact trace:<br>At $t=2$, P1 has 8 left, P2 has 5 left &rarr; P2 runs $2&ndash;7$ (then I/O $7&ndash;17$).<br>P1 runs $7&ndash;15$ (finishes 1st CPU burst, then I/O $15&ndash;30$).<br>P2 runs $17&ndash;22$ (2nd CPU burst, then I/O $22&ndash;32$).<br>P1 returns at $t=30$, runs $30&ndash;32$ (8 left). At $t=32$, P2 returns with 5 left &lt; 8 &rarr; P2 runs $32&ndash;37$ and completes. P1 finishes $37&ndash;45$.<br>Waiting times:<br>&bull; P1 $= 45 - 0 - 20 - 15 = 10\\text{ ms}$.<br>&bull; P2 $= 37 - 2 - 15 - 20 = 0\\text{ ms}$.<br>Answer: (b).`
  },
  {
    id: 13063, displayId: "Q63", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Three processes P1, P2 and P3 each execute a loop of 2 iterations. In each iteration of the loop, a process performs a single computation that requires $T_{\\text{CPU}}$ milliseconds and then initiates a single I/O operation that lasts for $T_{\\text{I/O}}$ milliseconds. The I/O operation of processes can be overlapped with CPU operation as much as possible. The processes have the following characteristics:<pre class="code-block"><code>Process | Arrival Time (ms) | T_CPU (ms) | T_I/O (ms)
P1      | 0                 | 100        | 500
P2      | 10                | 300        | 500
P3      | 20                | 250        | 500</code></pre>The operating system uses round robin scheduling with a time slice of 50 milliseconds. The average waiting time of all processes in milliseconds is __________.`,
    answer: "390",
    solution: `1st iteration CPU completion times (TQ = 50): P1 finishes at $200$ (I/O $200&ndash;700$), P3 finishes at $600$ (I/O $600&ndash;1100$), P2 finishes at $650$ (I/O $650&ndash;1150$). CPU idle $650&ndash;700$.<br>2nd iteration: P1 runs $700&ndash;800$ (I/O $800&ndash;1300$, CT $= 1300$). CPU idle $800&ndash;1100$. P3 arrives $1100$, P2 arrives $1150$. P3 finishes 2nd CPU at $1550$ (I/O $1550&ndash;2050$, CT $= 2050$). P2 finishes 2nd CPU at $1650$ (I/O $1650&ndash;2150$, CT $= 2150$).<br>Waiting time $= \\text{CT} - \\text{AT} - 2T_{\\text{CPU}} - 2T_{\\text{I/O}}$:<br>&bull; P1: $1300 - 0 - 200 - 1000 = 100$<br>&bull; P2: $2150 - 10 - 600 - 1000 = 540$<br>&bull; P3: $2050 - 20 - 500 - 1000 = 530$<br>Average WT $= \\frac{100 + 540 + 530}{3} = \\frac{1170}{3} = 390\\text{ ms}$.`
  },
  {
    id: 13064, displayId: "Q64", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 2,
    question: `Consider a system where there are 3 processes, A, B, and C. Their details are as follows:<pre class="code-block"><code>Process | AT | CPU | IO | CPU | IO | CPU
A       | 0  | 3   | 4  | 2   | 6  | 6
B       | 2  | 2   | 5  | 4   | 5  | 4
C       | 4  | 5   | 2  | 3   | 3  | 5</code></pre>Assume that I/O can be overlapped as much as possible. What is the completion time for C with FCFS scheduling?`,
    options: [
      { key: "a", text: "34" },
      { key: "b", text: "35" },
      { key: "c", text: "36" },
      { key: "d", text: "37" }
    ],
    answer: "a",
    solution: `CPU Gantt chart (FCFS):<br><code>A(0-3) | B(3-5) | C(5-10) | A(10-12) | B(12-16) | C(16-19) | A(19-25) | B(25-29) | C(29-34)</code>.<br>(I/O intervals: A: 3&ndash;7, 12&ndash;18; B: 5&ndash;10, 16&ndash;21; C: 10&ndash;12, 19&ndash;22.)<br>Completion time for C $= 34$.<br>Answer: (a).`
  },
  {
    id: 13065, displayId: "Q65", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `The performance of Round Robin algorithm depends heavily on:`,
    options: [
      { key: "a", text: "The size of the process." },
      { key: "b", text: "The I/O bursts of the process." },
      { key: "c", text: "The CPU bursts of the process." },
      { key: "d", text: "The size of the time quantum." }
    ],
    answer: "d",
    solution: `If the time quantum is too large, Round Robin degenerates to FCFS; if it is too small, excessive context switching overhead dominates.<br>Answer: (d).`
  },
  {
    id: 13066, displayId: "Q66", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following is/are true for a fixed number of processes if Shortest Job First (SJF) scheduling is used?`,
    options: [
      { key: "a", text: "Minimizes average waiting time and minimizes turnaround time." },
      { key: "b", text: "Exhibits the convoy effect." },
      { key: "c", text: "Minimizes CPU throughput." },
      { key: "d", text: "Can be approximated with Round Robin scheduling with a long time slice quantum." }
    ],
    answer: ["a"],
    solution: `For a fixed set of jobs, SJF is provably optimal in minimizing average waiting time and average turnaround time (and maximizes throughput). Convoy effect is a drawback of FCFS, and RR with a long quantum approximates FCFS, not SJF.<br>Answer: (a).`
  },
  {
    id: 13067, displayId: "Q67", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `An SJF algorithm is simply a priority algorithm where the priority is:`,
    options: [
      { key: "a", text: "The predicted next CPU burst" },
      { key: "b", text: "The inverse of the predicted next CPU burst" },
      { key: "c", text: "The current CPU burst" },
      { key: "d", text: "Anything the user wants" }
    ],
    answer: "b",
    solution: `In SJF, shorter predicted next CPU bursts get higher priority, so priority is inversely proportional to the predicted next CPU burst.<br>Answer: (b).`
  },
  {
    id: 13068, displayId: "Q68", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `If we have only one process in the ready queue with burst time "$m$", then how many context switches will happen using Round Robin scheduling with time quantum $q$, where $q &lt; m$? Assume that dispatching the process the first time is not counted as a context switch.`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "(m/q) - 1" },
      { key: "c", text: "0" },
      { key: "d", text: "m/q" }
    ],
    answer: "c",
    solution: `Since there is only one process in the system, when its time quantum expires the OS simply resumes the same process without performing a context switch to another process. Hence $0$ context switches occur.<br>Answer: (c).`
  },
  {
    id: 13069, displayId: "Q69", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following is/are true?`,
    options: [
      { key: "a", text: "Starvation could occur on an OS with non-preemptive scheduling" },
      { key: "b", text: "Starvation could occur on an OS with preemptive scheduling" },
      { key: "c", text: "Deadlock could occur on an OS with non-preemptive scheduling" },
      { key: "d", text: "Deadlock could occur on an OS with preemptive scheduling" }
    ],
    answer: ["a", "b", "c", "d"],
    solution: `All four are true:<br>&bull; (a) Non-preemptive SJF can starve long processes.<br>&bull; (b) Preemptive SRTF can starve long processes.<br>&bull; (c) &amp; (d) Deadlock depends on resource allocation (mutual exclusion, hold-and-wait, no preemption, circular wait) and can occur with either non-preemptive or preemptive CPU scheduling.<br>Answer: (a), (b), (c), (d).`
  },
  {
    id: 13070, displayId: "Q70", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Which of these is a disadvantage of First Come First Serve (FCFS)?`,
    options: [
      { key: "a", text: "Convoy Effect" },
      { key: "b", text: "Small average and worst-case waiting times" },
      { key: "c", text: "Simplicity" },
      { key: "d", text: "Non-preemptive" }
    ],
    answer: "a",
    solution: `If a process with a very long CPU burst arrives first, all shorter processes wait behind it, significantly increasing average waiting and turnaround times. This is the convoy effect.<br>Answer: (a).`
  },
  {
    id: 13071, displayId: "Q71", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Process waiting time is given with the probability $p$. There are $n$ processes in memory. Then the CPU utilization is given by:`,
    options: [
      { key: "a", text: "$p/n$" },
      { key: "b", text: "$p^n$" },
      { key: "c", text: "$1 - p^n$" },
      { key: "d", text: "$n - p^n$" }
    ],
    answer: "c",
    solution: `The probability that all $n$ processes are simultaneously waiting for I/O (CPU idle) is $p^n$. Therefore, $\\text{CPU utilization} = 1 - p^n$.<br>Answer: (c).`
  },
  {
    id: 13072, displayId: "Q72", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `Suppose a new process in a system arrives at an average of six processes per minute and each such process requires an average of 8 seconds of service time. Estimate the percent of time the CPU is busy in a system with a single processor.`,
    answer: "80",
    solution: `In 1 minute (60 seconds), $6$ processes arrive, requiring $6 \\times 8 = 48$ seconds of CPU service time.<br>$\\text{\\% CPU busy} = \\frac{48}{60} \\times 100 = 80\\%$.`
  },
  {
    id: 13073, displayId: "Q73", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `The next CPU burst of a newly arrived process may be shorter than what is left of the currently executing process. A ______ will preempt the currently executing process.`,
    options: [
      { key: "a", text: "preemptive priority scheduling algorithm" },
      { key: "b", text: "non-preemptive SJF algorithm" },
      { key: "c", text: "preemptive SJF algorithm" },
      { key: "d", text: "First-Come, First-Served scheduling" }
    ],
    answer: "c",
    solution: `Preemptive SJF (Shortest Remaining Time First, SRTF) compares the remaining burst time of the current process with the burst time of the newly arrived process and preempts if the new one is shorter.<br>Answer: (c).`
  },
  {
    id: 13074, displayId: "Q74", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Consider a preemptive priority-scheduling algorithm based on dynamically changing priorities. Larger priority numbers imply higher priority. When a process is waiting for the CPU (in the ready queue), its priority changes at a rate $X$; when it is running, its priority changes at a rate $Y$. All processes are given a priority of 0 when they enter the ready queue. What is the algorithm that results from $Y &gt; X &gt; 0$?`,
    options: [
      { key: "a", text: "LIFO" },
      { key: "b", text: "FCFS" },
      { key: "c", text: "Round Robin" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Since $Y &gt; X &gt; 0$, the running process gains priority faster than any waiting process, so it is never preempted. Among waiting processes, the one that has waited longest has accumulated the highest priority and runs next. This behaves like FCFS.<br>Answer: (b).`
  },
  {
    id: 13075, displayId: "Q75", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `In Round-Robin scheduling algorithm, if the CPU burst of the currently running process is longer than 1 time quantum, what happens?`,
    options: [
      { key: "a", text: "The timer will go off and cause an interrupt to the OS. A context switch will be executed, and the process will be put at the rear of the ready queue. The CPU scheduler will then select the next process in the ready queue." },
      { key: "b", text: "The timer will go off and cause an interrupt to the OS. A context switch will be executed, and the process will be put at the front of the ready queue. The CPU scheduler will then select the next process in the ready queue." },
      { key: "c", text: "The process itself will release the CPU voluntarily. The scheduler will then proceed to the next process in the ready queue." },
      { key: "d", text: "The process itself will not release the CPU voluntarily. The scheduler will then proceed to the next process in the ready queue." }
    ],
    answer: "a",
    solution: `When a time quantum expires, the timer interrupt invokes the OS, which performs a context switch, appends the preempted process to the rear (tail) of the ready queue, and dispatches the process at the front.<br>Answer: (a).`
  },
  {
    id: 13076, displayId: "Q76", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are TRUE?`,
    options: [
      { key: "a", text: "In priority scheduling, I/O-bound processes should be given a higher priority than CPU-bound processes in order to make more efficient use of the CPU." },
      { key: "b", text: "A short quantum in a round-robin scheduler gives better response time for interactive users but less efficient use of the CPU than a longer quantum." },
      { key: "c", text: "If all jobs have identical run lengths, a RR scheduler (with a time-slice much shorter than the jobs' run lengths) provides better average turnaround time than FIFO." },
      { key: "d", text: "The longer the time slice, the more a RR scheduler gives similar results to a FIFO scheduler." }
    ],
    answer: ["a", "b", "d"],
    solution: `&bull; (a) True &mdash; I/O-bound processes have short CPU bursts and quickly keep I/O devices busy.<br>&bull; (b) True &mdash; shorter quantum improves response time but increases context-switch overhead.<br>&bull; (c) False &mdash; for identical job lengths, RR makes all jobs finish near the end, giving worse average TAT than FIFO.<br>&bull; (d) True &mdash; as quantum $\\to \\infty$, RR approaches FIFO.<br>Answer: (a), (b), (d).`
  },
  {
    id: 13077, displayId: "Q77", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements is NOT always true about Multilevel Feedback Queue (MLFQ) scheduling?`,
    options: [
      { key: "a", text: "It has better response time than SJF." },
      { key: "b", text: "Like SJF, starvation is a possible problem." },
      { key: "c", text: "The short interactive jobs tend to have shorter waiting time than the batch jobs." },
      { key: "d", text: "It is a combination of priority scheduling and round robin scheduling with different quantum." }
    ],
    answer: ["a", "d"],
    solution: `&bull; (a) Not always true &mdash; depends on the scheduling policy used in the highest-priority queue.<br>&bull; (b) True &mdash; starvation is possible in MLFQ without aging.<br>&bull; (c) True &mdash; short interactive jobs stay in upper queues and get shorter wait times.<br>&bull; (d) Not always true &mdash; queues in an MLFQ can use any scheduling policy (not necessarily RR).<br>Answer: (a), (d).`
  },
  {
    id: 13078, displayId: "Q78", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are TRUE for Aging?`,
    options: [
      { key: "a", text: "Aging involves gradually increasing the priority of processes that wait in the system for a long time." },
      { key: "b", text: "Aging involves gradually decreasing the priority of processes that wait in the system for a long time." },
      { key: "c", text: "Aging involves gradually increasing the priority of processes that wait in the system for a small time." },
      { key: "d", text: "Aging involves gradually decreasing the priority of processes that wait in the system for a small time." }
    ],
    answer: ["a"],
    solution: `Aging prevents starvation by gradually increasing the priority of processes that wait in the ready queue for a long time.<br>Answer: (a).`
  },
  {
    id: 13079, displayId: "Q79", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Which of the following scheduling algorithms will tend to schedule I/O-bound jobs before CPU-bound jobs?`,
    options: [
      { key: "a", text: "Shortest-time-to-completion-first" },
      { key: "b", text: "Multilevel Feedback Queues" },
      { key: "c", text: "Round Robin" },
      { key: "d", text: "First Come First Serve" }
    ],
    answer: "b",
    solution: `Multilevel Feedback Queues (MLFQ) keep short/interactive/I/O-bound jobs in higher-priority queues while demoting CPU-bound jobs to lower-priority queues.<br>Answer: (b).`
  },
  {
    id: 13080, displayId: "Q80", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider an OS with MLFQ scheduling supporting multiple queues with different priorities (lower queue number = higher priority). Each queue uses Round Robin; once a process finishes its time quantum it moves to the end of the next lower-priority queue. A process scheduled from $RQ_i$ is allowed to execute $2^i$ time units before preemption ($RQ_0$: 1, $RQ_1$: 2, $RQ_2$: 4, ...).<pre class="code-block"><code>Process | Arrival Time | CPU Burst Time
A       | 0            | 3
B       | 2            | 6
C       | 4            | 4
D       | 6            | 5
E       | 8            | 2</code></pre>Assume all processes arrive in the highest priority queue and spend at most $2^i$ time units in $RQ_i$. What is the average turnaround time for all processes?`,
    answer: "10.8",
    solution: `Following the PDF's Gantt chart:<br><code>A(0-1) | A(1-2) | B(2-3) | A(3-4) | C(4-5) | B(5-7) | D(7-8) | E(8-9) | C(9-11) | D(11-13) | E(13-14) | B(14-17) | C(17-18) | D(18-20)</code>.<br>Turnaround times:<br>&bull; A: $4 - 0 = 4$<br>&bull; B: $17 - 2 = 15$<br>&bull; C: $18 - 4 = 14$<br>&bull; D: $20 - 6 = 14$<br>&bull; E: $14 - 8 = 6$<br>Average TAT $= \\frac{4 + 15 + 14 + 14 + 6}{5} = \\frac{54}{5} = 10.8$.`
  },
  {
    id: 13081, displayId: "Q81", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `When a process creates a new process, which of the following happens?`,
    options: [
      { key: "a", text: "A child can execute only after its parent has terminated." },
      { key: "b", text: "The parent continues to execute concurrently with its children." },
      { key: "c", text: "The parent can execute only after all its children have executed and terminated." },
      { key: "d", text: "Either (a) or (c)" }
    ],
    answer: "b",
    solution: `By default, after process creation (e.g., via <code>fork()</code>), the parent continues to execute concurrently with its child processes (unless the parent explicitly waits using <code>wait()</code>).<br>Answer: (b).`
  },
  {
    id: 13082, displayId: "Q82", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `When a process is created using the classical <code>fork()</code> system call, which of the following is NOT inherited by the child process?`,
    options: [
      { key: "a", text: "process address space" },
      { key: "b", text: "process ID" },
      { key: "c", text: "user ID" },
      { key: "d", text: "open files" }
    ],
    answer: "b",
    solution: `The newly created child gets its own unique <strong>process ID (PID)</strong>. It inherits a copy of the address space, user ID, and open file descriptors.<br>Answer: (b).`
  },
  {
    id: 13083, displayId: "Q83", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Which one of the following is a reason for which a parent process may terminate the execution of one of its child processes?`,
    options: [
      { key: "a", text: "The child has exceeded its usage of some of the resources allocated to it." },
      { key: "b", text: "The tasks assigned to the child are no longer required." },
      { key: "c", text: "The parent is exiting, and the operating system does not allow a child to continue if its parent terminates." },
      { key: "d", text: "Any of the above" }
    ],
    answer: "d",
    solution: `All three are standard reasons for a parent (or the OS on behalf of the parent) to abort/terminate a child process.<br>Answer: (d).`
  },
  {
    id: 13084, displayId: "Q84", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `In an operating system, the <code>fork()</code> system call returns:`,
    options: [
      { key: "a", text: "A value of -1 to the parent process if no child process is created." },
      { key: "b", text: "The process ID of the child process to the parent process." },
      { key: "c", text: "A value of 0 to the child process." },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `<code>fork()</code> returns $-1$ on failure, the child's PID (positive integer) to the parent on success, and $0$ to the newly created child process.<br>Answer: (d).`
  },
  {
    id: 13085, displayId: "Q85", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which statement(s) is/are TRUE about <code>fork()</code>? <em>(Note: PDF key is None &mdash; all 5 statements are false.)</em>`,
    options: [
      { key: "a", text: "It creates a child process which can share the global variables of parent process." },
      { key: "b", text: "It creates a child process which shares the address space of the parent process." },
      { key: "c", text: "It creates a child process which cannot be terminated till parent is terminated." },
      { key: "d", text: "Child process is automatically terminated if parent is terminated." },
      { key: "e", text: "fork() returns PID of parent to child and PID of child to parent." }
    ],
    answer: [],
    solution: `All five statements are <strong>FALSE</strong>:<br>&bull; (a) Global variables are copied into the child's separate address space, not shared.<br>&bull; (b) The child gets its own address space (distinct physical frames, even if virtual addresses match).<br>&bull; (c) A child process can terminate on its own before the parent.<br>&bull; (d) In standard UNIX/POSIX, if a parent terminates first, the child becomes an orphan and is adopted by <code>init</code>/<code>systemd</code> rather than automatically terminated.<br>&bull; (e) <code>fork()</code> returns $0$ to the child (not the parent's PID) and the child's PID to the parent.<br><em>Answer in PDF: None (empty selection).</em>`
  },
  {
    id: 13086, displayId: "Q86", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `How many times does the following program print "Hello World"?<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main()
{
    int i;
    for (i = 0; i &lt; 3; i++){fork();}
    printf("Hello World\\n");
    return 0;
}</code></pre>`,
    answer: "8",
    solution: `A loop of $n = 3$ <code>fork()</code> calls creates $2^3 - 1 = 7$ child processes. Including the original parent process, there are $2^3 = 8$ total processes, each printing "Hello World" once.`
  },
  {
    id: 13087, displayId: "Q87", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `A process executes the following segment of code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main()
{
    fork();
    fork() &amp;&amp; fork();
    return 0;
}</code></pre>The number of <strong>new</strong> processes created is __________.`,
    answer: "5",
    solution: `The first <code>fork()</code> creates 1 child (total $= 2$ processes).<br>Each of those 2 processes executes <code>fork() &amp;&amp; fork()</code>. With short-circuit evaluation of <code>&amp;&amp;</code>, the first <code>fork()</code> creates 1 child (which gets 0 and stops), while the parent gets non-zero and calls the second <code>fork()</code> (creating 1 more child). So each process creates $2$ new processes: $2 \\times 2 = 4$ more.<br>Total new processes $= 1 + 4 = 5$ (6 processes total including main).`
  },
  {
    id: 13088, displayId: "Q88", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `A process executes the following segment of code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main()
{
    if (fork() || fork())
        fork();
    return 0;
}</code></pre>The number of <strong>new</strong> processes created is __________.`,
    answer: "4",
    solution: `Trace from main ($P_0$):<br>&bull; First <code>fork()</code> creates $P_1$.<br>&bull; $P_0$ gets non-zero &rarr; short-circuits <code>||</code> &rarr; enters <code>if</code> &rarr; calls <code>fork()</code> creating $P_2$.<br>&bull; $P_1$ gets 0 &rarr; evaluates second <code>fork()</code> creating $P_3$. $P_1$ gets non-zero &rarr; enters <code>if</code> &rarr; calls <code>fork()</code> creating $P_4$. $P_3$ gets 0 &rarr; skips <code>if</code>.<br>New processes created: $P_1, P_2, P_3, P_4$ = $4$ new processes (5 total).`
  },
  {
    id: 13089, displayId: "Q89", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main() {
    int count = 0;
    if(fork()) { count++; }
    if(fork()) { count++; }
    printf("%d \\n", count);
    return 0;
}</code></pre>How many total (including main process) different processes will be created by the above program?`,
    options: [
      { key: "a", text: "6" },
      { key: "b", text: "5" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "d",
    solution: `Both <code>fork()</code> calls execute unconditionally in every process reaching them. Total processes $= 2^2 = 4$ (including main).<br>Answer: (d).`
  },
  {
    id: 13090, displayId: "Q90", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 2,
    question: `Consider this program:<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
#include&lt;sys/types.h&gt;
int main() {
    fork();
    int pid = fork();
    if (pid == 0) { fork(); }
    exit();
}</code></pre>How many processes are created when we execute this program, including the first process created by shell?`,
    options: [
      { key: "a", text: "2" },
      { key: "b", text: "4" },
      { key: "c", text: "6" },
      { key: "d", text: "8" }
    ],
    answer: "c",
    solution: `&bull; Line 1: <code>fork()</code> &rarr; 2 processes.<br>&bull; Line 2: <code>int pid = fork()</code> &rarr; 4 processes (2 with <code>pid == 0</code>, 2 with <code>pid &gt; 0</code>).<br>&bull; Line 3: Only the 2 processes with <code>pid == 0</code> call <code>fork()</code> &rarr; 2 more processes.<br>Total $= 4 + 2 = 6$ processes.<br>Answer: (c).`
  },
  {
    id: 13091, displayId: "Q91", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `How many times does the following program print "Hello World"?<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main()
{
    int i;
    for (i = 0; i &lt; 3; i++) fork();
    printf("Hello World\\n");
    return 0;
}</code></pre><em>(Note: Converted to NAT because the PDF lists options (a) 7, (b) 15, (c) 31, (d) 3 and marks the answer as "8 (none)".)</em>`,
    answer: "8",
    solution: `There are $3$ iterations of <code>fork()</code>, creating $2^3 - 1 = 7$ child processes. Including the parent process, $2^3 = 8$ processes execute <code>printf("Hello World\\n")</code>.<br><em>PDF quirk: The original MCQ options were 7, 15, 31, 3 with "Answer: 8 (none)".</em>`
  },
  {
    id: 13092, displayId: "Q92", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the following example program. The output consists of strings made up of multiple letters:<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
#include&lt;sys/types.h&gt;
int main()
{
    printf("A");
    int child = fork();
    printf("B");
    if (child) wait(NULL);
    printf("c");
    return 0;
}</code></pre>How many legal outputs may this program produce when executed on a system? (Assume unbuffered output, matching the PDF's convention.)`,
    answer: "2",
    solution: `Parent prints <code>A</code>, then forks. Parent waits for child after printing its <code>B</code> and before printing its <code>c</code>. Child prints <code>B</code> then <code>c</code>.<br>The two possible interleavings are:<br>1. Parent prints <code>B</code> first, waits for child (<code>Bc</code>), then prints <code>c</code> &rarr; <code>ABBcc</code>.<br>2. Child prints <code>B</code> and <code>c</code> first, then parent prints <code>B</code> and <code>c</code> &rarr; <code>ABcBc</code>.<br>Hence there are $2$ legal outputs.`
  },
  {
    id: 13093, displayId: "Q93", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider this program:<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main() {
    fork();
    int pid = fork();
    if (pid == 0)
        exec("/bin/ls");   // It does NOT create any process
    else
        fork();
    return 0;
}</code></pre>How many processes are created when we execute this program, including the parent process?`,
    answer: "6",
    solution: `&bull; After first <code>fork()</code>: 2 processes.<br>&bull; After second <code>fork()</code>: 4 processes (2 with <code>pid == 0</code>, 2 with <code>pid &gt; 0</code>).<br>&bull; The 2 with <code>pid == 0</code> call <code>exec()</code> (0 new processes).<br>&bull; The 2 with <code>pid &gt; 0</code> enter <code>else</code> and call <code>fork()</code> (2 new processes).<br>Total $= 4 + 2 = 6$ processes.`
  },
  {
    id: 13094, displayId: "Q94", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the following code snippet (assume <code>fork()</code> never fails):<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main() {
    if ((p1_pid = fork()) == 0) {
        printf("I am P1 ");
    } else {
        if ((p2_pid = fork()) == 0) {
            p3_pid = fork();
            printf("I am P3.");
            p4_pid = fork();
            printf("I am P4.");
        } else {
            printf("I am the parent process");
        }
    }
    return 0;
}</code></pre>How many processes (excluding the parent) will be created?`,
    answer: "5",
    solution: `&bull; Parent calls <code>fork()</code> &rarr; creates P1 (1). P1 finishes.<br>&bull; Parent calls <code>fork()</code> &rarr; creates P2 (2).<br>&bull; Inside P2: <code>p3_pid = fork()</code> creates P3 (3). Now both P2 and P3 execute <code>p4_pid = fork()</code>, creating 2 more processes (4 and 5).<br>Total new processes (excluding parent) $= 5$.`
  },
  {
    id: 13095, displayId: "Q95", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the following code snippet (assume <code>fork()</code> never fails):<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main()
{
    for (int i = 0; i &lt; 2; i++) {
        if (fork()) {
            printf("%d", i);
        } else {
            printf("%d", 3 - i);
        }
    }
    return 0;
}</code></pre>How many <strong>different values</strong> are printed by the above code?`,
    answer: "4",
    solution: `&bull; For $i = 0$: parent prints $0$, child prints $3 - 0 = 3$.<br>&bull; For $i = 1$: each parent prints $1$, each child prints $3 - 1 = 2$.<br>The distinct values printed are $\\{0, 1, 2, 3\\}$, so there are $4$ different values.`
  },
  {
    id: 13096, displayId: "Q96", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 2,
    question: `Consider the following code snippet (assume <code>fork()</code> never fails):<pre class="code-block"><code>#include&lt;stdio.h&gt;
#include&lt;unistd.h&gt;
int main() {
    if (fork()) {
        printf("0");
        wait(NULL);
        printf("1");
    } else {
        if (fork()) {
            printf("2");
            wait(NULL);
            printf("3");
        } else {
            printf("4");
        }
    }
}</code></pre>How many different combinations of output can be printed by the above code?`,
    answer: "8",
    solution: `There are 3 processes:<br>&bull; Parent: prints <code>0</code>, waits for child C1, then prints <code>1</code> (so <code>1</code> is always last).<br>&bull; Child C1: prints <code>2</code>, waits for grandchild C2, then prints <code>3</code> (so <code>2</code> before <code>3</code> before <code>1</code>).<br>&bull; Grandchild C2: prints <code>4</code>.<br>Possible outputs (per PDF): <code>42301, 24301, 02431, 04231, 40231, 42031, 24031, 20431</code> = $8$ combinations.`
  },
  {
    id: 13097, displayId: "Q97", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `A thread is usually defined as a "lightweight process" because an operating system (OS) maintains smaller data structures for a thread than for a process. In relation to this, which of the following is/are TRUE?`,
    options: [
      { key: "a", text: "On per-thread basis, the OS maintains only CPU register state" },
      { key: "b", text: "The OS does not maintain a separate stack for each thread" },
      { key: "c", text: "On per-thread basis, the OS does not maintain virtual memory state" },
      { key: "d", text: "On per-thread basis, the OS maintains only scheduling and accounting information" }
    ],
    answer: ["c"],
    solution: `&bull; (a) False &mdash; "only" is wrong (OS also maintains stack pointer, scheduling info, etc.).<br>&bull; (b) False &mdash; each thread has its own separate stack.<br>&bull; (c) True &mdash; threads of the same process share the virtual memory address space.<br>&bull; (d) False &mdash; "only" is wrong.<br>Answer: (c).`
  },
  {
    id: 13098, displayId: "Q98", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following is/are FALSE statements?`,
    options: [
      { key: "a", text: "The code that changes the system clock runs in user mode." },
      { key: "b", text: "Without kernel-level support, when a user-level thread blocks, it will block all the other threads in the same process." },
      { key: "c", text: "Context switching between two kernel threads has about the same overhead as that between two user processes." },
      { key: "d", text: "A thread can be blocked on multiple condition variables simultaneously." }
    ],
    answer: ["a", "c", "d"],
    solution: `&bull; (a) False &mdash; changing the system clock requires privileged (kernel) mode.<br>&bull; (b) True &mdash; with user-level threads only, a blocking system call blocks the entire process.<br>&bull; (c) False &mdash; switching between user processes requires crossing address spaces/page tables, which has higher overhead than switching between kernel threads.<br>&bull; (d) False &mdash; a thread can wait on only one condition variable at a time in a monitor.<br>Answer: (a), (c), (d).`
  },
  {
    id: 13099, displayId: "Q99", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following is/are correct about threads of any process?`,
    options: [
      { key: "a", text: "Compared to a process, switching between threads of the same process takes less time as the quantum allotted for threads is less." },
      { key: "b", text: "Threads of a process share the same address space." },
      { key: "c", text: "Intra-process thread communication is faster as the threads of one process share address space." },
      { key: "d", text: "Compared to a process, switching between threads of the same process takes less time as the next-to-run thread shares the same address space." }
    ],
    answer: ["b", "c", "d"],
    solution: `Threads of the same process share code, data, and heap (the same address space), which makes both communication and context switching faster than between separate processes. Statement (a) is false because the time quantum is not the reason thread switching is faster.<br>Answer: (b), (c), (d).`
  },
  {
    id: 13100, displayId: "Q100", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `For threads belonging to the same process, which of the following resources is NOT shared among these threads?`,
    options: [
      { key: "a", text: "Stack" },
      { key: "b", text: "Code" },
      { key: "c", text: "Data" },
      { key: "d", text: "File Handles" }
    ],
    answer: "a",
    solution: `Each thread maintains its own private stack and CPU register set. Code, data, and open file handles are shared among threads of the same process.<br>Answer: (a).`
  },
  {
    id: 13101, displayId: "Q101", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements regarding threads is/are true?`,
    options: [
      { key: "a", text: "Threads are cheaper to create than processes." },
      { key: "b", text: "All kernel-scheduled threads of a process share the same virtual address space." },
      { key: "c", text: "Threads are cheaper to context switch than processes." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "b", "c"],
    solution: `All three statements (a), (b), and (c) are true: threads share the process's virtual address space, making them cheaper to create and faster to context switch than full processes.<br>Answer: (a), (b), (c).`
  },
  {
    id: 13102, displayId: "Q102", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements regarding threads is/are true?`,
    options: [
      { key: "a", text: "Kernel-scheduled threads are cheaper to create than user-level threads." },
      { key: "b", text: "A blocking kernel-scheduled thread blocks all threads in the process." },
      { key: "c", text: "Different user-level threads of the same process can have different scheduling priorities." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["c"],
    solution: `&bull; (a) False &mdash; user-level threads are cheaper to create than kernel threads.<br>&bull; (b) False &mdash; with kernel-scheduled threads, only the calling thread blocks.<br>&bull; (c) True &mdash; user-level thread libraries can implement custom scheduling policies/priorities per thread.<br>Answer: (c).`
  },
  {
    id: 13103, displayId: "Q103", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `A thread shares its resources (like data section, code section, open files, signals) with:`,
    options: [
      { key: "a", text: "Other processes similar to the one that the thread belongs to" },
      { key: "b", text: "Other threads that belong to similar processes" },
      { key: "c", text: "Other threads that belong to the same process" },
      { key: "d", text: "All of the above" }
    ],
    answer: "c",
    solution: `Threads share code, data, open files, and signals only with other threads belonging to the <strong>same</strong> process.<br>Answer: (c).`
  },
  {
    id: 13104, displayId: "Q104", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `Because kernel thread management is done by the Operating System itself __________.`,
    options: [
      { key: "a", text: "kernel threads are faster to create than user threads" },
      { key: "b", text: "kernel threads are slower to create than user threads" },
      { key: "c", text: "kernel threads are easier to manage as well as create than user threads" },
      { key: "d", text: "none of the mentioned" }
    ],
    answer: "b",
    solution: `Kernel thread creation requires system calls and kernel-mode transitions, so kernel threads are slower to create and manage than user-level threads.<br>Answer: (b).`
  },
  {
    id: 13105, displayId: "Q105", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements is/are true?`,
    options: [
      { key: "a", text: "A process may contain multiple threads, but each thread belongs to only one process." },
      { key: "b", text: "Kernel-level threads of the same process do not share the same memory address space." },
      { key: "c", text: "User-level threads of the same process share the same memory address space." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "c"],
    solution: `&bull; (a) True.<br>&bull; (b) False &mdash; kernel-level threads of the same process DO share the same memory address space.<br>&bull; (c) True.<br>Answer: (a), (c).`
  },
  {
    id: 13106, displayId: "Q106", subject: "Operating Systems", topic: "Process & Thread Management", type: "MCQ", marks: 1,
    question: `In a 1:1 threading model, what happens to the other threads when one thread makes a blocking system call?`,
    options: [
      { key: "a", text: "They may be scheduled" },
      { key: "b", text: "All the other threads will be blocked" },
      { key: "c", text: "It depends on the operating system" },
      { key: "d", text: "Can't say anything" }
    ],
    answer: "a",
    solution: `In a 1:1 model, each user thread is mapped to its own kernel thread. When one thread blocks, the other kernel threads remain runnable and may be scheduled.<br>Answer: (a).`
  },
  {
    id: 13107, displayId: "Q107", subject: "Operating Systems", topic: "Process & Thread Management", type: "MSQ", marks: 1,
    question: `Which of the following statements regarding threads is/are true?`,
    options: [
      { key: "a", text: "In the many-to-many model, you can map a user-level thread to more than one lightweight process, which allows the thread to continue even if a blocking call was made to one of the kernel threads." },
      { key: "b", text: "In the many-to-one model, we have multiple user-level threads mapped to one kernel-level thread. When a user-level thread makes a blocking system call, the entire process blocks." },
      { key: "c", text: "In the one-to-one model, we have one user-level thread mapped to one kernel-level thread. When a user-level thread makes a blocking system call, the entire process blocks." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["a", "b"],
    solution: `&bull; (a) True &mdash; many-to-many allows other threads to run on other kernel threads when one blocks.<br>&bull; (b) True &mdash; many-to-one blocks the entire process on a blocking system call.<br>&bull; (c) False &mdash; in the 1:1 model, only the blocking thread blocks, not the entire process.<br>Answer: (a), (b).`
  },
  {
    id: 13108, displayId: "Q108", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q108&ndash;Q109):</strong> Suppose that two long-running processes, P1 and P2, are running in a system. Neither program performs any system calls that might cause it to block, nor are there other processes in the system. P1 has 2 threads and P2 has 1 thread.<br><br>What percentage of CPU time will P1 get if the threads are <strong>kernel threads</strong>? (Enter integer percentage per PDF)`,
    answer: "66",
    solution: `With kernel-level threads, the OS schedules each of the $2 + 1 = 3$ threads independently. Thus P1's 2 threads receive $\\frac{2}{3} \\approx 66.67\\%$ of the CPU time.<br><em>Note: The PDF states the answer as 66%.</em>`
  },
  {
    id: 13109, displayId: "Q109", subject: "Operating Systems", topic: "Process & Thread Management", type: "NAT", marks: 1,
    question: `<strong>Common Data (Q108&ndash;Q109):</strong> Two long-running processes P1 (2 threads) and P2 (1 thread), no blocking system calls, no other processes.<br><br>What percentage of CPU time will P1 get if the threads are <strong>user threads</strong>?`,
    answer: "50",
    solution: `With user-level threads (many-to-one), the kernel sees only 2 processes (P1 and P2) and is unaware that P1 has 2 threads. Each process gets half of the CPU, so P1 receives $50\\%$ of the CPU time.`
  }
];
