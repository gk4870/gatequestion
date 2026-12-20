window.COA_PIPE2 = [
  {
    id: 8337, displayId: "Q37", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `Ideal 5-stage pipeline executes:<pre class="code-block"><code>I1: ADD R1, R2, R3
I2: SUB R4, R5, R6
I3: SUB R7, R8, R9
I4: ADD R10, R11, R12
I5: ADD R13, R14, R15</code></pre>During the <b>5th cycle</b>, which registers are read and which is written?`,
    options: [
      { key: "a", text: "Written: R1; Read: R12, R11" },
      { key: "b", text: "Written: R1, R12; Read: R11" },
      { key: "c", text: "Written: R11; Read: R12" },
      { key: "d", text: "Written: None; Read: R12, R11" }
    ],
    answer: "a",
    solution: `In cycle 5, I1 is in WB (writes <code>R1</code>) and I4 is in ID (reads <code>R11, R12</code>).`
  },
  {
    id: 8338, displayId: "Q38", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `Count RAW, WAR, and WAW dependencies in:<pre class="code-block"><code>I1: LW R1, 0(R0)
I2: LW R2, 4(R0)
I3: ADD R3, R1, R2
I4: SW R3, 8(R0)
I5: LW R4, 12(R0)
I6: ADD R5, R3, R4
I7: SW R5, 16(R0)</code></pre>`,
    options: [
      { key: "a", text: "5, 1, 2" },
      { key: "b", text: "6, 0, 2" },
      { key: "c", text: "4, 1, 1" },
      { key: "d", text: "6, 0, 0" }
    ],
    answer: "d",
    solution: `RAW: (1→3, 2→3, 3→4, 3→6, 5→6, 6→7) = 6. WAR = 0. WAW = 0.`
  },
  {
    id: 8339, displayId: "Q39", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Without forwarding, how many data dependencies can create hazards in:<pre class="code-block"><code>ADD R1, R2, R3
ADD R4, R2, R1
LW R5, 0(R4)
ADD R4, R5, R4</code></pre>________`,
    answer: "3",
    solution: `RAW hazards occur between 1→2 (R1), 2→3 (R4), and 3→4 (R5) → <b>3</b>.`
  },
  {
    id: 8340, displayId: "Q40", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `How many ANTI (WAR), TRUE (RAW), and OUTPUT (WAW) dependencies respectively exist in:<pre class="code-block"><code>I1: LW R1, 40(R2)
I2: ADD R2, R3, R0
I3: ADD R1, R1, R2
I4: SW R1, 20(R2)</code></pre>`,
    options: [
      { key: "a", text: "1, 3, 1" },
      { key: "b", text: "1, 4, 1" },
      { key: "c", text: "1, 3, 2" },
      { key: "d", text: "1, 4, 2" }
    ],
    answer: "b",
    solution: `ANTI (WAR): (1,2) = 1. TRUE (RAW): (1,3),(2,3),(2,4),(3,4) = 4. OUTPUT (WAW): (1,3) = 1.`
  },
  {
    id: 8341, displayId: "Q41", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `Number of RAW, WAR, and WAW dependencies in:<pre class="code-block"><code>I1: ADD R4, R2, R3
I2: SW R2, 100(R6)
I3: LW R5, 200(R4)
I4: SUB R5, R8, R6</code></pre>`,
    options: [
      { key: "a", text: "2, 1, 1" },
      { key: "b", text: "1, 0, 1" },
      { key: "c", text: "1, 1, 1" },
      { key: "d", text: "1, 1, 0" }
    ],
    answer: "b",
    solution: `RAW: I1→I3 (R4) = 1. WAR = 0. WAW: I3→I4 (R5) = 1.`
  },
  {
    id: 8342, displayId: "Q42", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `In:<pre class="code-block"><code>1. ADDi R7, R7, 1
2. SLL R8, R7, 2
3. ADD R8, R8, R14
4. LW R8, 0(R8)
5. LW R8, 0(R8)
6. BNE R7, R22, TARGET</code></pre>If RAW=$x$, WAR=$y$, WAW=$z$, what is $x + y + z$? ________`,
    answer: "10",
    solution: `RAW = 5 (1–2, 2–3, 3–4, 4–5, 1–6), WAR = 2 (3–4, 4–5), WAW = 3 (2–3, 3–4, 4–5). Total $= 5 + 2 + 3 = 10$.`
  },
  {
    id: 8343, displayId: "Q43", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Ideal 5-stage pipeline resolves jump/branch targets in the <b>execute</b> (3rd) stage. How many delay slots are needed? ________`,
    answer: "2",
    solution: `Resolving at end of stage 3 causes 2 stall cycles → <b>2</b> delay slots.`
  },
  {
    id: 8344, displayId: "Q44", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `2 delay slots available after <code>Jump X</code>:<pre class="code-block"><code>I1: ADD R5, R4, R3
I2: OR R3, R1, R2
I3: SUB R7, R5, R6
I4: Jump X
I5: LW R10, (R7)
I6: ADD R6, R1, R2
I7: X: HALT</code></pre>Which instruction(s) can be placed in the delay slots?`,
    options: [
      { key: "a", text: "1st and 2nd instruction" },
      { key: "b", text: "2nd and 3rd instruction" },
      { key: "c", text: "2nd instruction" },
      { key: "d", text: "Delay slot cannot be filled" }
    ],
    answer: "b",
    solution: `Both <code>I2</code> and <code>I3</code> are independent of each other and of the unconditional jump target <code>X</code>.`
  },
  {
    id: 8345, displayId: "Q45", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `Same instructions as Q44, except <code>I4: BEQ R5, R7, X</code> (conditional branch). Which instruction(s) can fill the 2 delay slots?`,
    options: [
      { key: "a", text: "1st and 2nd instruction" },
      { key: "b", text: "2nd and 3rd instruction" },
      { key: "c", text: "2nd only" },
      { key: "d", text: "Delay slot cannot be filled" }
    ],
    answer: "c",
    solution: `<code>I3</code> writes <code>R7</code> (used by BEQ) and <code>I1</code> writes <code>R5</code> (used by BEQ). Only <code>I2</code> is independent.`
  },
  {
    id: 8346, displayId: "Q46", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `2 delay slots after <code>BEQ R5, R7, X</code>:<pre class="code-block"><code>I1: ADD R2, R4, R3
I2: OR R5, R1, R2
I3: SUB R7, R5, R6
I4: BEQ R5, R7, X</code></pre>Which instruction(s) can safely fill the delay slots?`,
    options: [
      { key: "a", text: "1st and 2nd instruction" },
      { key: "b", text: "2nd and 3rd instruction" },
      { key: "c", text: "1st only" },
      { key: "d", text: "Delay slot cannot be filled" }
    ],
    answer: "d",
    solution: `I1→I2→I3→I4 forms a dependency chain, so none of I1, I2, I3 can be moved below the branch.`
  },
  {
    id: 8347, displayId: "Q47", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `2 delay slots after <code>I6: BEQ R6, R7, L1</code>:<pre class="code-block"><code>I1: L1: LOAD R1, 8(R2)
I2: ADD R3, R1, R8
I3: SUB R2, R1, R4
I4: STORE R7, 12(R2)
I5: ADD R6, R2, R5
I6: BEQ R6, R7, L1</code></pre>Which instructions fill the delay slots?`,
    options: [
      { key: "a", text: "I2 and I4" },
      { key: "b", text: "I3 and I4" },
      { key: "c", text: "I2 and I3" },
      { key: "d", text: "Delay slot cannot be filled" }
    ],
    answer: "a",
    solution: `Both <code>I2</code> and <code>I4</code> do not modify registers read by I5/I6 or needed on the branch.`
  },
  {
    id: 8348, displayId: "Q48", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `Register renaming solves the problem of:`,
    options: [
      { key: "a", text: "Name Dependence" },
      { key: "b", text: "Output Dependence" },
      { key: "c", text: "Anti-Dependence" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `WAR (anti) and WAW (output) are both <b>name dependencies</b> eliminated by register renaming.`
  },
  {
    id: 8349, displayId: "Q49", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MSQ", marks: 2,
    question: `Which of the following statements about pipelining is/are <b>incorrect</b>?`,
    options: [
      { key: "a", text: "Pipelining reduces the latency of a single instruction." },
      { key: "b", text: "Pipelining is invisible to the programmer." },
      { key: "c", text: "Stalling the pipeline is the only method to handle structural hazards." },
      { key: "d", text: "In pipeline, memory reference may cause data hazards." },
      { key: "e", text: "Bypassing and forwarding eliminates all data hazards." }
    ],
    answer: ["a", "c", "e"],
    solution: `(a) False (increases throughput, not single-instr latency). (c) False (extra hardware/separate caches help). (e) False (load-use still requires 1 stall).`
  },
  {
    id: 8350, displayId: "Q50", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline executes 50,000 instructions. 10% stall by 1 cycle, 15% by 2 cycles, 10% by 3 cycles. Total execution cycles? ________`,
    answer: "85004",
    solution: `Stalls $= 50000(0.1\\cdot1 + 0.15\\cdot2 + 0.1\\cdot3) = 50000(0.7) = 35000$. Total $= 4 + 50000 + 35000 = 85004$.`
  },
  {
    id: 8351, displayId: "Q51", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Balanced 8-stage pipeline (no register overhead). 30% of instructions incur 2 stall cycles. Speedup over non-pipelined? ________`,
    answer: "5",
    solution: `$\\text{CPI} = 1 + 0.3 \\times 2 = 1.6$. Speedup $= \\frac{8}{1.6} = 5$.`
  },
  {
    id: 8352, displayId: "Q52", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `0.5 GHz processor. Mix: 70% ALU (CPI 1), 1% control (CPI 2), 29% memory (CPI 2.7). Average instruction execution time (in ns, rounded to 3 decimal places)? ________`,
    answer: "3.006",
    solution: `CPI $= 0.7(1)+0.01(2)+0.29(2.7) = 1.503$. Clock period $= 2\\text{ ns}$. Time $= 1.503 \\times 2 = 3.006\\text{ ns}$.`
  },
  {
    id: 8353, displayId: "Q53", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `Program takes 100 s: 30% FP instructions, 10% multiply instructions. Speed up FP by 3× and multiply by 5×. Overall speedup (3 decimal places)? ________`,
    answer: "1.389",
    solution: `New time $= 60 + 30/3 + 10/5 = 60 + 10 + 2 = 72\\text{ s}$. Speedup $= 100/72 = 1.389$.`
  },
  {
    id: 8354, displayId: "Q54", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `FP is 10% of instructions with CPI = 9 (others CPI = 1). Faster FPU gives 5× speedup on FP. Overall speedup (3 decimal places)? ________`,
    answer: "1.667",
    solution: `Old CPI $= 0.1(9)+0.9(1)=1.8$. New CPI $= 0.1(1.8)+0.9(1)=1.08$. Speedup $= 1.8/1.08 = 1.667$.`
  },
  {
    id: 8355, displayId: "Q55", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Program of $10^9$ instructions, 2 GHz clock: 50% memory (CPI 4.0), 50% others (CPI 1.0). Overall average CPI? ________`,
    answer: "2.5",
    solution: `$0.5(4) + 0.5(1) = 2.5$.`
  },
  {
    id: 8356, displayId: "Q56", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Same program as Q55 ($10^9$ instr, 2 GHz, CPI 2.5). Total execution time (in seconds)? ________`,
    answer: "1.25",
    solution: `$2.5 \\times 0.5\\text{ ns} \\times 10^9 = 1.25\\text{ s}$.`
  },
  {
    id: 8357, displayId: "Q57", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `In Q55, if memory instructions are improved by a factor of 4, what speedup does the booklet report? ________`,
    answer: "2.5",
    solution: `Booklet key reports <b>2.5</b> (new CPI $= 1.0$, so $2.5 / 1.0 = 2.5$).`
  },
  {
    id: 8358, displayId: "Q58", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Non-pipelined: 5 GHz, CPI = 4. Upgraded to 5-stage pipeline: 2.5 GHz, CPI = 1 (no stalls). Speedup? ________`,
    answer: "2",
    solution: `$S = \\frac{4/5}{1/2.5} = \\frac{0.8}{0.4} = 2$.`
  },
  {
    id: 8359, displayId: "Q59", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline: 25% of instructions cause a 1-cycle stall. Forwarding eliminates 60% of stalls but increases clock cycle by 20%. Speedup from forwarding (2 decimal places)? ________`,
    answer: "0.95",
    solution: `Old $= 1.25p$. New $= (1 + 0.25\\cdot0.4)(1.2p) = 1.1(1.2p) = 1.32p$. Speedup $= 1.25/1.32 \\approx 0.95$.`
  },
  {
    id: 8360, displayId: "Q60", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Base CPI = 1, 2 branch delay slots, 20% branches, delay slots filled 50% of the time. Average CPI? ________`,
    answer: "1.2",
    solution: `$1 + 0.20 \\times 2 \\times 0.50 = 1.2$.`
  },
  {
    id: 8361, displayId: "Q61", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `100 dependent <code>LW</code> instructions on a 5-stage pipeline <b>without forwarding</b>. Average CPI? ________`,
    answer: "3.02",
    solution: `2 stalls between consecutive loads: total $= 4 + 100 + 2(99) = 302$ cycles. CPI $= 302/100 = 3.02$.`
  },
  {
    id: 8362, displayId: "Q62", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `Same 100 dependent <code>LW</code> instructions on a 5-stage pipeline <b>with forwarding</b>. Average CPI? ________`,
    answer: "2.03",
    solution: `1 load-use stall between consecutive loads: total $= 4 + 100 + 1(99) = 203$ cycles. CPI $= 203/100 = 2.03$.`
  },
  {
    id: 8363, displayId: "Q63", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `Mix: ALU 50% (1 cyc), Load 20% (5 cyc), Store 10% (1 cyc), Branch 20% (2 cyc). Which improves performance more?<br>(i) Branch prediction: branch cost → 1 cycle<br>(ii) Faster data memory: load cost → 3 cycles`,
    options: [
      { key: "a", text: "(i) improves more" },
      { key: "b", text: "(ii) improves more" },
      { key: "c", text: "Both improve equally" },
      { key: "d", text: "Neither improves" }
    ],
    answer: "b",
    solution: `CPI(i) $= 1.8$, CPI(ii) $= 1.6$ (lower is faster → <b>(ii)</b>).`
  },
  {
    id: 8364, displayId: "Q64", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `Branches = 25%, 80% predicted correctly.<br>• Machine A: 1.0 GHz, misprediction penalty = 5 cycles<br>• Machine B: 2.0 GHz, misprediction penalty = 20 cycles<br>Which is faster?`,
    options: [
      { key: "a", text: "Machine A is faster than Machine B" },
      { key: "b", text: "Machine B is faster than Machine A" },
      { key: "c", text: "Both are same" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `Time/instr: A $= (1 + 0.05\\times6)\\times1\\text{ ns} = 1.3\\text{ ns}$; B $= (1 + 0.05\\times21)\\times0.5\\text{ ns} = 1.025\\text{ ns}$. <b>B is faster</b>.`
  },
  {
    id: 8365, displayId: "Q65", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline with forwarding; branches resolved in 4th stage. Mix: 30% loads (40% dependent → 1 stall), 5% stores, 15% branches (30% not-taken, 70% taken → 3 stalls), 50% ALU. Expected CPI (3 decimals)? ________`,
    answer: "1.435",
    solution: `$1 + 0.30(0.40)(1) + 0.15(0.70)(3) = 1 + 0.12 + 0.315 = 1.435$.`
  },
  {
    id: 8366, displayId: "Q66", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline: conditional branches 15% (60% taken, resolved in 3rd stage), jumps 1% (resolved in 2nd stage). Speedup without branch hazards? ________`,
    answer: "1.19",
    solution: `CPI $= 1 + 0.15(0.6)(2) + 0.01(1) = 1.19$. Speedup $= 1.19 / 1 = 1.19$.`
  },
  {
    id: 8367, displayId: "Q67", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `7-stage pipeline: unconditional resolved end of cycle 3 (2 stalls), conditional resolved end of cycle 4 (3 stalls). 20% conditional (60% taken), 5% unconditional. CPI? ________`,
    answer: "1.46",
    solution: `$1 + 0.20(0.60)(3) + 0.05(2) = 1 + 0.36 + 0.10 = 1.46$.`
  },
  {
    id: 8368, displayId: "Q68", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `7-stage pipeline (IF, ID1, ID2, EX, M1, M2, WB). Target calculated in ID2, condition in EX. 30% conditional branches (80% taken). Speedup of predict-taken over predict-not-taken? ________`,
    answer: "1.04",
    solution: `Predict-taken CPI $= 1 + 0.3(0.8)(2) + 0.3(0.2)(3) = 1.66$. Predict-not-taken CPI $= 1 + 0.3(0.8)(3) = 1.72$. Ratio $= 1.72/1.66 = 1.036 \\approx 1.04$.`
  },
  {
    id: 8369, displayId: "Q69", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage non-pipelined 2 GHz CPU converted to 5-stage pipeline (+10% clock period). Unified cache causes 1-cycle stall on 30% of instructions. Speedup (1 decimal place)? ________`,
    answer: "3.5",
    solution: `$\\frac{5 \\times 0.5}{(1 + 0.3) \\times 0.55} = \\frac{2.5}{0.715} = 3.496 \\approx 3.5$.`
  },
  {
    id: 8370, displayId: "Q70", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `Old 5-stage pipeline: <code>1, 3, 2, 1, 0.75 ns</code> (EX=3rd stage, 2 stalls). New 8-stage pipeline splits ID→3×1ns, EX→2×1ns (EX2=6th stage, 5 stalls). 20% branches. Ratio $P/Q$ of old to new execution time? ________`,
    answer: "2.1",
    solution: `$P = (1 + 0.2\\times2)\\times3 = 4.2\\text{ ns}$. $Q = (1 + 0.2\\times5)\\times1 = 2.0\\text{ ns}$. $P/Q = 2.1$.`
  },
  {
    id: 8371, displayId: "Q71", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `1-bit dynamic branch predictor starts in <b>Not Taken</b> state. Pattern (24 instances): <code>1,1,1,1,0,0,0,1,1,1,1,0,0,0,1,1,1,1,0,0,0,1,1,1</code> (1=taken, 0=not taken). Accuracy (in %)? ________`,
    answer: "70.83",
    solution: `17 correct out of 24 predictions: $\\frac{17}{24} \\times 100 = 70.83\\%$.`
  },
  {
    id: 8372, displayId: "Q72", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `2-bit saturating dynamic branch predictor starts in <b>Strongly Not Taken</b> state for the same 24-branch pattern as Q71. What accuracy (%) is listed in the booklet? ________`,
    answer: "70.83",
    solution: `Booklet key lists <b>70.83%</b> (reusing the 1-bit table trace in the PDF solution).`
  }
];
