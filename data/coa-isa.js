window.COA_ISA = [
  {
    id: 8201, displayId: "Q1", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Match each instruction to its addressing mode:<br>1. <code>MOV AL, 35H</code> · 2. <code>MOV AX, CX</code> · 3. <code>MOV AX, [BX]</code> · 4. <code>ADD AL, [0301]</code> · 5. <code>MOV AL, [BX+05]</code> · 6. <code>MOVL 12(R5), R3</code><br>(i) Direct · (ii) Base · (iii) Register · (iv) Register Indirect · (v) Immediate · (vi) Displacement`,
    options: [
      { key: "a", text: "1-v, 2-iii, 3-iv, 4-i, 5-ii, 6-vi" },
      { key: "b", text: "1-iii, 2-v, 3-iv, 4-i, 5-ii, 6-vi" },
      { key: "c", text: "1-v, 2-iii, 3-iv, 4-i, 5-vi, 6-ii" },
      { key: "d", text: "1-v, 2-iii, 3-i, 4-iv, 5-ii, 6-vi" }
    ],
    answer: "a",
    solution: `1→Immediate (v), 2→Register (iii), 3→Register Indirect (iv), 4→Direct (i), 5→Base (ii), 6→Displacement (vi).`
  },
  {
    id: 8202, displayId: "Q2", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Match List I with List II:<br>A. Immediate · B. Implied · C. Register · D. Direct<br>1. <code>LD A</code> · 2. <code>MOV R1, R2</code> · 3. <code>SUB A, #20</code> · 4. <code>PUSH</code>`,
    options: [
      { key: "a", text: "A–3, B–4, C–2, D–1" },
      { key: "b", text: "A–2, B–1, C–3, D–4" },
      { key: "c", text: "A–3, B–4, C–1, D–2" },
      { key: "d", text: "A–2, B–4, C–3, D–1" }
    ],
    answer: "a",
    solution: `A→3 (<code>#20</code>), B→4 (<code>PUSH</code> implies SP), C→2 (<code>R1, R2</code>), D→1 (<code>LD A</code>).`
  },
  {
    id: 8203, displayId: "Q3", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Match List I with List II:<br>S1: <code>ADD R1, R2, 100(R3)[R3]</code> · S2: <code>Add R4, 100(R1)</code> · S3: <code>Add R3, (R1+R2)</code> · S4: <code>Add R1, (R2)+</code><br>I. Displacement · II. Scaled · III. Index/base · IV. Auto increment`,
    options: [
      { key: "a", text: "S1–I, S2–II, S3–III, S4–IV" },
      { key: "b", text: "S1–II, S2–I, S3–III, S4–IV" },
      { key: "c", text: "S1–II, S2–II, S3–IV, S4–III" },
      { key: "d", text: "S1–I, S2–III, S3–II, S4–IV" }
    ],
    answer: "b",
    solution: `S1→Scaled (II), S2→Displacement (I), S3→Index/base (III), S4→Auto increment (IV).`
  },
  {
    id: 8204, displayId: "Q4", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `Given instruction <code>Load 1000</code>, register <code>R1 = 200</code>, and memory: <code>M[1000]=1400, M[1100]=400, M[1200]=1000, M[1300]=1100, M[1400]=1300</code>.<br>In <b>Immediate</b> addressing, the value loaded into the accumulator is ________.`,
    answer: "1000",
    solution: `In immediate addressing, the operand itself (<code>1000</code>) is loaded directly.`
  },
  {
    id: 8205, displayId: "Q5", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `Using the same memory/register table as Q4 (<code>Load 1000</code>), in <b>Direct</b> addressing, what value is loaded into the accumulator? ________`,
    answer: "1400",
    solution: `<code>M[1000] = 1400</code>.`
  },
  {
    id: 8206, displayId: "Q6", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `Using the same memory/register table as Q4 (<code>Load 1000</code>), in <b>Indirect</b> addressing, what value is loaded into the accumulator? ________`,
    answer: "1300",
    solution: `<code>M[M[1000]] = M[1400] = 1300</code>.`
  },
  {
    id: 8207, displayId: "Q7", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `Using the same memory/register table as Q4 (<code>Load 1000</code>, <code>R1 = 200</code>), in <b>Indexed</b> addressing, what value is loaded into the accumulator? ________`,
    answer: "1000",
    solution: `<code>M[1000 + R1] = M[1200] = 1000</code>.`
  },
  {
    id: 8208, displayId: "Q8", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `What is the <b>SOURCE</b> addressing mode for <code>ADD AX, [1000]</code> (<code>AX ← MEM[1000]</code>)?`,
    options: [
      { key: "a", text: "Register Direct" },
      { key: "b", text: "Immediate" },
      { key: "c", text: "Memory Direct" },
      { key: "d", text: "Register Indirect" }
    ],
    answer: "c",
    solution: `The source operand <code>[1000]</code> accesses memory location 1000 directly → <b>Memory Direct</b>.`
  },
  {
    id: 8209, displayId: "Q9", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `What is the <b>DESTINATION</b> addressing mode for <code>ADD AX, [1000]</code>?`,
    options: [
      { key: "a", text: "Register Direct" },
      { key: "b", text: "Immediate" },
      { key: "c", text: "Memory Direct" },
      { key: "d", text: "Register Indirect" }
    ],
    answer: "a",
    solution: `The destination operand is register <code>AX</code> → <b>Register Direct</b>.`
  },
  {
    id: 8210, displayId: "Q10", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Given <code>R1 = 40, R2 = 50, M[40] = 50, M[50] = 60, M[60] = 70</code>. What is in A after <code>Load A, m(R1)</code> (<code>A ← Mem[R1]</code>)?`,
    options: [
      { key: "a", text: "40" },
      { key: "b", text: "50" },
      { key: "c", text: "60" },
      { key: "d", text: "can't be determined" }
    ],
    answer: "b",
    solution: `<code>A = M[R1] = M[40] = 50</code>.`
  },
  {
    id: 8211, displayId: "Q11", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Same registers/memory as Q10 (<code>R1 = 40, R2 = 50, M[40] = 50, M[50] = 60</code>). What is in A after <code>A ← Mem[R2]</code>?`,
    options: [
      { key: "a", text: "40" },
      { key: "b", text: "50" },
      { key: "c", text: "60" },
      { key: "d", text: "can't be determined" }
    ],
    answer: "c",
    solution: `<code>A = M[R2] = M[50] = 60</code>. <i>(Note: printed instruction has typo <code>m[R1]</code> while comment specifies <code>Mem[R2]</code>.)</i>`
  },
  {
    id: 8212, displayId: "Q12", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Same setup as Q10. What is in A after <code>Loadi A, #40</code> (<code>A ← 40</code>)?`,
    options: [
      { key: "a", text: "40" },
      { key: "b", text: "50" },
      { key: "c", text: "60" },
      { key: "d", text: "can't be determined" }
    ],
    answer: "a",
    solution: `Immediate load places <code>40</code> directly into <code>A</code>.`
  },
  {
    id: 8213, displayId: "Q13", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `An 8-bit register initially holds <code>10010101</code>. Apply sequentially:<br>1. Arithmetic Shift-right (1 bit)<br>2. Logical Shift-left (1 bit)<br>3. Logical Shift-right (1 bit)<br>4. Circular Shift-left (1 bit)<br>5. Circular Shift-right (1 bit)<br>6. Arithmetic Shift-left (1 bit)<br>Final content (in binary, as per booklet key)? ________`,
    answer: "10010100",
    solution: `<code>10010101</code> →(ASR) <code>11001010</code> →(LSL) <code>10010100</code> →(LSR) <code>01001010</code> →(CSL) <code>10010100</code> →(CSR) <code>01001010</code> →(ASL) <code>10010100</code>.`
  },
  {
    id: 8214, displayId: "Q14", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Initial <code>AL = 01010101</code> (8-bit registers). Execute:<pre class="code-block"><code>MOV BL, AL
MOV CL, 3
SHL AL, CL
MOV CL, 2
SHL BL, CL
ADD AL, BL</code></pre>Final content of <code>AL</code> (in binary)?`,
    options: [
      { key: "a", text: "11111100" },
      { key: "b", text: "00000100" },
      { key: "c", text: "11111000" },
      { key: "d", text: "10101010" }
    ],
    answer: "a",
    solution: `<code>AL &lt;&lt; 3 = 10101000</code>, <code>BL &lt;&lt; 2 = 01010100</code>. Sum: <code>11111100</code>.`
  },
  {
    id: 8215, displayId: "Q15", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Execute sequentially:<pre class="code-block"><code>MOV R0, #0        // R0 ← 0
MOV R1, 100(R0)   // R1 ← Mem[R0 + 100]
ADD R1, 200(R0)   // R1 ← R1 + Mem[R0 + 200]
MOV 100(R0), R1   // Mem[100 + R0] ← R1</code></pre>If <code>M[100] = 35H</code> and <code>M[200] = A4H</code>, what is the final result?`,
    options: [
      { key: "a", text: "Memory location 100 contains value A4" },
      { key: "b", text: "Memory location 100 contains value DA" },
      { key: "c", text: "Memory location 100 contains value D9" },
      { key: "d", text: "Given data is insufficient" }
    ],
    answer: "c",
    solution: `<code>35H + A4H = D9H</code>, stored back at location <code>100</code>.`
  },
  {
    id: 8216, displayId: "Q16", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `A stack processor executes: <code>PUSH A, PUSH B, SUB, PUSH C, ADD, PUSH D, PUSH E, ADD, DIV, POP Y</code>.<br>Given <code>A=20, B=6, C=-4, D=6, E=4</code>, what is the final value in <code>Y</code>? ________`,
    answer: "1",
    solution: `<code>((20 - 6) + (-4)) / (6 + 4) = 10 / 10 = 1</code>.`
  },
  {
    id: 8217, displayId: "Q17", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Stack processor executes: <code>PUSH 100, PUSH 200, ADD, POP 300</code>. If <code>M[100] = 53H</code>, <code>M[200] = 4CH</code>, SP = <code>00FF</code>, what could the final result be?`,
    options: [
      { key: "a", text: "Memory location 300 contains the value 9F" },
      { key: "b", text: "Memory location 00FD contains the value 9F" },
      { key: "c", text: "Memory location 00FF contains a value 100" },
      { key: "d", text: "Memory location 00FE contains a value 200" }
    ],
    answer: "a",
    solution: `<code>53H + 4CH = 9FH</code>, popped into memory location <code>300</code>.`
  },
  {
    id: 8218, displayId: "Q18", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Consider:<pre class="code-block"><code>1. loop: SUBI R3, R1, #3   // R3 = R1 - 3
2.       BEQZ R3, label1
3.       ADDI R4, R4, #2   // R4 = R4 + 2
4. label1: ADDI R1, R1, #1 // R1 = R1 + 1
5.       BNE R1, R2, loop</code></pre>Initial: <code>R1 = 3, R2 = 6, R4 = 10</code>. Final contents of <code>R1</code>? ________`,
    answer: "6",
    solution: `The loop increments <code>R1</code> from <code>3 → 4 → 5 → 6</code>, terminating when <code>R1 == R2 == 6</code>.`
  },
  {
    id: 8219, displayId: "Q19", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In the code fragment from Q18, how many times is instruction <code>I3</code> (<code>ADDI R4, R4, #2</code>) executed? ________`,
    answer: "2",
    solution: `<code>I3</code> is skipped when <code>R1 = 3</code> (since <code>R3 = 0</code>), and executed when <code>R1 = 4</code> and <code>R1 = 5</code> → <b>2</b> times.`
  },
  {
    id: 8220, displayId: "Q20", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In the code fragment from Q18, how many times is instruction <code>I5</code> (<code>BNE R1, R2, loop</code>) executed? ________`,
    answer: "3",
    solution: `Executed at the end of all 3 iterations (<code>R1 = 4, 5, 6</code>) → <b>3</b> times.`
  },
  {
    id: 8221, displayId: "Q21", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In the code fragment from Q18, what is the final contents of register <code>R4</code>? ________`,
    answer: "14",
    solution: `Initial <code>R4 = 10</code>. <code>I3</code> adds 2 twice → $10 + 4 = 14$.`
  },
  {
    id: 8222, displayId: "Q22", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 2,
    question: `32-bit 2's complement values: <code>s1 = 0x00000005, s2 = 0x00000003, s3 = 0xFFFFFFFC</code>. After independent instructions:<br>1. <code>SLT s1, s1, s2</code> · 2. <code>SLT s2, s1, s3</code> · 3. <code>SLTU s3, s1, s2</code> · 4. <code>SLTU s4, s1, s3</code><br>What are the results in s1–s4?`,
    options: [
      { key: "a", text: "s1=0, s2=0, s3=0 and s4=1" },
      { key: "b", text: "s1=0, s2=0, s3=0 and s4=0" },
      { key: "c", text: "s1=0, s2=0, s3=1 and s4=0" },
      { key: "d", text: "s1=0, s2=1, s3=1 and s4=1" }
    ],
    answer: "a",
    solution: `Signed: $5&lt;3$ (0), $5&lt;-4$ (0). Unsigned: $5&lt;3$ (0), $5&lt;2^{32}-4$ (1).`
  },
  {
    id: 8223, displayId: "Q23", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `MIPS code (<code>t1=a, t2=b, t3=c, t4=d</code>):<pre class="code-block"><code>1. SLT t0, t1, t2
2. BEQ t0, 0, X
3. BNE t3, 0, X
4. ADDI t4, 0, 1
5. X: HALT</code></pre>Equivalent high-level code?`,
    options: [
      { key: "a", text: "if ((a<b) && (c==0)) d = 1;" },
      { key: "b", text: "if ((a<b) || (c==0)) d = 1;" },
      { key: "c", text: "if (a<b) d = 1;" },
      { key: "d", text: "none of the above" }
    ],
    answer: "a",
    solution: `Skips to <code>X</code> if <code>!(a&lt;b)</code> OR <code>(c!=0)</code>; sets <code>d=1</code> iff <code>(a&lt;b) &amp;&amp; (c==0)</code>.`
  },
  {
    id: 8224, displayId: "Q24", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "MCQ", marks: 1,
    question: `Machine code (<code>R2=p, R3=q</code>):<pre class="code-block"><code>1. MOV R1, #j
2. BEQZ R1, label
3. MOV R2, #0
4. JMP exit
5. label: MOV R2, R3
6. exit: HALT</code></pre>Equivalent high-level code?`,
    options: [
      { key: "a", text: "if (j >= 0) p = q; else p = 0;" },
      { key: "b", text: "if (j == 0) q = p; else q = 0;" },
      { key: "c", text: "if (j == 0) p = q; else p = 0;" },
      { key: "d", text: "if (j == 0) p = 0; else p = q;" }
    ],
    answer: "c",
    solution: `If <code>j == 0</code>, jumps to <code>label</code> (<code>p = q</code>); else executes <code>p = 0</code>.`
  },
  {
    id: 8225, displayId: "Q25", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Program:<pre class="code-block"><code>1. MOV R1, (1000)      // M[1000] = 100
2. MOV R2, (R3)        // R3 = 500
3. LOOP: ADD R2, R1
4. MOV (R3), R2
5. INC R3
6. DEC R1
7. BNZ LOOP
8. HALT</code></pre>All locations <code>500..600</code> initially contain <code>100</code>. After completion, content of memory location <code>599</code> is ________.`,
    answer: "5150",
    solution: `Accumulates $100 + (100 + 99 + \\dots + 1) = 100 + 5050 = 5150$.`
  },
  {
    id: 8226, displayId: "Q26", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In the program from Q25, what is the final content of memory location <code>600</code>? ________`,
    answer: "100",
    solution: `The loop runs 100 times (locations 500–599), leaving location <code>600</code> untouched at <code>100</code>.`
  },
  {
    id: 8227, displayId: "Q27", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In the program from Q25, how many times is an instruction executed in total? ________`,
    answer: "503",
    solution: `2 instructions before loop + $5 \\times 100$ loop instructions + 1 HALT $= 503$.`
  },
  {
    id: 8228, displayId: "Q28", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In the program from Q25, how many <b>data</b> memory references are made during execution? ________`,
    answer: "102",
    solution: `2 references outside the loop + 1 store per iteration ($100$) $= 102$.`
  },
  {
    id: 8229, displayId: "Q29", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `MIPS loop starts with <code>s0 = 0, s1 = 10</code>, loops while <code>s0 &lt; 10</code>, incrementing <code>s0</code> by 1 each iteration. What is the value of <code>s0</code> after execution? ________`,
    answer: "10",
    solution: `The loop exits when <code>s0</code> reaches <code>10</code>.`
  },
  {
    id: 8230, displayId: "Q30", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Program loaded at word address <code>1000</code> (16-bit word-addressable; Load/Store = 32-bit = 2 words, ALU/HALT = 16-bit = 1 word):<br><code>I1: LOAD (2w), I2: ADD (1w), I3: AND (1w), I4: ADD (1w), I5: LOAD (2w), I6: SUB (1w), I7: HALT (1w), I8: OR (1w), I9: ADD (2w)</code>.<br>If an interrupt occurs during <code>HALT</code>, what return address is pushed onto the stack? ________`,
    answer: "1009",
    solution: `Total words for <code>I1..I7</code> $= 2+1+1+1+2+1+1 = 9$. Next address $= 1000 + 9 = 1009$.`
  },
  {
    id: 8231, displayId: "Q31", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Same program <code>I1..I7</code> from Q30. Fetch/decode = 2 cycles/word. Execution cycles: Mem transfer = 3, ADD/SUB = 2, AND/OR = 1, HALT = 0. Total clock cycles to execute the program? ________`,
    answer: "31",
    solution: `Fetch/decode: $9 \\times 2 = 18$. Execute: $3+2+1+2+3+2+0 = 13$. Total $= 18 + 13 = 31$.`
  },
  {
    id: 8232, displayId: "Q32", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `<code>MOV R1, (3000)</code> (<code>M[3000]=10</code>), then loop 10 times executing <code>MOV R2, (R3)</code> and <code>MOV (R3), R2</code>, plus ALU/branch ops. Total data memory references? ________`,
    answer: "21",
    solution: `1 initial load + $10 \\times 2$ references inside the loop $= 21$.`
  },
  {
    id: 8233, displayId: "Q33", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In Q32, <code>R3 = 2000</code> and memory locations <code>2000..2010</code> contain <code>100</code>. After execution (10 iterations), what is in location <code>2010</code>? ________`,
    answer: "100",
    solution: `Only locations <code>2000..2009</code> are modified. Location <code>2010</code> stays <code>100</code>.`
  },
  {
    id: 8234, displayId: "Q34", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `40 distinct instructions, 24 GPRs, 32-bit fixed instruction format: <code>[opcode | reg1 | reg2 | immediate]</code>. Bits available for immediate operand? ________`,
    answer: "16",
    solution: `Opcode $= \\lceil \\log_2 40 \\rceil = 6$, each reg $= \\lceil \\log_2 24 \\rceil = 5$. Immediate $= 32 - (6+5+5) = 16$ bits.`
  },
  {
    id: 8235, displayId: "Q35", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `50 registers, 55 instructions, 2-address instruction (1 register + 1 memory operand), 64 KB byte-addressable memory. Minimum bits to encode an instruction? ________`,
    answer: "28",
    solution: `Opcode = 6 bits, reg = 6 bits, memory = 16 bits. Total $= 6 + 6 + 16 = 28$ bits.`
  },
  {
    id: 8236, displayId: "Q36", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `16-bit word instruction format with opcode + 1 address field; 200 distinct operations. Bits needed for opcode? ________`,
    answer: "8",
    solution: `$\\lceil \\log_2 200 \\rceil = 8$ bits.`
  },
  {
    id: 8237, displayId: "Q37", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In the 16-bit instruction from Q36 (8-bit opcode), how many bits are left for the address part? ________`,
    answer: "8",
    solution: `$16 - 8 = 8$ bits.`
  },
  {
    id: 8238, displayId: "Q38", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In Q37 (8-bit address, byte-addressable), what is the maximum allowable memory size (in bytes)? ________`,
    answer: "256",
    solution: `$2^8 = 256$ bytes.`
  },
  {
    id: 8239, displayId: "Q39", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `32-bit instruction <code>[OPCODE | DEST | SRC1 | SRC2]</code> with 242 opcodes and 64 registers. Minimum bits for opcode? ________`,
    answer: "8",
    solution: `$\\lceil \\log_2 242 \\rceil = 8$ bits.`
  },
  {
    id: 8240, displayId: "Q40", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `In Q39 (64 registers), if SRC1, SRC2, and DEST need $x, y, z$ bits respectively, what is $x + y + z$? ________`,
    answer: "18",
    solution: `$6 + 6 + 6 = 18$ bits.`
  },
  {
    id: 8241, displayId: "Q41", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `64 registers, 12 instructions, fields: opcode, 2 source regs, 1 dest reg, 12-bit immediate. Byte-aligned storage. Memory consumed (bytes) by a 100-instruction program? ________`,
    answer: "500",
    solution: `Bits $= 4 + 6 + 6 + 6 + 12 = 34$ bits → byte-aligned = 40 bits = 5 bytes/instr. $100 \\times 5 = 500$ bytes.`
  },
  {
    id: 8242, displayId: "Q42", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Expanding opcode: 16-bit instruction, 6-bit address field. Supports 2-address and 1-address instructions. If there are 8 two-address instructions, maximum 1-address instructions? ________`,
    answer: "512",
    solution: `Base opcodes $= 2^{16-12} = 16$. Remaining $= 16 - 8 = 8$. Max 1-address $= 8 \\times 2^6 = 512$.`
  },
  {
    id: 8243, displayId: "Q43", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `11-bit instruction, 4-bit address field, at least one each of 2-addr, 1-addr, and 0-addr instructions. Maximum 0-address instructions? ________`,
    answer: "1776",
    solution: `Reserve 1 two-addr, 1 one-addr. From 6 free 2-addr slots: $6 \\times 2^8 = 1536$; from 15 free 1-addr slots: $15 \\times 2^4 = 240$. Total $= 1536 + 240 = 1776$.`
  },
  {
    id: 8244, displayId: "Q44", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Same format as Q43 (11-bit instr, 4-bit addr). Maximum 1-address instructions? ________`,
    answer: "111",
    solution: `1 slot for 2-addr, 7 slots left for 1-addr ($7 \\times 16 = 112$), minus 1 reserved for 0-addr $= 111$.`
  },
  {
    id: 8245, displayId: "Q45", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 1,
    question: `Same format as Q43 (11-bit instr, 4-bit addr). Maximum 2-address instructions? ________`,
    answer: "7",
    solution: `$2^3 = 8$ total 2-addr slots; reserve 1 for 1-addr/0-addr → <b>7</b>.`
  },
  {
    id: 8246, displayId: "Q46", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Same format as Q43 (11-bit instr, 4-bit addr). Maximum total number of instructions supported? ________`,
    answer: "1778",
    solution: `$1 + 1 + 1776 = 1778$.`
  },
  {
    id: 8247, displayId: "Q47", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Machine with $x$-bit instructions and 8 registers (3 bits/reg): 4 two-reg instructions, 255 one-reg instructions, 16 zero-reg instructions. Minimum value of $x$? ________`,
    answer: "12",
    solution: `With 6-bit opcode ($x = 12$): 4 used for Class A, 31 full + 7 partial for Class B (255), remaining 1 partial + 1 full for Class C (16). Minimum $x = 12$.`
  },
  {
    id: 8248, displayId: "Q48", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `12-bit instruction, 4-bit address field, at least one each of 2-addr, 1-addr, and 0-addr. Maximum total instructions possible? ________`,
    answer: "3826",
    solution: `$1 + 1 + 15(16) + 14(256) = 2 + 240 + 3584 = 3826$.`
  },
  {
    id: 8249, displayId: "Q49", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `Same format as Q48 (12-bit instr, 4-bit addr). Minimum total instructions possible? ________`,
    answer: "46",
    solution: `15 two-addr + 15 one-addr + 16 zero-addr $= 46$.`
  },
  {
    id: 8250, displayId: "Q50", subject: "Computer Organization & Architecture", topic: "Instruction Set Architecture", type: "NAT", marks: 2,
    question: `4-byte instructions, PC-relative branching relative to the <b>next</b> instruction. Sequence: <code>i, i+1, i+2, i+3, i+4: BEQZ R1, Offset</code>. If the target is instruction <code>i</code>, what is the decimal value of Offset? ________`,
    answer: "-20",
    solution: `Next instruction after <code>i+4</code> is <code>i+5</code> at $X + 20$. Offset $= X - (X + 20) = -20$.`
  }
];
