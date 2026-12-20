window.DL_SEQ = [
  {
    id: 11165, displayId: "Q1", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `Match the following state diagrams to the 4 flip-flops: JK flip-flop, D flip-flop, SR flip-flop, and T flip-flop. Don't-care value is indicated by "x".<pre class="code-block"><code>(a) 0 --0--&gt; 0,  0 --1--&gt; 1,  1 --1--&gt; 1,  1 --0--&gt; 0
(b) 0 --0x-&gt; 0,  0 --10-&gt; 1,  1 --x0-&gt; 1,  1 --01-&gt; 0
(c) 0 --0--&gt; 0,  0 --1--&gt; 1,  1 --0--&gt; 1,  1 --1--&gt; 0
(d) 0 --0x-&gt; 0,  0 --1x-&gt; 1,  1 --x0-&gt; 1,  1 --x1-&gt; 0</code></pre>`,
    options: [
      { key: "a", text: "(a) T Flip-Flop, (b) JK Flip-Flop, (c) D Flip-Flop, (d) SR Flip-Flop" },
      { key: "b", text: "(a) D Flip-Flop, (b) JK Flip-Flop, (c) T Flip-Flop, (d) SR Flip-Flop" },
      { key: "c", text: "(a) D Flip-Flop, (b) SR Flip-Flop, (c) T Flip-Flop, (d) JK Flip-Flop" },
      { key: "d", text: "(a) D Flip-Flop, (b) JK Flip-Flop, (c) SR Flip-Flop, (d) T Flip-Flop" }
    ],
    answer: "c",
    solution: `&bull; (a) $Q_{n+1} = D$: input $0$ always goes to state $0$, input $1$ always goes to state $1$ &rarr; <strong>D Flip-Flop</strong>.<br>&bull; (b) Excitation for SR flip-flop ($S, R$): $0\\to 0$ is $0x$, $0\\to 1$ is $10$, $1\\to 0$ is $01$, $1\\to 1$ is $x0$ &rarr; <strong>SR Flip-Flop</strong>.<br>&bull; (c) $Q_{n+1} = T \\oplus Q_n$: input $0$ holds state, input $1$ toggles state &rarr; <strong>T Flip-Flop</strong>.<br>&bull; (d) Excitation for JK flip-flop ($J, K$): $0\\to 0$ is $0x$, $0\\to 1$ is $1x$, $1\\to 0$ is $x1$, $1\\to 1$ is $x0$ &rarr; <strong>JK Flip-Flop</strong>.<br>Hence option (c) is correct.`
  },
  {
    id: 11166, displayId: "Q2", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `Consider the following synchronous sequential circuit with a T flip-flop ($A$) and a D flip-flop ($B$):<pre class="code-block"><code>T = (A' + B)'   (A' fed to OR gate with B, then inverted)
D = A' + B
Clock connected to both flip-flops.</code></pre>Assuming initial state $AB = 00$, what is the output $AB$ of the circuit after two clock cycles?`,
    options: [
      { key: "a", text: "00" },
      { key: "b", text: "01" },
      { key: "c", text: "10" },
      { key: "d", text: "11" }
    ],
    answer: "b",
    solution: `Next-state equations:<br>$A^+ = T \\oplus A = \\overline{\\bar{A} + B} \\oplus A = A\\bar{B} \\oplus A = A\\bar{B}\\cdot \\bar{A} + A\\cdot (\\bar{A} + B) = AB$.<br>$B^+ = D = \\bar{A} + B$.<br>Tracing from $AB = 00$:<br>&bull; After 1st clock: $A^+ = 0\\cdot 0 = 0$, $B^+ = 1 + 0 = 1 \\implies 01$.<br>&bull; After 2nd clock: $A^+ = 0\\cdot 1 = 0$, $B^+ = 1 + 1 = 1 \\implies 01$.<br>Answer is (b) $01$.`
  },
  {
    id: 11167, displayId: "Q3", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `Four positive-edge-triggered T flip-flops are connected with all T inputs tied to $1$ ($T_3 = T_2 = T_1 = T_0 = 1$):<pre class="code-block"><code>CLK -&gt; T3 (Q3)    Q3 -&gt; CLK of T2 (Q2)    [Note: Q3' not used]
CLK -&gt; T1 (Q1)    Q1' -&gt; CLK of T0 (Q0)</code></pre>(That is, $T_3$ and $T_1$ are clocked directly by CLK; $T_2$ triggers when $Q_3$ falls from $1$ to $0$; $T_0$ triggers when $Q_1$ rises from $0$ to $1$.)<br>If the current state is $Q_3Q_2Q_1Q_0 = 0101$, then after the next positive edge of CLK, the new state $Q_3Q_2Q_1Q_0$ will be:`,
    options: [
      { key: "a", text: "0110" },
      { key: "b", text: "1111" },
      { key: "c", text: "1011" },
      { key: "d", text: "1110" }
    ],
    answer: "d",
    solution: `Starting from $Q_3Q_2Q_1Q_0 = 0101$:<br>&bull; On the positive edge of CLK, $T_3 = 1$ toggles $Q_3: 0 \\to 1$. Since $Q_3$ rose ($0 \\to 1$) rather than falling ($1 \\to 0$), $Q_2$ does NOT change ($Q_2 = 1$).<br>&bull; Simultaneously, $T_1 = 1$ toggles $Q_1: 0 \\to 1$. Since $Q_1$ rose from $0 \\to 1$, it triggers $T_0$, toggling $Q_0: 1 \\to 0$.<br>New state: $Q_3Q_2Q_1Q_0 = 1110$. Answer is (d).`
  },
  {
    id: 11168, displayId: "Q4", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 2,
    question: `Consider the following synchronous MOD-$N$ counter circuit made of three D flip-flops:<pre class="code-block"><code>D2 = Q0 XOR Q1
D1 = Q2
D0 = Q1</code></pre>If the initial state of the circuit is $Q_2Q_1Q_0 = 100$, then the value of $N$ is ________.`,
    answer: "7",
    solution: `Trace the states from $100$:<br><pre class="code-block"><code>Q2 Q1 Q0 -&gt; Q2+ Q1+ Q0+
 1  0  0 -&gt;  0   1   0
 0  1  0 -&gt;  1   0   1
 1  0  1 -&gt;  1   1   0
 1  1  0 -&gt;  1   1   1
 1  1  1 -&gt;  0   1   1
 0  1  1 -&gt;  0   0   1
 0  0  1 -&gt;  1   0   0</code></pre>It cycles through $7$ distinct states (all states except $000$), so $N = 7$.`
  },
  {
    id: 11169, displayId: "Q5", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `What is the appropriate output sequence of the negative edge-triggered D flip-flop shown in the PDF timing diagram, assuming that the initial state is $0$ (setup time = 0, hold time = cycle time)?<br>At the 6 negative clock edges, the input $D$ takes the values: $0, 0, 1, 1, 0, 1$.`,
    options: [
      { key: "a", text: "001111" },
      { key: "b", text: "000110" },
      { key: "c", text: "100101" },
      { key: "d", text: "001101" }
    ],
    answer: "d",
    solution: `A negative edge-triggered D flip-flop captures the value of $D$ at each falling edge of CLK. Reading the sampled values of $D$ at the 6 negative clock edges from the PDF waveform gives $001101$. Answer is (d).`
  },
  {
    id: 11170, displayId: "Q6", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `What is the appropriate output sequence of the positive edge-triggered T flip-flop shown in the PDF timing diagram, assuming that the initial state is $0$ (setup time = 0, hold time = cycle time)?<br>At the 5 positive clock edges, the input $T$ samples produce output transitions yielding $0, 1, 0, 1, 0$.`,
    options: [
      { key: "a", text: "01011" },
      { key: "b", text: "10011" },
      { key: "c", text: "000000" },
      { key: "d", text: "None" }
    ],
    answer: "d",
    solution: `The T flip-flop toggles its state whenever $T = 1$ at the active clock edge and holds when $T = 0$. The resulting output sequence from the PDF waveform is $01010$, which is not among options (a)–(c). Hence answer is (d) None.`
  },
  {
    id: 11171, displayId: "Q7", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `Consider a counter circuit in which D flip-flops are connected in series and the output $Q$ of the last D flip-flop is connected to the $D$ input of the first flip-flop. The counter is:`,
    options: [
      { key: "a", text: "Ring counter" },
      { key: "b", text: "Johnson counter" },
      { key: "c", text: "Straight counter" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `When the uncomplemented output $Q$ of the last flip-flop in a shift register is fed back to the $D$ input of the first flip-flop, it forms a <strong>Ring counter</strong> (an $n$-bit ring counter has $n$ states).`
  },
  {
    id: 11172, displayId: "Q8", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `Consider a counter circuit in which D flip-flops are connected in series and the complement of the output ($Q'$) of the last D flip-flop is fed back to the $D$ input of the first flip-flop. The counter is:`,
    options: [
      { key: "a", text: "Ring counter" },
      { key: "b", text: "Johnson counter" },
      { key: "c", text: "Straight counter" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Feeding back the complemented output $\\bar{Q}$ of the last flip-flop to the $D$ input of the first flip-flop forms a <strong>Johnson counter</strong> (twisted ring counter), which has $2n$ states for $n$ flip-flops.`
  },
  {
    id: 11173, displayId: "Q9", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 1,
    question: `How many states does a 3-bit ring counter have? ________`,
    answer: "3",
    solution: `An $n$-bit ring counter has $n$ states. For $n = 3$, the number of states is $3$.`
  },
  {
    id: 11174, displayId: "Q10", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 1,
    question: `How many states does a 3-bit Johnson counter have? ________`,
    answer: "6",
    solution: `An $n$-bit Johnson counter has $2n$ states. For $n = 3$, the number of states is $2 \\times 3 = 6$.`
  },
  {
    id: 11175, displayId: "Q11", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 1,
    question: `How many unused states does a 3-bit Johnson counter have? ________`,
    answer: "2",
    solution: `Total possible states $= 2^n$. Used states in a Johnson counter $= 2n$.<br>Unused states $= 2^n - 2n = 2^3 - 2(3) = 8 - 6 = 2$.`
  },
  {
    id: 11176, displayId: "Q12", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `Which of the following is the correct state transition cycle for a 4-bit Johnson counter ($Q_0Q_1Q_2Q_3$ with $D_0 = Q_3'$)?`,
    options: [
      { key: "a", text: "$0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$" },
      { key: "b", text: "$0000 \\to 1000 \\to 1110 \\to 1111 \\to 1100 \\to 0001 \\to 0011 \\to 0111 \\to 0000$" },
      { key: "c", text: "$0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001$ (arrows reversed)" },
      { key: "d", text: "$0000 \\to 1100 \\to 0111 \\to 1111 \\to 1110 \\to 1000 \\to 0011 \\to 0001 \\to 0000$" }
    ],
    answer: "a",
    solution: `With $D_0 = \\bar{Q}_3$ and right shift $Q_0 \\to Q_1 \\to Q_2 \\to Q_3$:<br>$0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001 \\to 0000$.<br>This matches diagram (A).`
  },
  {
    id: 11177, displayId: "Q13", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `The content of a 4-bit shift register is initially $1101$. It is shifted to the left six times with the serial input being $101101$. What is the content of the register at the end?`,
    options: [
      { key: "a", text: "0110" },
      { key: "b", text: "1011" },
      { key: "c", text: "1101" },
      { key: "d", text: "None" }
    ],
    answer: "c",
    solution: `Shifting left 6 times washes out all 4 initial bits and the first 2 serial input bits, leaving the last 4 serial input bits.<br>If the serial input bits are fed in order from left to right ($1, 0, 1, 1, 0, 1$):<br>After 1st: $1011$, 2nd: $0110$, 3rd: $1101$, 4th: $1011$, 5th: $0110$, 6th: $1101$.<br>Final content $= 1101$. Answer is (c).`
  },
  {
    id: 11178, displayId: "Q14", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 2,
    question: `Consider the following mod-$N$ counter circuit made of three JK flip-flops with all $J = K = 1$:<pre class="code-block"><code>CLK -&gt; FF0 (Q0) [positive-edge triggered]
Q0  -&gt; [NOT] -&gt; CLK of FF1 (Q1) [positive-edge, i.e., triggers on Q0 falling]
Q1  -&gt; CLK of FF2 (Q2)          [positive-edge, i.e., triggers on Q1 rising]</code></pre>The value of $N$ is ________.`,
    answer: "8",
    solution: `In this asynchronous (ripple) counter, $Q_0$ toggles on every CLK edge; $Q_1$ toggles when $Q_0$ falls ($1 \\to 0$); $Q_2$ toggles when $Q_1$ rises ($0 \\to 1$).<br>Wait: tracing carefully with $Q_0$ falling triggering $Q_1$ and $Q_1$ rising triggering $Q_2$, the counter visits all $8$ states ($000 \\to 100 \\to 011 \\to 111 \\to 001 \\to 101 \\to 010 \\to 110 \\to 000$ in $Q_0Q_1Q_2$ order) before repeating. Thus it is a mod-$8$ counter, $N = 8$.`
  },
  {
    id: 11179, displayId: "Q15", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 2,
    question: `Consider the following synchronous counter circuit:<pre class="code-block"><code>T2 = 1          (FF2 output Q2)
D1 = Q2'        (FF1 output Q1)
J0 = K0 = Q1    (FF0 output Q0)</code></pre>After how many clock pulses (states) will you get the state $111$ ($Q_2Q_1Q_0$) starting from initial state $000$? ________`,
    answer: "3",
    solution: `Next-state equations: $Q_2^+ = \\bar{Q}_2$, $Q_1^+ = \\bar{Q}_2$, $Q_0^+ = Q_1 \\oplus Q_0$.<br><pre class="code-block"><code>Pulse | Q2 Q1 Q0
  0   |  0  0  0
  1   |  1  1  0
  2   |  0  0  1
  3   |  1  1  1</code></pre>State $111$ is reached after <strong>3</strong> clock pulses.`
  },
  {
    id: 11180, displayId: "Q16", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 1,
    question: `Consider a JK flip-flop where $J = X$ and $K = X'$? No — in the PDF figure, $X$ is connected to $J$ directly and through a wire (bubble/inverter? No, $X$ goes to $J$ and through a node to $K$ directly, acting as a T flip-flop).<br>For what value of $X$ will you get the complement of the previous state as the next state? ________`,
    answer: "1",
    solution: `For a JK flip-flop with $J = K = X$, the next state is the complement of the previous state ($Q_{n+1} = \\bar{Q}_n$, toggle mode) when $J = K = 1$, i.e., $X = 1$.`
  },
  {
    id: 11181, displayId: "Q17", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `For the synchronous circuit below, which of the following is the valid transition sequence for $(Q_2, Q_1, Q_0)$?<pre class="code-block"><code>D0 = Q1' * (Q2 + Q0')
J1 = K1 = Q0 + Q1
J2 = K2 = Q1</code></pre>`,
    options: [
      { key: "a", text: "$0 \\to 1 \\to 2 \\to 4 \\to 5 \\to 7 \\to 0$" },
      { key: "b", text: "$0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 0$" },
      { key: "c", text: "$0 \\to 1 \\to 2 \\to 4 \\to 7 \\to 5 \\to 0$" },
      { key: "d", text: "$0 \\to 4 \\to 2 \\to 1 \\to 5 \\to 7 \\to 0$" }
    ],
    answer: "a",
    solution: `Evaluate the next state $(Q_2^+, Q_1^+, Q_0^+)$:<br>&bull; $000\\,(0)$: $D_0=1, J_1K_1=00, J_2K_2=00 \\implies 001\\,(1)$<br>&bull; $001\\,(1)$: $D_0=0, J_1K_1=11, J_2K_2=00 \\implies 010\\,(2)$<br>&bull; $010\\,(2)$: $D_0=0, J_1K_1=11, J_2K_2=11 \\implies 100\\,(4)$<br>&bull; $100\\,(4)$: $D_0=1, J_1K_1=00, J_2K_2=00 \\implies 101\\,(5)$<br>&bull; $101\\,(5)$: $D_0=1, J_1K_1=11, J_2K_2=00 \\implies 111\\,(7)$<br>&bull; $111\\,(7)$: $D_0=0, J_1K_1=11, J_2K_2=11 \\implies 000\\,(0)$<br>Sequence: $0 \\to 1 \\to 2 \\to 4 \\to 5 \\to 7 \\to 0$. Answer is (a).`
  },
  {
    id: 11182, displayId: "Q18", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `If the present state $(ABC)$ is $110$, and the input $X = 0$, what will be the next state if the JK flip-flop input functions are:<pre class="code-block"><code>JA = B'X           KA = 1
JB = A + C'X'      KB = XC' + CX'
JC = AX + A'B'X'   KC = X</code></pre>`,
    options: [
      { key: "a", text: "111" },
      { key: "b", text: "001" },
      { key: "c", text: "010" },
      { key: "d", text: "011" }
    ],
    answer: "c",
    solution: `With $A = 1, B = 1, C = 0, X = 0$:<br>&bull; $J_A = 0\\cdot 0 = 0$, $K_A = 1 \\implies$ Reset: $A^+ = 0$.<br>&bull; $J_B = 1 + 1\\cdot 1 = 1$, $K_B = 0\\cdot 1 + 0\\cdot 1 = 0 \\implies$ Set: $B^+ = 1$.<br>&bull; $J_C = 1\\cdot 0 + 0\\cdot 0\\cdot 1 = 0$, $K_C = 0 \\implies$ Hold: $C^+ = 0$.<br>Next state $(A^+B^+C^+) = 010$. Answer is (c).`
  },
  {
    id: 11183, displayId: "Q19", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `A sequential circuit with two D flip-flops $A$ and $B$, and one input $X$ is specified by the following input equations:<br>$D_A = AX + BX$<br>$D_B = A'X$<br>What are the next states of the flip-flops $A$ and $B$ if the present state $(A, B)$ and input $X$ equal $001$ and $110$, respectively?`,
    options: [
      { key: "a", text: "11, 00" },
      { key: "b", text: "10, 00" },
      { key: "c", text: "00, 10" },
      { key: "d", text: "01, 00" }
    ],
    answer: "d",
    solution: `&bull; For $ABX = 001$: $D_A = 0(1) + 0(1) = 0$, $D_B = 1(1) = 1 \\implies A^+B^+ = 01$.<br>&bull; For $ABX = 110$: $D_A = 1(0) + 1(0) = 0$, $D_B = 0(0) = 0 \\implies A^+B^+ = 00$.<br>Answer is (d) $01, 00$.`
  },
  {
    id: 11184, displayId: "Q20", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `In a JK flip-flop we have $J = 1$ and $K = Q$. Assuming the flip-flop was initially cleared ($Q = 0$) and then clocked for five pulses, the sequence at the $Q$ output will be:`,
    options: [
      { key: "a", text: "1,0,0,0,0" },
      { key: "b", text: "1,0,0,1,0" },
      { key: "c", text: "1,1,0,0,1" },
      { key: "d", text: "1,0,1,0,1" }
    ],
    answer: "d",
    solution: `Characteristic equation: $Q_{n+1} = J\\bar{Q}_n + \\bar{K}Q_n = 1\\cdot\\bar{Q}_n + \\bar{Q}_n Q_n = \\bar{Q}_n$.<br>The flip-flop toggles on every clock pulse. Starting from $Q = 0$, the next 5 outputs are $1, 0, 1, 0, 1$. Answer is (d).`
  },
  {
    id: 11185, displayId: "Q21", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `Two D flip-flops are to be connected as a synchronous counter that goes through the following $Q_0Q_1$ sequence:<br>$00 \\to 10 \\to 11 \\to 01 \\to 00 \\to \\cdots$<br>The inputs $D_0, D_1$ respectively should be connected as:`,
    options: [
      { key: "a", text: "$\\bar{Q}_1$ and $Q_0$" },
      { key: "b", text: "$Q_0$ and $\\bar{Q}_1$" },
      { key: "c", text: "$\\bar{Q}_1 Q_0$ and $\\bar{Q}_0 Q_1$" },
      { key: "d", text: "$\\bar{Q}_1 \\bar{Q}_0$ and $Q_1 Q_0$" }
    ],
    answer: "a",
    solution: `State table:<pre class="code-block"><code>Q0 Q1 | Q0+(D0) Q1+(D1)
 0  0 |    1       0
 1  0 |    1       1
 1  1 |    0       1
 0  1 |    0       0</code></pre>Directly from the table: $D_0 = Q_0^+ = \\bar{Q}_1$ and $D_1 = Q_1^+ = Q_0$. Answer is (a).`
  },
  {
    id: 11186, displayId: "Q22", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `Two D flip-flops are connected as a synchronous counter that goes through the following $Q_BQ_A$ sequence:<br>$00 \\to 11 \\to 01 \\to 10 \\to 00$<br>The combinations for the inputs $D_A$ and $D_B$ are:`,
    options: [
      { key: "a", text: "$D_A = Q_B;\\ D_B = Q_A$" },
      { key: "b", text: "$D_A = \\bar{Q}_A;\\ D_B = \\bar{Q}_B$" },
      { key: "c", text: "$D_A = Q_A\\bar{Q}_B + \\bar{Q}_A Q_B;\\ D_B = \\bar{Q}_A$" },
      { key: "d", text: "$D_A = Q_A Q_B + \\bar{Q}_A\\bar{Q}_B;\\ D_B = \\bar{Q}_B$" }
    ],
    answer: "d",
    solution: `State table:<pre class="code-block"><code>QB QA | DB DA
 0  0 |  1  1
 1  1 |  0  1
 0  1 |  1  0
 1  0 |  0  0</code></pre>From the table:<br>&bull; $D_B = 1$ when $Q_B = 0$, so $D_B = \\bar{Q}_B$.<br>&bull; $D_A = 1$ for $(0,0)$ and $(1,1)$, so $D_A = \\bar{Q}_A\\bar{Q}_B + Q_A Q_B$.<br>Answer is (d).`
  },
  {
    id: 11187, displayId: "Q23", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `The next-state table of a 2-bit saturating up-counter is given below:<pre class="code-block"><code>Q1 Q0 | Q1+ Q0+
 0  0 |  0   1
 0  1 |  1   0
 1  0 |  1   1
 1  1 |  1   1</code></pre>The counter is built as a synchronous sequential circuit using T flip-flops. The expressions for $T_1$ and $T_0$ respectively are:`,
    options: [
      { key: "a", text: "$T_1 = Q_1 Q_0$, $T_0 = \\bar{Q}_1 \\bar{Q}_0$" },
      { key: "b", text: "$T_1 = \\bar{Q}_1 Q_0$, $T_0 = \\bar{Q}_1 + \\bar{Q}_0$" },
      { key: "c", text: "$T_1 = Q_1 + Q_0$, $T_0 = Q_1 + \\bar{Q}_0$" },
      { key: "d", text: "$T_1 = Q_1 Q_0$, $T_0 = \\bar{Q}_1 + \\bar{Q}_0$" }
    ],
    answer: "b",
    solution: `Using $T = Q \\oplus Q^+$:<pre class="code-block"><code>Q1 Q0 | Q1+ Q0+ | T1 T0
 0  0 |  0   1  |  0  1
 0  1 |  1   0  |  1  1
 1  0 |  1   1  |  0  1
 1  1 |  1   1  |  0  0</code></pre>&bull; $T_1 = \\bar{Q}_1 Q_0$ (only $1$ at $01$).<br>&bull; $T_0 = \\overline{Q_1 Q_0} = \\bar{Q}_1 + \\bar{Q}_0$ ($0$ only at $11$).<br>Answer is (b).`
  },
  {
    id: 11188, displayId: "Q24", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 2,
    question: `Consider a synchronous circuit involving three D-type flip-flops ($P, Q, R$):<pre class="code-block"><code>D2 (for P) = R
D1 (for Q) = (P + R)'   (NOR gate)
D0 (for R) = Q * R'     (AND gate)</code></pre>If all the flip-flops are reset to $0$ at power-on ($PQR = 000$), what is the total number of distinct outputs (states) represented by $PQR$ generated by the counter? ________`,
    answer: "4",
    solution: `Trace the states from $PQR = 000$:<br><pre class="code-block"><code>P Q R | D2=R | D1=(P+R)' | D0=Q*R'
0 0 0 |  0   |     1     |    0
0 1 0 |  0   |     1     |    1
0 1 1 |  1   |     0     |    0
1 0 0 |  0   |     0     |    0</code></pre>After $100$, the counter returns to $000$. Thus $PQR$ generates <strong>4</strong> distinct states: $000, 010, 011, 100$.`
  },
  {
    id: 11189, displayId: "Q25", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 2,
    question: `Consider a synchronous sequential circuit with three flip-flops (JK flip-flop $A$, D flip-flop $B$, JK flip-flop $C$) whose inputs are:<br>$J_A = \\bar{Q}_C$, $K_A = Q_C$<br>$D_B = Q_A$<br>$J_C = Q_B$, $K_C = \\bar{Q}_B$<br>If initially $ABC = 000$, then after how many clock pulses will the circuit reach its initial state again? ________`,
    answer: "6",
    solution: `Notice $A^+ = \\bar{C}$ (since $J_A = \\bar{C}, K_A = C$), $B^+ = A$, and $C^+ = B$ — this is a 3-bit Johnson counter!<br>Trace from $ABC = 000$:<br>$000 \\to 100 \\to 110 \\to 111 \\to 011 \\to 001 \\to 000$.<br>It returns to $000$ after <strong>6</strong> clock pulses.`
  },
  {
    id: 11190, displayId: "Q26", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `For the synchronous circuit with two D flip-flops below, which of the following is the valid transition sequence for $(Q_0Q_1)$?<pre class="code-block"><code>D0 = Q0 + Q1
D1 = Q0'</code></pre>`,
    options: [
      { key: "a", text: "$00 \\to 01 \\to 11 \\to 00$" },
      { key: "b", text: "$00 \\to 10 \\to 11 \\to 00$" },
      { key: "c", text: "$00 \\to 11 \\to 10 \\to 00$" },
      { key: "d", text: "$00 \\to 01 \\to 11 \\to 10$" }
    ],
    answer: "d",
    solution: `Tracing from $Q_0Q_1 = 00$ with $D_0 = Q_0 + Q_1$ and $D_1 = \\bar{Q}_0$:<br>&bull; $00 \\to (0+0, 1) = 01$<br>&bull; $01 \\to (0+1, 1) = 11$<br>&bull; $11 \\to (1+1, 0) = 10$<br>&bull; $10 \\to (1+0, 0) = 10$ (self-loop).<br>Note: The PDF header marks <strong>(d)</strong> $00 \\to 01 \\to 11 \\to 10$ while its printed solution table mistakenly writes $00 \\to 01 \\to 11 \\to 00$ and "Answer is A". Option (d) matches the actual transition from $00$.`
  },
  {
    id: 11191, displayId: "Q27", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `In a clocked SR flip-flop, $R$ is connected to $S$ through an inverter. The circuit is called a:`,
    options: [
      { key: "a", text: "JK flip-flop" },
      { key: "b", text: "T flip-flop" },
      { key: "c", text: "D flip-flop" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `Connecting $S = D$ and $R = \\bar{D}$ eliminates the invalid ($S=1, R=1$) and hold states, ensuring $Q_{n+1} = D$. This is a <strong>D flip-flop</strong>.`
  },
  {
    id: 11192, displayId: "Q28", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `Given a T flip-flop whose input $T$ is driven by an XOR gate with inputs $Q$ and $Q'$ ($T = Q \\oplus Q'$), which is its state transition diagram?`,
    options: [
      { key: "a", text: "$0 \\to 1$ on input $1$, self-loop on $1$ for $0, 1$" },
      { key: "b", text: "Self-loop on $0$ for $0, 1$, $0 \\to 1$ on $1$" },
      { key: "c", text: "$0 \\to 1$ on $0$ and $1 \\to 0$ on $1$ (alternating between $0$ and $1$)" },
      { key: "d", text: "Self-loop on $0$ for $0$, self-loop on $1$ for $1$" }
    ],
    answer: "c",
    solution: `Since $Q$ and $Q'$ are always complements, $T = Q \\oplus Q' = 1$ always. Thus the T flip-flop toggles on every clock pulse: $0 \\to 1$ and $1 \\to 0$. Matches option (c).`
  },
  {
    id: 11193, displayId: "Q29", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `For the next two questions (Q29–Q30), consider the following state transition table of a sequential circuit with 2 D flip-flops $A$ and $B$, and an external input $X$:<pre class="code-block"><code>X | A B | A+ B+
--+-----+------
0 | 0 0 | 0  1
0 | 0 1 | 1  0
0 | 1 0 | 1  1
0 | 1 1 | 0  0
1 | 0 0 | 0  0
1 | 0 1 | 1  1
1 | 1 0 | 1  0
1 | 1 1 | 0  1</code></pre>Which of the following is the D-input of flip-flop $A$?`,
    options: [
      { key: "a", text: "$A\\cdot B' + A'\\cdot B$" },
      { key: "b", text: "$A\\cdot B + A'\\cdot B'$" },
      { key: "c", text: "$A + B$" },
      { key: "d", text: "$A' + B'$" }
    ],
    answer: "a",
    solution: `From the table, $D_A = A^+ = 1$ when $(A, B) = (0, 1)$ or $(1, 0)$, independent of $X$.<br>Therefore $D_A = A'B + AB' = A \\oplus B$. Answer is (a).`
  },
  {
    id: 11194, displayId: "Q30", subject: "Digital Logic", topic: "Sequential Circuits", type: "MSQ", marks: 1,
    question: `Using the same state transition table from Q29, which of the following is the D-input of flip-flop $B$?`,
    options: [
      { key: "a", text: "$X$" },
      { key: "b", text: "$X'$" },
      { key: "c", text: "$X\\cdot A + X'\\cdot A'$" },
      { key: "d", text: "$X\\cdot B + X'\\cdot B'$" }
    ],
    answer: ["d"],
    solution: `From the table:<br>&bull; When $X = 0$, $B^+ = \\bar{B}$.<br>&bull; When $X = 1$, $B^+ = B$.<br>Therefore $D_B = B^+ = X\\cdot B + X'\\cdot B' = X \\odot B$. Answer is (d).`
  },
  {
    id: 11195, displayId: "Q31", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `A synchronous mod-$K$ counter uses two negative-edge-triggered JK flip-flops $A$ and $B$ with:<br>$J_A = Q_B'$, $K_A = 1$<br>$J_B = Q_A$, $K_B = 1$<br>The value of $K$ is:`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "4" }
    ],
    answer: "c",
    solution: `Trace the states $(A, B)$ from $00$:<br>&bull; $00$: $J_AK_A = 11$ (toggle &rarr; $1$), $J_BK_B = 01$ (reset &rarr; $0$) $\\implies 10$.<br>&bull; $10$: $J_AK_A = 11$ (toggle &rarr; $0$), $J_BK_B = 11$ (toggle &rarr; $1$) $\\implies 01$.<br>&bull; $01$: $J_AK_A = 01$ (reset &rarr; $0$), $J_BK_B = 01$ (reset &rarr; $0$) $\\implies 00$.<br>There are $3$ states ($00 \\to 10 \\to 01 \\to 00$), so it is a mod-$3$ counter ($K = 3$).`
  },
  {
    id: 11196, displayId: "Q32", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `Consider an asynchronous counter with three negative-edge-triggered JK flip-flops ($J = K = 1$ for all three):<pre class="code-block"><code>CLK -&gt; FF0 (Q0)
Q0  -&gt; CLK of FF1 (Q1)   [triggers on Q0 falling 1 -&gt; 0]
Q1  -&gt; CLK of FF2 (Q2)   [triggers on Q1 falling 1 -&gt; 0]</code></pre>The output sequence of the counter with initial values $Q_0Q_1Q_2 = 000$ is:`,
    options: [
      { key: "a", text: "000, 111, 011, 101, 001, 110, 000" },
      { key: "b", text: "000, 111, 010, 100, 000" },
      { key: "c", text: "000, 001, 010, 011, 100, 101, 110, 111, 000" },
      { key: "d", text: "000, 111, 010, 100, 000" }
    ],
    answer: "a",
    solution: `Note: In the PDF answer key, this is marked as <strong>None</strong> because the correct 8-state sequence is:<br>$000, 111, 011, 101, 001, 110, 010, 100, 000$ (which is a mod-8 down-counter in $Q_2Q_1Q_0$ order, displayed as $Q_0Q_1Q_2$). Note that options (a)–(d) omit states $010, 100$ or show an up-counter.`
  },
  {
    id: 11197, displayId: "Q33", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `A ripple counter uses three positive-edge-triggered T flip-flops ($T_2 = T_1 = T_0 = 1$):<pre class="code-block"><code>CLK -&gt; T0 (Q0)
Q0' -&gt; CLK of T1 (Q1)   [triggers when Q0 falls 1 -&gt; 0]
Q1' -&gt; CLK of T2 (Q2)   [triggers when Q1 falls 1 -&gt; 0]</code></pre>If the present state of the counter is $Q_2Q_1Q_0 = 011$, then its next state $(Q_2Q_1Q_0)$ will be:`,
    options: [
      { key: "a", text: "010" },
      { key: "b", text: "100" },
      { key: "c", text: "111" },
      { key: "d", text: "101" }
    ],
    answer: "b",
    solution: `This is a standard 3-bit ripple up-counter ($Q_1$ toggles on $Q_0: 1\\to 0$; $Q_2$ toggles on $Q_1: 1\\to 0$).<br>From $011\\,(3)$, the next state is $100\\,(4)$. Answer is (b).`
  },
  {
    id: 11198, displayId: "Q34", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `Which of the following is the correct truth table for a gated SR flip-flop constructed with AND gates feeding cross-coupled NOR gates?`,
    options: [
      { key: "a", text: "CLK=0: Q(t); CLK=1, S=0,R=0: Q(t); S=0,R=1: 0; S=1,R=0: 1; S=1,R=1: X" },
      { key: "b", text: "CLK=0: Q(t); CLK=1, S=0,R=0: 0; S=0,R=1: 1; S=1,R=0: Q(t); S=1,R=1: X" },
      { key: "c", text: "CLK=0: Q(t); CLK=1, S=0,R=0: Q(t); S=0,R=1: 1; S=1,R=0: 0; S=1,R=1: X" },
      { key: "d", text: "CLK=0: Q(t); CLK=1, S=0,R=0: Q(t); S=0,R=1: 0; S=1,R=0: 1; S=1,R=1: Q'(t)" }
    ],
    answer: "a",
    solution: `When CLK = $0$, both AND gates output $0$, so the NOR latch holds $Q(t)$.<br>When CLK = $1$: $SR=00$ holds $Q(t)$; $SR=01$ resets to $0$; $SR=10$ sets to $1$; $SR=11$ is invalid ($X$). Answer is (a).`
  },
  {
    id: 11199, displayId: "Q35", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `The output sequence $(Q_1Q_2)$ produced by the synchronous counter circuit below (two negative-edge-triggered JK flip-flops) is:<pre class="code-block"><code>J1 = K1 = Q2'
J2 = Q1'    K2 = 1</code></pre>`,
    options: [
      { key: "a", text: "$00 \\to 11 \\to 10 \\to 00$" },
      { key: "b", text: "$00 \\to 11 \\to 01 \\to 00$" },
      { key: "c", text: "$00 \\to 11 \\to 10 \\to 01 \\to 00$" },
      { key: "d", text: "$00 \\to 11 \\to 01 \\to 10 \\to 00$" }
    ],
    answer: "a",
    solution: `Next-state equations:<br>&bull; $Q_1^+ = J_1\\bar{Q}_1 + \\bar{K}_1 Q_1 = \\bar{Q}_2\\bar{Q}_1 + Q_2 Q_1 = Q_1 \\odot Q_2$.<br>&bull; $Q_2^+ = J_2\\bar{Q}_2 + \\bar{K}_2 Q_2 = \\bar{Q}_1\\bar{Q}_2 + 0 = \\overline{Q_1 + Q_2}$.<br>Tracing from $Q_1Q_2 = 00$:<br>&bull; $00 \\to (1, 1) = 11$<br>&bull; $11 \\to (1, 0) = 10$<br>&bull; $10 \\to (0, 0) = 00$<br>Sequence: $00 \\to 11 \\to 10 \\to 00$. Answer is (a).`
  },
  {
    id: 11200, displayId: "Q36", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 2,
    question: `A 4-bit shift register configured for right-shift operation ($D_{in} \\to A, A \\to B, B \\to C, C \\to D$) has feedback $D_{in} = A \\oplus D$. If the present state is $ABCD = 1101$, the number of clock cycles required to reach the state $ABCD = 1111$ is ________.`,
    answer: "10",
    solution: `Equations: $A^+ = A \\oplus D$, $B^+ = A$, $C^+ = B$, $D^+ = C$.<br><pre class="code-block"><code>Cycle | ABCD
  0   | 1101
  1   | 0110
  2   | 0011
  3   | 1001
  4   | 0100
  5   | 0010
  6   | 0001
  7   | 1000
  8   | 1100
  9   | 1110
 10   | 1111</code></pre>It reaches $ABCD = 1111$ after <strong>10</strong> clock cycles.`
  },
  {
    id: 11201, displayId: "Q37", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `A 3-bit synchronous up-counter ($Q_2Q_1Q_0$, where $Q_2$ is MSB) has an active-low asynchronous $\\overline{RESET}$ driven by a bubbled-input NAND gate connected to $Q_2$ and $Q_1$ (i.e., it detects $Q_2=1, Q_1=1$, count $6 = 110$). The delay of the NAND gate is $2\\text{ ns}$ and that of the counter is negligible.<br>If the clock frequency is $1\\text{ GHz}$, then the counter behaves as a:`,
    options: [
      { key: "a", text: "mod-5 counter" },
      { key: "b", text: "mod-6 counter" },
      { key: "c", text: "mod-7 counter" },
      { key: "d", text: "mod-8 counter" }
    ],
    answer: "d",
    solution: `Clock period $T = 1 / 1\\text{ GHz} = 1\\text{ ns}$.<br>If the NAND gate delay were $0$, the counter would reset immediately at state $110\\,(6)$ and behave as a mod-6 counter.<br>With a gate delay of $2\\text{ ns} = 2$ clock cycles, after reaching $110\\,(6)$, the counter advances through two more clock states ($111$ and $000$) before the reset signal arrives at $\\overline{RESET}$. Thus it behaves as a <strong>mod-8 counter</strong>. Answer is (d).`
  },
  {
    id: 11202, displayId: "Q38", subject: "Digital Logic", topic: "Sequential Circuits", type: "NAT", marks: 2,
    question: `Consider a synchronous sequential circuit with three JK flip-flops $A, B, C$ ($A$ is MSB):<br>$J_A = 1$, $K_A = 1$<br>$J_B = A\\bar{C}$, $K_B = A$<br>$J_C = AB$, $K_C = A$<br>If the initial state is $ABC = 110$, the output after the 4th clock pulse is ________.`,
    answer: "100",
    solution: `Next-state equations:<br>&bull; $A^+ = \\bar{A}$<br>&bull; $B^+ = A\\bar{C}\\bar{B} + \\bar{A}B$<br>&bull; $C^+ = AB\\bar{C} + \\bar{A}C$<br>Tracing from $ABC = 110$:<br><pre class="code-block"><code>Pulse | A B C
  0   | 1 1 0
  1   | 0 0 1
  2   | 1 0 1
  3   | 0 0 0
  4   | 1 0 0</code></pre>After the 4th clock pulse, the output is $100$.`
  },
  {
    id: 11203, displayId: "Q39", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 2,
    question: `Consider a 3-bit ripple counter with negative-edge-triggered JK flip-flops ($J = K = 1$, $Q_0$ is LSB, $Q_2$ is MSB), where $Q_0'$ clocks $Q_1$ and $Q_1'$ clocks $Q_2$ (so it counts down). A NAND gate with inputs $Q_2$ and $Q_0$ is connected to the active-low $\\overline{PR}$ (preset) inputs of the flip-flops (forcing $111$ when the preset triggers).<br>The ripple counter shown in the figure works as a:`,
    options: [
      { key: "a", text: "Mod 3 up counter" },
      { key: "b", text: "Mod 5 up counter" },
      { key: "c", text: "Mod 3 down counter" },
      { key: "d", text: "Mod 5 down counter" }
    ],
    answer: "d",
    solution: `From the PDF solution table (counting down in binary $Q_2Q_1Q_0$):<br>$111\\,(7) \\to 110\\,(6) \\to 101\\,(5) \\to 100\\,(4) \\to 011\\,(3) \\to 010\\,(2) \\to$ (resets/presets to $111$).<br>That is a <strong>Mod 5 down counter</strong>. Answer is (d).`
  },
  {
    id: 11204, displayId: "Q40", subject: "Digital Logic", topic: "Sequential Circuits", type: "MCQ", marks: 1,
    question: `Consider a D flip-flop whose $D$ input is driven by a 2:1 MUX with select line $A$, where $I_0 = Q'$ and $I_1 = Q$. The state transition diagram for the circuit is:`,
    options: [
      { key: "a", text: "$Q=0 \\to Q=1$ on $A=1$, $Q=1 \\to Q=0$ on $A=0$; self-loops on $0$ ($A=1$) and $1$ ($A=0$)" },
      { key: "b", text: "Self-loop on $Q=0$ ($A=0$) and $Q=1$ ($A=1$); $0\\to 1$ on $A=0$, $1\\to 0$ on $A=1$" },
      { key: "c", text: "Self-loop on $Q=0$ ($A=0$) and $Q=1$ ($A=0$); $0\\leftrightarrow 1$ on $A=1$" },
      { key: "d", text: "Self-loop on $Q=0$ ($A=1$) and $Q=1$ ($A=1$); $0\\leftrightarrow 1$ on $A=0$" }
    ],
    answer: "d",
    solution: `$D = Q^+ = Q\\cdot A + \\bar{Q}\\cdot \\bar{A} = Q \\odot A$.<br>&bull; When $A = 0$: $Q^+ = \\bar{Q}$ (transitions $0 \\leftrightarrow 1$).<br>&bull; When $A = 1$: $Q^+ = Q$ (self-loops on $0$ and $1$).<br>This matches diagram (d).`
  }
];
