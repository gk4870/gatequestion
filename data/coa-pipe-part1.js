window.COA_PIPE1 = [
  {
    id: 8301, displayId: "Q1", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Functional units: <code>IF = 2 ns, ID = 2 ns, EX = 3 ns, MEM = 6 ns, WB = 2 ns</code>. For a single-cycle (non-pipelined) implementation, what is the cycle time (in ns)? ________`,
    answer: "15",
    solution: `$2 + 2 + 3 + 6 + 2 = 15\\text{ ns}$.`
  },
  {
    id: 8302, displayId: "Q2", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Using the same latencies as Q1 (<code>2, 2, 3, 6, 2 ns</code>), how long (in ns) does it take to execute a single instruction in the non-pipelined processor? ________`,
    answer: "15",
    solution: `$2 + 2 + 3 + 6 + 2 = 15\\text{ ns}$.`
  },
  {
    id: 8303, displayId: "Q3", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Using the same latencies as Q1, what is the cycle time (in ns) of the 5-stage pipelined processor? ________`,
    answer: "6",
    solution: `$\\max(2, 2, 3, 6, 2) = 6\\text{ ns}$.`
  },
  {
    id: 8304, displayId: "Q4", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Using the same latencies as Q1, how long (in ns) does it take to execute a single instruction in the 5-stage pipelined processor? ________`,
    answer: "30",
    solution: `$5 \\times 6 = 30\\text{ ns}$.`
  },
  {
    id: 8305, displayId: "Q5", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `Using the same 5-stage pipeline as Q3 (cycle time 6 ns), how long does it take to execute $N$ instructions?`,
    options: [
      { key: "a", text: "(6N) ns" },
      { key: "b", text: "(6 × 5 + (N - 1) × 6) ns" },
      { key: "c", text: "6 × (4 + N) ns" },
      { key: "d", text: "Both (b) & (c)" }
    ],
    answer: "d",
    solution: `$T = (k + N - 1) \\times t_p = (5 + N - 1) \\times 6 = 6(4 + N)\\text{ ns}$.`
  },
  {
    id: 8306, displayId: "Q6", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Using Q1–Q3, what is the speedup of the pipelined processor over the non-pipelined processor (large $N$)? ________`,
    answer: "2.5",
    solution: `$\\frac{15}{6} = 2.5$.`
  },
  {
    id: 8307, displayId: "Q7", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `5-stage latencies: <code>IF=300ps, ID=400ps, EX=350ps, MEM=550ps, WB=100ps</code>, register delay = <code>20ps/stage</code>. Non-pipelined cycle time and latency?`,
    options: [
      { key: "a", text: "550ps, 2750ps" },
      { key: "b", text: "570ps, 2850ps" },
      { key: "c", text: "1700ps, 1700ps" },
      { key: "d", text: "1800ps, 1800ps" }
    ],
    answer: "c",
    solution: `$300 + 400 + 350 + 550 + 100 = 1700\\text{ ps}$ (no pipeline registers in non-pipelined).`
  },
  {
    id: 8308, displayId: "Q8", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `Same latencies as Q7 (20ps register overhead/stage). Pipelined cycle time and single-instruction latency?`,
    options: [
      { key: "a", text: "550ps, 2750ps" },
      { key: "b", text: "570ps, 2850ps" },
      { key: "c", text: "550ps, 2850ps" },
      { key: "d", text: "1800ps, 1800ps" }
    ],
    answer: "b",
    solution: `Cycle time $= 550 + 20 = 570\\text{ ps}$. Latency $= 5 \\times 570 = 2850\\text{ ps}$.`
  },
  {
    id: 8309, displayId: "Q9", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `Same latencies as Q7. What is the throughput (in MIPS) of the non-pipelined and pipelined processors respectively?`,
    options: [
      { key: "a", text: "588.24, 1754.39" },
      { key: "b", text: "555.56, 1754.39" },
      { key: "c", text: "555.56, 1818.18" },
      { key: "d", text: "588.24, 1818.18" }
    ],
    answer: "a",
    solution: `Non-pipe: $10^6/1700 = 588.24$ MIPS. Pipe: $10^6/570 = 1754.39$ MIPS.`
  },
  {
    id: 8310, displayId: "Q10", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `Comparing time $T_1$ for a single instruction on a pipelined CPU with $T_2$ on an identical non-pipelined CPU:`,
    options: [
      { key: "a", text: "T1 ≥ T2" },
      { key: "b", text: "T1 ≤ T2" },
      { key: "c", text: "T1 < T2" },
      { key: "d", text: "T1 = T2 + fetch time" }
    ],
    answer: "a",
    solution: `Pipelining improves throughput, not single-instruction latency: $T_1 \\ge T_2$ (equality only if all stages are balanced and overhead = 0).`
  },
  {
    id: 8311, displayId: "Q11", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `A 100 MHz non-pipelined CPU is converted to a 5-stage pipeline with delays <code>1, 1.5, 4, 3, 0.5 ns</code>. Speedup for large $N$? ________`,
    answer: "2.5",
    solution: `$t_{np} = 10\\text{ ns}$, $t_p = \\max = 4\\text{ ns}$. Speedup $= 10/4 = 2.5$.`
  },
  {
    id: 8312, displayId: "Q12", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `100 MHz non-pipelined CPU converted to 5-stage pipeline with delays <code>2.5, 1.5, 2, 1.5, 2.5 ns</code> and latch delay <code>0.5 ns</code>. Speedup?`,
    options: [
      { key: "a", text: "4.5" },
      { key: "b", text: "4.0" },
      { key: "c", text: "3.33" },
      { key: "d", text: "3.0" }
    ],
    answer: "c",
    solution: `$t_{np} = 10\\text{ ns}$, $t_p = 2.5 + 0.5 = 3\\text{ ns}$. Speedup $= 10/3 = 3.33$.`
  },
  {
    id: 8313, displayId: "Q13", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `A 5-stage non-pipelined CPU has cycle time 5 times that of the pipelined CPU (phase time = 2 ns, no stalls). Speedup? ________`,
    answer: "5",
    solution: `$10/2 = 5$.`
  },
  {
    id: 8314, displayId: "Q14", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `A pipeline has speedup factor 5 and operates at 60% efficiency. How many stages are in the pipeline? ________`,
    answer: "8",
    solution: `$\\eta = \\frac{S}{k} \\implies k = \\frac{5}{0.6} = 8.33 \\approx 8$ stages.`
  },
  {
    id: 8315, displayId: "Q15", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Non-pipelined cycle time = 4 ns; 4-stage pipeline cycle time = 1 ns. Speedup for large $N$? ________`,
    answer: "4",
    solution: `$4/1 = 4$.`
  },
  {
    id: 8316, displayId: "Q16", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `5-stage pipeline delays: <code>2, 3, 1, 2, 3 ns</code>. Speedup for executing <b>50 instructions</b>?`,
    options: [
      { key: "a", text: "2.500" },
      { key: "b", text: "3.333" },
      { key: "c", text: "3.395" },
      { key: "d", text: "3.667" }
    ],
    answer: "c",
    solution: `Non-pipe $= 50 \\times 11 = 550\\text{ ns}$. Pipe $= (5 + 49) \\times 3 = 162\\text{ ns}$. Speedup $= 550/162 = 3.395$.`
  },
  {
    id: 8317, displayId: "Q17", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `4-stage pipeline delays: <code>2, 3, 4, 2 ns</code>. Speedup for <b>1000 instructions</b>? ________`,
    answer: "2.741",
    accept: ["2.741", "2.74"],
    solution: `Non-pipe $= 1000 \\times 11 = 11000\\text{ ns}$. Pipe $= (4 + 999) \\times 4 = 4012\\text{ ns}$. Speedup $= 11000/4012 = 2.741$.`
  },
  {
    id: 8318, displayId: "Q18", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `5-stage delays: <code>2, 3, 4, 5, 2 ns</code>. Maximum speedup for <b>20 instructions</b>?`,
    options: [
      { key: "a", text: "2.50" },
      { key: "b", text: "2.67" },
      { key: "c", text: "5.00" },
      { key: "d", text: "3.20" }
    ],
    answer: "b",
    solution: `Non-pipe $= 20 \\times 16 = 320\\text{ ns}$. Pipe $= (5 + 19) \\times 5 = 120\\text{ ns}$. Speedup $= 320/120 = 2.67$.`
  },
  {
    id: 8319, displayId: "Q19", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `Stage latencies: <code>IF=300ps, ID=400ps, EX=350ps, MEM=500ps, WB=100ps</code>. If you can split ONE stage into two equal halves, which should you split?`,
    options: [
      { key: "a", text: "Write back" },
      { key: "b", text: "Fetch" },
      { key: "c", text: "Decode" },
      { key: "d", text: "Memory" }
    ],
    answer: "d",
    solution: `Split the bottleneck stage (<b>Memory</b>, 500ps) to reduce cycle time to 400ps.`
  },
  {
    id: 8320, displayId: "Q20", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 2,
    question: `5-stage delays: <code>800, 400, 900, 400, 300 ns</code>. Replacing stage 3 (900 ns) with 3 stages (<code>550, 350, 350 ns</code>) changes throughput by:`,
    options: [
      { key: "a", text: "Increases by 12.5%" },
      { key: "b", text: "Decreases by 12.5%" },
      { key: "c", text: "Increases by 12.25%" },
      { key: "d", text: "Decreases by 12.25%" }
    ],
    answer: "a",
    solution: `New cycle time $= 800\\text{ ns}$ (was $900\\text{ ns}$). $\\frac{900 - 800}{800} \\times 100 = +12.5\\%$.`
  },
  {
    id: 8321, displayId: "Q21", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `4-stage delays: <code>800, 500, 400, 300 ps</code>. Replacing stage 1 with <code>600, 350 ps</code> increases throughput by what percent? ________%`,
    answer: "33.33",
    solution: `Cycle time drops from $800\\text{ ps}$ to $600\\text{ ps}$. Increase $= \\frac{800 - 600}{600} \\times 100 = 33.33\\%$.`
  },
  {
    id: 8322, displayId: "Q22", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `A machine takes 8 cycles/instruction with clock period 0.5 ns. What is the clock frequency (in GHz)? ________`,
    answer: "2",
    solution: `$f = 1 / 0.5\\text{ ns} = 2\\text{ GHz}$.`
  },
  {
    id: 8323, displayId: "Q23", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Same machine as Q22 (8 cycles/instr, 0.5 ns period). How many million instructions per second (MIPS) are executed? ________`,
    answer: "250",
    solution: `Time/instr $= 4\\text{ ns}$. Throughput $= 10^3 / 4 = 250\\text{ MIPS}$.`
  },
  {
    id: 8324, displayId: "Q24", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `A 500 MHz non-pipelined processor is converted to a balanced 10-stage pipeline. Maximum clock rate?`,
    options: [
      { key: "a", text: "0.5 GHz" },
      { key: "b", text: "500 GHz" },
      { key: "c", text: "5 GHz" },
      { key: "d", text: "50 GHz" }
    ],
    answer: "c",
    solution: `$0.5\\text{ GHz} \\times 10 = 5\\text{ GHz}$.`
  },
  {
    id: 8325, displayId: "Q25", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "MCQ", marks: 1,
    question: `A 1 GHz single-cycle CPU is converted to a balanced 10-stage pipeline. New clock rate?`,
    options: [
      { key: "a", text: "0.1 GHz" },
      { key: "b", text: "10 GHz" },
      { key: "c", text: "1000 GHz" },
      { key: "d", text: "100 GHz" }
    ],
    answer: "b",
    solution: `$1\\text{ GHz} \\times 10 = 10\\text{ GHz}$.`
  },
  {
    id: 8326, displayId: "Q26", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 1,
    question: `Non-pipelined: 2.5 GHz, CPI = 5. Upgraded to 5-stage pipeline: 2 GHz, CPI = 1 (no stalls). Speedup achieved? ________`,
    answer: "4",
    solution: `$S = \\frac{5 / 2.5}{1 / 2} = \\frac{2}{0.5} = 4$.`
  },
  {
    id: 8327, displayId: "Q27", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline (IF, ID, IE, MA, WB), 1 cycle/stage, no forwarding:<pre class="code-block"><code>Load R1, [1000]
Load R3, 5(R2)
MUL R4, R1, R6
DIV R5, R1, R6
SUB R6, R2, R7</code></pre>Clock cycles needed? ________`,
    answer: "10",
    solution: `Ideal = $5 + 4 = 9$. RAW hazard between I1 and I3 (R1) causes 1 stall cycle → <b>10</b> cycles.`
  },
  {
    id: 8328, displayId: "Q28", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline (no forwarding):<pre class="code-block"><code>Load R1, [1000]
Load R3, 5(R2)
MUL R4, R1, R3
DIV R5, R1, R4
SUB R6, R4, R5</code></pre>Clock cycles needed? ________`,
    answer: "15",
    solution: `RAW hazards at 1→3, 2→3, 3→4, 4→5 give 6 stall cycles total. $9 + 6 = 15$ cycles.`
  },
  {
    id: 8329, displayId: "Q29", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline (no forwarding):<pre class="code-block"><code>MOV R3, R7
LD R8, (R3)
ADD R3, R3, 4
LOAD R9, (R3)</code></pre>Clock cycles needed? ________`,
    answer: "12",
    solution: `RAW hazards between 1→2 and 3→4 add 4 stall cycles to the ideal 8 cycles → <b>12</b> cycles.`
  },
  {
    id: 8330, displayId: "Q30", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline (IF, ID, MA, WB = 1 cycle; EX: ADD/SUB = 1, MUL = 3, DIV = 6):<pre class="code-block"><code>I0: MUL R2, R0, R1
I1: DIV R5, R3, R4
I2: ADD R2, R5, R2
I3: SUB R5, R2, R6</code></pre>Total clock cycles needed? ________`,
    answer: "19",
    solution: `Tracing the pipeline table with RAW dependencies (I0→I2, I1→I2, I2→I3) gives <b>19</b> cycles.`
  },
  {
    id: 8331, displayId: "Q31", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `4-stage pipeline (IF, ID, WB = 1 cycle; EX: ADD/SUB = 1, MUL = 3, DIV = 5):<pre class="code-block"><code>I0: MUL R2, R0, R1
I1: DIV R5, R3, R4
I2: ADD R2, R5, R2
I3: SUB R5, R2, R6</code></pre>Total clock cycles needed? ________`,
    answer: "15",
    solution: `Tracing the 4-stage pipeline table gives <b>15</b> cycles.`
  },
  {
    id: 8332, displayId: "Q32", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage RISC pipeline (IF, ID, OF, WB = 1 cycle). For 100 instructions (no stalls): in PO stage, 30 take 3 cycles, 30 take 2 cycles, 40 take 1 cycle. Total cycles? ________`,
    answer: "194",
    solution: `$4 + 30(3) + 30(2) + 40(1) = 4 + 90 + 60 + 40 = 194\\text{ cycles}$.`
  },
  {
    id: 8333, displayId: "Q33", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline (with forwarding):<pre class="code-block"><code>I1: LOAD R2, 0(R1)
I2: LOAD R1, 40(R3)
I3: SUB R3, R1, R2
I4: ADD R3, R2, R2
I5: OR R4, R3, 0
I6: STORE R3, 50(R1)</code></pre>Clock cycles needed? ________`,
    answer: "11",
    solution: `Ideal = $5 + 5 = 10$. One load-use stall between I2 and I3 → <b>11</b> cycles.`
  },
  {
    id: 8334, displayId: "Q34", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `Same 6 instructions as Q33, <b>without forwarding</b>, but split-cycle register file (write first half, read second half). Clock cycles needed? ________`,
    answer: "14",
    solution: `Tracing stalls for 1→3, 2→3, 4→5 gives <b>14</b> cycles.`
  },
  {
    id: 8335, displayId: "Q35", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `5-stage pipeline (IF, ID, OF, WO = 1; PO: ADD/SUB=2, MUL=5, DIV=6), no forwarding, split-cycle register file:<pre class="code-block"><code>I0: MUL R2, R0, R1
I1: DIV R5, R3, R4
I2: ADD R2, R5, R2
I3: SUB R5, R2, R6</code></pre>Total clock cycles needed? ________`,
    answer: "21",
    solution: `Tracing the 5-stage pipeline table gives <b>21</b> cycles.`
  },
  {
    id: 8336, displayId: "Q36", subject: "Computer Organization & Architecture", topic: "Instruction Pipeline", type: "NAT", marks: 2,
    question: `2 GHz 4-stage pipeline (IF, ID, WB = 1; EX: ADD/SUB = 2, MUL = 5), no forwarding:<pre class="code-block"><code>ADD R2, R1, R0   // R2+R1→R0
MUL R0, R3, R4   // R0*R3→R4
SUB R4, R5, R6   // R4-R5→R6</code></pre>Time (in ns) to complete the instructions? ________`,
    answer: "7",
    solution: `14 clock cycles $\\times 0.5\\text{ ns/cycle} = 7\\text{ ns}$.`
  }
];
