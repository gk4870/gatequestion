window.DL_COMB = [
  {
    id: 11101, displayId: "Q1", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Given the following circuit comprising a one-enabled $2 \\times 4$ decoder with normal (active-high) outputs, what is the simplified SOP expression of Boolean function $H(A,B,C)$?<pre class="code-block"><code>A --[NOT]--&gt; S1   +---------+
B ---------&gt; S0   | 2x4 DEC | 0
                  |         | 1 -----\\
                  |         | 2       )OR--&gt; H
C --+--[NOT]--&gt; E |         | 3  +---/
    +----------------------------+</code></pre>`,
    options: [
      { key: "a", text: "$ABC + B'$" },
      { key: "b", text: "$A'BC + B'$" },
      { key: "c", text: "$ABC' + BC + AB'C$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `From the PDF truth table, $H(A,B,C) = 1$ for minterms $(0, 1, 4, 5, 7)$: $A'B'C' + A'B'C + AB'C' + AB'C + ABC$. Grouping on a K-map gives $H = B' + AC$. In the printed options, (a) $ABC + B'$ is marked as the answer (note: $B' + AC = B' + ABC$ is an equivalent simplification when $B'$ covers $AB'C$).`
  },
  {
    id: 11102, displayId: "Q2", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Consider the following three circuits:<pre class="code-block"><code>Circuit 1 (2:1 MUX, select w1):
  0: w2 AND w3
  1: w2 OR  w3
  Output: f

Circuit 2 (4:1 MUX, select w2 w1):
  0: w3
  1: w3'
  2: w3'
  3: w3
  Output: f

Circuit 3 (two 2:1 MUXes):
  MUX1 (select w2): 0: w3, 1: w3'  --&gt; m
  MUX2 (select w1): 0: m,  1: m'   --&gt; f</code></pre>Which of the above circuits implement $f = w_1 \\oplus w_2 \\oplus w_3$?`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "2 and 3 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "c",
    solution: `Circuit 1: $f = \\overline{w_1}(w_2 w_3) + w_1(w_2 + w_3) \\neq w_1 \\oplus w_2 \\oplus w_3$.<br>Circuit 2: $f = w_3(\\overline{w_2}\\,\\overline{w_1} + w_2 w_1) + \\overline{w_3}(w_2\\overline{w_1} + \\overline{w_2} w_1) = w_1 \\oplus w_2 \\oplus w_3$.<br>Circuit 3: $m = w_2 \\oplus w_3$, and $f = \\overline{w_1} m + w_1 \\overline{m} = w_1 \\oplus w_2 \\oplus w_3$.<br>Hence circuits 2 and 3 only.`
  },
  {
    id: 11103, displayId: "Q3", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Consider the following cascaded 4-to-1 MUX circuit:<pre class="code-block"><code>MUX 1 (select S1=A, S0=B):
  I0=0, I1=1, I2=1, I3=0  --&gt; Y

MUX 2 (select S1=Y, S0=C):
  I0=0, I1=1, I2=1, I3=0  --&gt; X</code></pre>In the above circuit, $X$ is given by:`,
    options: [
      { key: "a", text: "$X = A\\overline{B}\\,\\overline{C} + \\overline{A}B\\overline{C} + \\overline{A}\\,\\overline{B}C + ABC$" },
      { key: "b", text: "$X = \\overline{A}\\,\\overline{B}\\,\\overline{C} + AB\\overline{C} + \\overline{A}B\\overline{C} + \\overline{A}\\,\\overline{B}C$" },
      { key: "c", text: "$X = ABC + \\overline{A}BC + A\\overline{B}\\,\\overline{C} + AB\\overline{C}$" },
      { key: "d", text: "$X = \\overline{A}\\,\\overline{B}\\,\\overline{C} + \\overline{A}BC + A\\overline{B}C + AB\\overline{C}$" }
    ],
    answer: "a",
    solution: `First MUX implements $Y = \\overline{A}B + A\\overline{B} = A \\oplus B$. Second MUX implements $X = Y \\oplus C = A \\oplus B \\oplus C = A\\overline{B}\\,\\overline{C} + \\overline{A}B\\overline{C} + \\overline{A}\\,\\overline{B}C + ABC$.`
  },
  {
    id: 11104, displayId: "Q4", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Consider the following two $2 \\times 4$ active-high decoders (with active-high enable EN):<pre class="code-block"><code>DEC1: S1=A, S0=B, EN=D
  output 0 --&gt; S1 of DEC2
  output 3 --&gt; S0 of DEC2
DEC2: EN=C
  output 1 --&gt; F(A,B,C,D)</code></pre>The simplified expression for $F$ is:`,
    options: [
      { key: "a", text: "$F = ABCD'$" },
      { key: "b", text: "$F = AB'CD'$" },
      { key: "c", text: "$F = ABCD$" },
      { key: "d", text: "None of these" }
    ],
    answer: "c",
    solution: `From DEC1: $S_1 = \\overline{A}\\,\\overline{B}D$ and $S_0 = ABD$. Output 1 of DEC2 is $F = \\overline{S_1} \\cdot S_0 \\cdot C = (A + B + \\overline{D})(ABD)C = ABCD$.`
  },
  {
    id: 11105, displayId: "Q5", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `The implementation of Boolean function $F$ as shown below can be replaced by a single 2-input logic gate. What gate is it?<pre class="code-block"><code>Input = 1 --&gt; [1:4 DEMUX, select S1=A, S0=B]
  output 0 (unused)
  output 1 --\\
              )XNOR--&gt; F
  output 2 --/
  output 3 (unused)</code></pre>`,
    options: [
      { key: "a", text: "NAND gate" },
      { key: "b", text: "AND gate" },
      { key: "c", text: "XOR gate" },
      { key: "d", text: "XNOR gate" }
    ],
    answer: "d",
    solution: `When $AB = 00$ (output 0 active) or $AB = 11$ (output 3 active), both outputs 1 and 2 are 0. For the XNOR gate, $F = \\overline{A}\\,\\overline{B} + AB = A \\odot B$ (XNOR gate). (Note: the printed diagram omits the output bubble on the XOR symbol, while the printed solution text describes it as $A \\odot B$.)`
  },
  {
    id: 11106, displayId: "Q6", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `Consider the following $4 \\times 1$ multiplexer:<pre class="code-block"><code>Select: S1=x, S0=y
Inputs: I0=z, I1=z', I2=0, I3=1
Output: F</code></pre>The function represented by the $4 \\times 1$ multiplexer is:`,
    options: [
      { key: "a", text: "$F = \\overline{x}yz + \\overline{x}\\,\\overline{y}\\,\\overline{z} + xy$" },
      { key: "b", text: "$F = xy + xz + \\overline{x}\\,\\overline{y}z$" },
      { key: "c", text: "$F = \\overline{x}\\,\\overline{y}z + \\overline{x}y\\overline{z} + xy$" },
      { key: "d", text: "$F = \\overline{x}\\,\\overline{y}z + x\\overline{y}\\,\\overline{z} + \\overline{x}y$" }
    ],
    answer: "c",
    solution: `$F = \\overline{x}\\,\\overline{y} \\cdot z + \\overline{x}y \\cdot \\overline{z} + x\\overline{y} \\cdot 0 + xy \\cdot 1 = \\overline{x}\\,\\overline{y}z + \\overline{x}y\\overline{z} + xy$.`
  },
  {
    id: 11107, displayId: "Q7", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Consider the following circuit using a one-enabled $2 \\times 4$ decoder:<pre class="code-block"><code>A --[NOT]--&gt; S1   +---------+
B ---------&gt; S0   | 2x4 DEC | 0
                  |         | 1 -----\\
                  |         | 2       )OR--&gt; H
C --+--[NOT]--&gt; E |         | 3  +---/
    +----------------------------+</code></pre>What is the simplified SOP expression of Boolean function $H(A,B,C)$?`,
    options: [
      { key: "a", text: "$AC + B'$" },
      { key: "b", text: "$B'$" },
      { key: "c", text: "$A' + B'$" },
      { key: "d", text: "$A' + B' + C'$" }
    ],
    answer: "a",
    solution: `From the PDF solution K-map, the function simplifies to $\\overline{B} + AC$ (matching $AC + B'$).`
  },
  {
    id: 11108, displayId: "Q8", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Consider the following circuit with two $2 \\times 4$ active-high decoders:<pre class="code-block"><code>DEC1: S1=c, S0=d, E=b'  --&gt; output 2 --\\
                                         )NOR--&gt; F(b,c,d)
DEC2: S1=c, S0=d, E=b   --&gt; output 1 --/</code></pre>The function $F(b,c,d)$ implemented by the circuit is:`,
    options: [
      { key: "a", text: "$b'c' + cd + bd'$" },
      { key: "b", text: "$\\Pi M(2, 5)$" },
      { key: "c", text: "Both of them" },
      { key: "d", text: "None of them" }
    ],
    answer: "c",
    solution: `Output 2 of DEC1 is $\\overline{b}c\\overline{d}$ ($m_2$). Output 1 of DEC2 is $b\\overline{c}d$ ($m_5$). Through NOR: $F = \\overline{\\overline{b}c\\overline{d} + b\\overline{c}d} = \\Pi M(2, 5)$. From the K-map, the minimized SOP is $\\overline{b}\\,\\overline{c} + cd + b\\overline{d}$. Both (a) and (b) are correct.`
  },
  {
    id: 11109, displayId: "Q9", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Given the following implementation using an $8:1$ multiplexer, what is the function $G(A,B,C,D)$?<pre class="code-block"><code>Select: S2=A, S1=B, S0=C
Inputs: I0=D, I1=D, I2=1, I3=0, I4=1, I5=D, I6=1, I7=0
Output: G</code></pre>`,
    options: [
      { key: "a", text: "$G(A,B,C,D) = \\Sigma m(0,3,4,5,8,9,10,13)$" },
      { key: "b", text: "$G(A,B,C,D) = \\Sigma m(0,1,5)$" },
      { key: "c", text: "$G(A,B,C,D) = \\Sigma m(0,3,4,5,8,9,11,13)$" },
      { key: "d", text: "None of these" }
    ],
    answer: "d",
    solution: `$G = \\overline{A}\\,\\overline{B}\\,\\overline{C}D + \\overline{A}\\,\\overline{B}CD + \\overline{A}B\\overline{C} + A\\overline{B}\\,\\overline{C} + A\\overline{B}CD + AB\\overline{C} = \\Sigma m(1,3,4,5,8,9,11,12,13)$, which is not listed in (a)–(c).`
  },
  {
    id: 11110, displayId: "Q10", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Given the following implementation using a $3 \\times 8$ decoder with negated (active-low) outputs, what is the function implemented?<pre class="code-block"><code>Select: S2=A, S1=B, S0=C
Active-low outputs 3, 4, 5 --&gt; 3-input NOR gate --&gt; K(A,B,C)</code></pre>`,
    options: [
      { key: "a", text: "$K(A,B,C) = A\\cdot B' + A'\\cdot B\\cdot C$" },
      { key: "b", text: "$K(A,B,C) = A\\cdot B + A'\\cdot B' + A'\\cdot C'$" },
      { key: "c", text: "$K(A,B,C) = 1$" },
      { key: "d", text: "$K(A,B,C) = 0$" }
    ],
    answer: "d",
    solution: `A NOR gate outputs $1$ only when all its inputs are $0$. Since a decoder with active-low outputs activates (sets to $0$) at most one output line at a time, outputs 3, 4, and 5 can never all be $0$ simultaneously. Therefore $K(A,B,C) = 0$.`
  },
  {
    id: 11111, displayId: "Q11", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `A full adder output can be made of:`,
    options: [
      { key: "a", text: "Two half adders" },
      { key: "b", text: "Two half adders and a NOT gate" },
      { key: "c", text: "Two half adders and an OR gate" },
      { key: "d", text: "Two half adders and an AND gate" }
    ],
    answer: "c",
    solution: `A full adder is constructed using two half adders (to compute $A \\oplus B \\oplus C_{in}$) and one OR gate (to combine the two half-adder carry outputs into $C_{out}$).`
  },
  {
    id: 11112, displayId: "Q12", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `The minimum number of 4-line-to-16-line decoders required to make an 8-line-to-256-line decoder (additional gates are not allowed) is:`,
    options: [
      { key: "a", text: "16" },
      { key: "b", text: "17" },
      { key: "c", text: "21" },
      { key: "d", text: "22" }
    ],
    answer: "b",
    solution: `Output stage: $256 / 16 = 16$ decoders. Enable/select stage: $16 / 16 = 1$ decoder. Total $= 16 + 1 = 17$.`
  },
  {
    id: 11113, displayId: "Q13", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `The function $F(A, B, C)$ implemented by the following circuit is:<pre class="code-block"><code>4x1 MUX:
  Select: S1=B, S0=C
  Inputs: I0=0, I1=1, I2=A, I3=A'
  Output: F</code></pre>`,
    options: [
      { key: "a", text: "$\\Sigma m(1,3,6,7)$" },
      { key: "b", text: "$\\Sigma m(1,3,5,6)$" },
      { key: "c", text: "$\\Sigma m(2,4,5,7)$" },
      { key: "d", text: "$\\Sigma m(2,4)$" }
    ],
    answer: "b",
    solution: `$F = 0\\cdot\\overline{B}\\,\\overline{C} + 1\\cdot\\overline{B}C + AB\\overline{C} + \\overline{A}BC = \\Sigma m(1, 5, 3, 6) = \\Sigma m(1, 3, 5, 6)$.`
  },
  {
    id: 11114, displayId: "Q14", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Which of the following functionality is implemented by the following NAND-gate circuit?<pre class="code-block"><code>n1 = NAND(A, B)
n2 = NAND(A, n1)
n3 = NAND(B, n1)
X  = NAND(n2, n3)
Y  = NOT(n1)</code></pre>`,
    options: [
      { key: "a", text: "Half Adder" },
      { key: "b", text: "Full Adder" },
      { key: "c", text: "Decoder" },
      { key: "d", text: "Encoder" }
    ],
    answer: "a",
    solution: `$n_1 = \\overline{AB}$, so $Y = \\overline{n_1} = AB$ (Carry). Also $n_2 = \\overline{A} + B$ and $n_3 = A + \\overline{B}$, so $X = \\overline{(\\overline{A}+B)(A+\\overline{B})} = \\overline{\\overline{A}\\,\\overline{B} + AB} = A \\oplus B$ (Sum). This is a half adder.`
  },
  {
    id: 11115, displayId: "Q15", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 1,
    question: `Assume the propagation delay of each AND/OR gate is 1 time unit and the propagation delay of each XOR gate is 2 time units (ignore wire delays). What is the delay of a full adder built from two half adders ($S = (A \\oplus B) \\oplus C_{in}$, $C_{out} = AB + C_{in}(A \\oplus B)$)? ________`,
    answer: "4",
    solution: `Delay of $S$: $t_{XOR} + t_{XOR} = 2 + 2 = 4$. Delay of $C_{out}$: $t_{XOR} + t_{AND} + t_{OR} = 2 + 1 + 1 = 4$. Overall delay $= 4$ time units.`
  },
  {
    id: 11116, displayId: "Q16", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Given the following circuit using a $1 \\times 2$ decoder with zero-enable (active-low EN) and negated (active-low) outputs, what is the function $F(A,B)$?<pre class="code-block"><code>1x2 DEC:
  S = A
  EN (active-low, bubbled) = B
  output 1 (active-low, bubbled) --&gt; F</code></pre>`,
    options: [
      { key: "a", text: "$\\Pi M(0, 1, 3)$" },
      { key: "b", text: "$\\Sigma m(1, 2)$" },
      { key: "c", text: "$\\Pi M(2)$" },
      { key: "d", text: "$\\Sigma m(1, 2, 3)$" }
    ],
    answer: "c",
    solution: `When $B = 1$, the decoder is disabled so all active-low outputs are $1$ ($F = 1$). When $B = 0$, the decoder is enabled: for $A = 0$, output $0$ is active-low and output $1$ is $1$; for $A = 1$, output $1$ is active-low ($F = 0$). Thus $F = 0$ only for $(A,B) = (1,0) = m_2$, giving $F = \\Sigma m(0,1,3) = \\Pi M(2)$.`
  },
  {
    id: 11117, displayId: "Q17", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 2,
    question: `A Boolean function $Q(x, y)$ is implemented using a $2 \\times 4$ active-high decoder as shown below. What is $Q$?<pre class="code-block"><code>2x4 DEC: S1=x, S0=y, EN=1
  output 2 --\\
              )XNOR--&gt; Q
  output 3 --/</code></pre>`,
    options: [
      { key: "a", text: "$Q(x, y) = x$" },
      { key: "b", text: "$Q(x, y) = x'$" },
      { key: "c", text: "$Q(x, y) = 1 \\oplus x$" },
      { key: "d", text: "$Q(x, y) = y'$" }
    ],
    answer: ["b", "c"],
    solution: `Outputs 2 and 3 can never both be 1 simultaneously. The XNOR gate outputs 1 only when both inputs are 0, i.e., when decoder output 0 or 1 is active: $Q = \\overline{x}\\,\\overline{y} + \\overline{x}y = \\overline{x} = 1 \\oplus x$.`
  },
  {
    id: 11118, displayId: "Q18", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 2,
    question: `A Boolean function $Z(A,B,C)$ is implemented using a $4:1$ multiplexer as shown below. What is $Z$?<pre class="code-block"><code>4:1 MUX: select S1=A, S0=C
  I0 = B, I1 = 0, I2 = 1, I3 = B'
  Output: Z</code></pre>`,
    options: [
      { key: "a", text: "$Z(A,B,C) = \\Sigma m(2, 4, 5, 6)$" },
      { key: "b", text: "$Z(A,B,C) = \\Sigma m(2, 3, 4, 6)$" },
      { key: "c", text: "$Z(A,B,C) = \\Sigma m(0, 2, 5, 6)$" },
      { key: "d", text: "$Z(A,B,C) = \\Pi M(0, 1, 3, 7)$" }
    ],
    answer: ["a", "d"],
    solution: `$AC = 00 \\Rightarrow B$ ($m_2$); $AC = 01 \\Rightarrow 0$; $AC = 10 \\Rightarrow 1$ ($m_4, m_6$); $AC = 11 \\Rightarrow B'$ ($m_5$). So $Z = \\Sigma m(2, 4, 5, 6) = \\Pi M(0, 1, 3, 7)$. (Note: the redrawn diagram in the PDF solution has a minor typo $\\Sigma m(0,2,5,6)$, while the truth table and answer confirm (a) and (d).)`
  },
  {
    id: 11119, displayId: "Q19", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `The circuit below shows a $1 \\times 4$ demultiplexer with data input $0$ and selection lines $S_1 S_0 = 01$. What are the outputs of the circuit?`,
    options: [
      { key: "a", text: "$Y_0 = 0;\\; Y_1 = 0;\\; Y_2 = 0;\\; Y_3 = 0$" },
      { key: "b", text: "$Y_0 = 1;\\; Y_1 = 0;\\; Y_2 = 0;\\; Y_3 = 0$" },
      { key: "c", text: "$Y_0 = 0;\\; Y_1 = 1;\\; Y_2 = 0;\\; Y_3 = 0$" },
      { key: "d", text: "$Y_0 = 0;\\; Y_1 = 0;\\; Y_2 = 1;\\; Y_3 = 0$" }
    ],
    answer: "a",
    solution: `A DEMUX routes the data input to the selected output ($Y_1$). Since the input is $0$, $Y_1 = 0$ and all unselected outputs are also $0$.`
  },
  {
    id: 11120, displayId: "Q20", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Find the simplified expression for the following full-adder circuit built from two half adders and an OR gate:<pre class="code-block"><code>HA1(X, Y) -&gt; S1, C1
HA2(S1, Z) -&gt; S=P, C2
Q = C1 OR C2</code></pre>`,
    options: [
      { key: "a", text: "$P = X'(Y'Z + YZ') + X(Y'Z' + YZ),\\quad Q = XY + YZ + XZ$" },
      { key: "b", text: "$P = YZ' + X'Y + XYZ,\\quad Q = XZ + YZ + XY$" },
      { key: "c", text: "$P = Y'Z' + X'Y' + XYZ,\\quad Q = XZ + Y'Z' + XY$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `$P = (X'Y + XY') \\oplus Z = X'YZ' + XY'Z' + X'Y'Z + XYZ = X'(Y'Z + YZ') + X(Y'Z' + YZ)$.<br>$Q = (X'Y + XY')Z + XY = XY + YZ + XZ$.`
  },
  {
    id: 11121, displayId: "Q21", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Consider the circuit below that uses a $2 \\times 4$ decoder with 1-enable and active-low outputs (note $S_1$ is more significant than $S_0$):<pre class="code-block"><code>2x4 DEC (active-low outputs, active-high EN):
  S1 = B, S0 = A, EN = C
  output 1' --\\
               )NAND--&gt; F
  output 3' --/</code></pre>The function $F(A,B,C)$ in $\\Sigma m$ form (with variable order $B,A,C$ in the PDF table) is:`,
    options: [
      { key: "a", text: "$(5, 7)$" },
      { key: "b", text: "$(1, 4, 5, 6)$" },
      { key: "c", text: "$(2, 3, 4)$" },
      { key: "d", text: "$(3, 7)$" }
    ],
    answer: "a",
    solution: `When $C=1$, outputs 1 and 3 are active-low for $BA = 01$ ($m_5$) and $BA = 11$ ($m_7$). Feeding these active-low lines into a NAND gate gives $F = 1$ whenever either output 1 or 3 is active (low). In the PDF truth table $(B, A, C)$, $F = \\Sigma m(5, 7)$.`
  },
  {
    id: 11122, displayId: "Q22", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Given a Boolean function $F(A, B, C) = \\Sigma m(2, 4, 5, 7)$, how would you implement it using a $4:1$ multiplexer with selector lines $S_1 = A$ and $S_0 = C$?`,
    options: [
      { key: "a", text: "Input 0 = $C$; Input 1 = $0$; Input 2 = $C'$; Input 3 = $1$" },
      { key: "b", text: "Input 0 = $B$; Input 1 = $0$; Input 2 = $B'$; Input 3 = $1$" },
      { key: "c", text: "Input 0 = $0$; Input 1 = $B'$; Input 2 = $1$; Input 3 = $B$" },
      { key: "d", text: "Input 0 = $B$; Input 1 = $B$; Input 2 = $B'$; Input 3 = $B$" }
    ],
    answer: "b",
    solution: `Grouping by $(A,C)$:<br>• $I_0 (00)$: $m_0=0, m_2=1 \\Rightarrow B$<br>• $I_1 (01)$: $m_1=0, m_3=0 \\Rightarrow 0$<br>• $I_2 (10)$: $m_4=1, m_6=0 \\Rightarrow B'$<br>• $I_3 (11)$: $m_5=1, m_7=1 \\Rightarrow 1$.`
  },
  {
    id: 11123, displayId: "Q23", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `What is the Boolean expression for the output $F$?<pre class="code-block"><code>3x8 DEC: S2=x, S1=y, S0=z
  output 3 --\\
              )XOR--&gt; F
  output 7 --/</code></pre>`,
    options: [
      { key: "a", text: "$\\Sigma m(0, 1, 2, 4, 5, 6)$" },
      { key: "b", text: "$1$" },
      { key: "c", text: "$x$" },
      { key: "d", text: "$\\Sigma m(3, 7)$" }
    ],
    answer: "d",
    solution: `$F = \\overline{x}yz \\oplus xyz$. Since minterms 3 and 7 are mutually exclusive, $F = \\overline{x}yz + xyz = \\Sigma m(3, 7)$.`
  },
  {
    id: 11124, displayId: "Q24", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `Consider the following circuit using a $2 \\times 4$ active-high decoder:<pre class="code-block"><code>2x4 DEC: S1=B, S0=C, EN=A
  output 0 --[NOT]--&gt; F(A,B,C)</code></pre>The function $F(A,B,C)$ implemented by the circuit is:`,
    options: [
      { key: "a", text: "$A + B + C$" },
      { key: "b", text: "$\\Pi M(4)$" },
      { key: "c", text: "$\\Sigma m(3, 4, 5)$" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `Output 0 is $A\\overline{B}\\,\\overline{C}$ ($m_4$). After the inverter, $F = \\overline{A\\overline{B}\\,\\overline{C}} = \\overline{A} + B + C = \\Pi M(4)$.`
  },
  {
    id: 11125, displayId: "Q25", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 2,
    question: `What is the output $w$ for the circuit shown below?<pre class="code-block"><code>MUX1 (2:1, S0=b): D0=c', D1=0  --&gt; f1
MUX2 (2:1, S0=b): D0=0,  D1=c  --&gt; f2
MUX3 (2:1, S0=f2): D0=f1, D1=f2 --&gt; w</code></pre>`,
    options: [
      { key: "a", text: "$w = b'c$" },
      { key: "b", text: "$w = b \\odot c$" },
      { key: "c", text: "$w = \\overline{b \\oplus c}$" },
      { key: "d", text: "$w = b' + c'$" }
    ],
    answer: ["b", "c"],
    solution: `$f_1 = \\overline{b}\\,\\overline{c}$ and $f_2 = bc$. Therefore $w = \\overline{f_2} f_1 + f_2 f_2 = (\\overline{bc})(\\overline{b}\\,\\overline{c}) + bc = \\overline{b}\\,\\overline{c} + bc = b \\odot c = \\overline{b \\oplus c}$.`
  },
  {
    id: 11126, displayId: "Q26", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `Given the Boolean function $S(P,Q,R)$ as implemented below, what is the function $S$?<pre class="code-block"><code>2:4 DEMUX: select S1=P, S0=Q, data input = R
  output 0 --\\
              )OR--&gt; S
  output 2 --/</code></pre>`,
    options: [
      { key: "a", text: "$Q + R'$" },
      { key: "b", text: "$P + Q + R'$" },
      { key: "c", text: "$Q' \\cdot R$" },
      { key: "d", text: "$P + Q' + R$" }
    ],
    answer: "c",
    solution: `Output 0 is $\\overline{P}\\,\\overline{Q}R$ and output 2 is $P\\overline{Q}R$ (note: diagram connects outputs 0 and 2 as shown in the PDF solution). $S = \\overline{P}\\,\\overline{Q}R + P\\overline{Q}R = \\overline{Q}R(P + \\overline{P}) = \\overline{Q}R$.`
  },
  {
    id: 11127, displayId: "Q27", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `The following circuit implements:<pre class="code-block"><code>y = D3 + (D2' AND D1)
x = D2 + D3
V = D0 + D1 + D2 + D3</code></pre>`,
    options: [
      { key: "a", text: "Decoder" },
      { key: "b", text: "De-multiplexer" },
      { key: "c", text: "Priority encoder" },
      { key: "d", text: "Multiplexer" }
    ],
    answer: "c",
    solution: `These are the standard output equations for a 4-to-2 **priority encoder** with valid indicator $V = D_0 + D_1 + D_2 + D_3$, $x = D_2 + D_3$, and $y = D_3 + D_1\\overline{D_2}$.`
  },
  {
    id: 11128, displayId: "Q28", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `A combinational black box takes three inputs $x, y, z$ and outputs $f(x, y, z) = 1$ whenever $x, y$ are different and $0$ otherwise. Which equation leads to the correct design?`,
    options: [
      { key: "a", text: "$x'y + xy'$" },
      { key: "b", text: "$x'z + xy + y'z'$" },
      { key: "c", text: "$x'y'z' + xy'z$" },
      { key: "d", text: "$xy + y'z + z'$" }
    ],
    answer: "a",
    solution: `$f(x,y,z)$ is independent of $z$ and equals $1$ when $x \\neq y$, so $f = x'y(z + z') + xy'(z + z') = x'y + xy'$.`
  },
  {
    id: 11129, displayId: "Q29", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Given the following implementation using a $4 \\times 1$ multiplexer, what is the function $L(A, B, C, D)$?<pre class="code-block"><code>4:1 MUX: select S1=C, S0=D
  I0 = 0
  I1 = A XOR B
  I2 = (A XOR B)' = A XNOR B
  I3 = 0
  Output: L</code></pre>`,
    options: [
      { key: "a", text: "$\\Sigma m(0, 1, 2, 3)$" },
      { key: "b", text: "$\\Sigma m(5, 6, 8, 11)$" },
      { key: "c", text: "$\\Sigma m(1, 2, 5, 6)$" },
      { key: "d", text: "$\\Sigma m(2, 5, 9, 14)$" }
    ],
    answer: "d",
    solution: `$L = \\overline{C}D(A \\oplus B) + C\\overline{D}(A \\odot B) = \\overline{A}B\\overline{C}D + A\\overline{B}\\,\\overline{C}D + \\overline{A}\\,\\overline{B}C\\overline{D} + ABC\\overline{D} = \\Sigma m(2, 5, 9, 14)$.`
  },
  {
    id: 11130, displayId: "Q30", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `Given the Boolean function $S(P,Q,R)$ as implemented below, what is the function $S$?<pre class="code-block"><code>4:1 MUX: select S1=P, S0=Q
  I0 = R', I1 = 0, I2 = 0, I3 = 1
  Output: S</code></pre>`,
    options: [
      { key: "a", text: "$\\Sigma m(0, 6, 7)$" },
      { key: "b", text: "$\\Sigma m(1, 6, 7)$" },
      { key: "c", text: "$\\Sigma m(1, 2, 3, 4, 5)$" },
      { key: "d", text: "$\\Sigma m(6, 7)$" }
    ],
    answer: "a",
    solution: `$S = \\overline{P}\\,\\overline{Q}\\,\\overline{R} + PQ = m_0 + m_6 + m_7 = \\Sigma m(0, 6, 7)$.`
  },
  {
    id: 11131, displayId: "Q31", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `The logic realized by the circuit shown in figure is:<pre class="code-block"><code>4x1 MUX: select S1=A, S0=B
  I0 = C, I1 = C, I2 = C', I3 = C'
  Output: F</code></pre>`,
    options: [
      { key: "a", text: "$F = A \\cdot C$" },
      { key: "b", text: "$F = A + C$" },
      { key: "c", text: "$F = B \\cdot C$" },
      { key: "d", text: "$F = A \\oplus C$" }
    ],
    answer: "d",
    solution: `$F = \\overline{A}C(\\overline{B} + B) + A\\overline{C}(\\overline{B} + B) = \\overline{A}C + A\\overline{C} = A \\oplus C$.`
  },
  {
    id: 11132, displayId: "Q32", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `The Boolean function realized by the logic circuit shown is:<pre class="code-block"><code>4x1 MUX: select S1=A, S0=B
  I0 = C
  I1 = D
  I2 = C' (C through NOT)
  I3 = (C OR D)' = C'D'
  Output: Y = F(A,B,C,D)</code></pre>`,
    options: [
      { key: "a", text: "$F = \\Sigma m(0,1,3,5,9,10,14)$" },
      { key: "b", text: "$F = \\Sigma m(2,3,5,7,8,12,13)$" },
      { key: "c", text: "$F = \\Sigma m(1,2,4,5,11,14,15)$" },
      { key: "d", text: "$F = \\Sigma m(2,3,5,7,8,9,12)$" }
    ],
    answer: "d",
    solution: `$F = \\overline{A}\\,\\overline{B}C + \\overline{A}BD + A\\overline{B}\\,\\overline{C} + AB\\overline{C}\\,\\overline{D} = \\Sigma m(2, 3, 5, 7, 8, 9, 12)$.`
  },
  {
    id: 11133, displayId: "Q33", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `The circuit shown in figure below is:<pre class="code-block"><code>2x4 DEC: D1=A (MSB), D0=B (LSB)
  Y0 --\\
        )NOR--&gt; F
  Y1 --/</code></pre>`,
    options: [
      { key: "a", text: "$F(A,B) = \\Sigma m(2, 3)$" },
      { key: "b", text: "$F(A,B) = \\Sigma m(1, 3)$" },
      { key: "c", text: "$F(A,B) = \\Sigma m(1, 2)$" },
      { key: "d", text: "$F(A,B) = \\Sigma m(0, 1)$" }
    ],
    answer: "a",
    solution: `$Y_0 = \\overline{A}\\,\\overline{B}$, $Y_1 = \\overline{A}B$. So $F = \\overline{Y_0 + Y_1} = \\overline{\\overline{A}(\\overline{B}+B)} = A = \\Sigma m(2, 3)$.`
  },
  {
    id: 11134, displayId: "Q34", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `Identify which logic gate is implemented by the following Full Adder circuit with inputs $X$, $Y$, and $C_{in} = 0$.`,
    options: [
      { key: "a", text: "$C_{out}$ represents AND" },
      { key: "b", text: "$S$ represents OR" },
      { key: "c", text: "$S$ represents AND" },
      { key: "d", text: "$C_{out}$ represents NAND" }
    ],
    answer: "a",
    solution: `With $C_{in} = 0$, $S = X \\oplus Y$ (XOR) and $C_{out} = XY + 0 = XY$ (AND).`
  },
  {
    id: 11135, displayId: "Q35", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `Identify which logic gate is implemented by the following Full Adder circuit with inputs $X$, $Y = 1$, and $C_{in} = 0$.`,
    options: [
      { key: "a", text: "$C_{out}$ represents NOT" },
      { key: "b", text: "$C_{out}$ represents OR" },
      { key: "c", text: "$S$ represents NOR" },
      { key: "d", text: "$S$ represents NOT" }
    ],
    answer: "d",
    solution: `With $Y = 1$ and $C_{in} = 0$: $S = X \\oplus 1 \\oplus 0 = \\overline{X}$ (NOT gate), and $C_{out} = X$ (buffer).`
  },
  {
    id: 11136, displayId: "Q36", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Find the minimized equations for the following three-half-adder circuit and mark the correct option:<pre class="code-block"><code>HA1(A, B) -&gt; S1, C1
HA2(S1, C) -&gt; D (Sum), E (Carry)
HA3(C, C1) -&gt; F (Sum), G (Carry)</code></pre>`,
    options: [
      { key: "a", text: "$D = (A \\oplus B) \\cdot C'$" },
      { key: "b", text: "$E = ABC + AB'C$" },
      { key: "c", text: "$F = ABC' + A'C + B'C$" },
      { key: "d", text: "$G = A'BC$" }
    ],
    answer: "c",
    solution: `$S_1 = A \\oplus B$, $C_1 = AB$.<br>• $D = A \\oplus B \\oplus C$<br>• $E = (A \\oplus B)C$<br>• $F = AB \\oplus C = AB\\overline{C} + (\\overline{A} + \\overline{B})C = AB\\overline{C} + \\overline{A}C + \\overline{B}C$<br>• $G = ABC$.`
  },
  {
    id: 11137, displayId: "Q37", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `A Boolean function $Y(A, B, C)$ is implemented with 2-input multiplexers as shown below:<pre class="code-block"><code>MUX1 (select B): I0=C, I1=C' --&gt; m
MUX2 (select A): I0=0, I1=m  --&gt; Y</code></pre>What is $Y$?`,
    options: [
      { key: "a", text: "$A\\overline{B}C + AB\\overline{C}$" },
      { key: "b", text: "$ABC + A\\overline{B}\\,\\overline{C}$" },
      { key: "c", text: "$\\overline{A}BC + \\overline{A}\\,\\overline{B}\\,\\overline{C}$" },
      { key: "d", text: "$\\overline{A}\\,\\overline{B}C + \\overline{A}B\\overline{C}$" }
    ],
    answer: "a",
    solution: `Output of first MUX is $m = B\\overline{C} + \\overline{B}C = B \\oplus C$. Output of second MUX is $Y = A \\cdot m + \\overline{A} \\cdot 0 = A\\overline{B}C + AB\\overline{C}$.`
  },
  {
    id: 11138, displayId: "Q38", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `A Boolean function $f(A, B, C, D) = \\Pi M(1, 5, 7, 11, 15)$ is to be implemented using an $8 \\times 1$ multiplexer with select inputs $S_2=A, S_1=B, S_0=C$. Which option gives the correct inputs to $I_0, I_1, I_2, I_3, I_4, I_5, I_6, I_7$ in order?`,
    options: [
      { key: "a", text: "$\\overline{D}, 1, \\overline{D}, \\overline{D}, 1, \\overline{D}, 0, \\overline{D}$" },
      { key: "b", text: "$\\overline{D}, 1, \\overline{D}, D, 1, \\overline{D}, 1, \\overline{D}$" },
      { key: "c", text: "$\\overline{D}, 1, \\overline{D}, D, 1, \\overline{D}, 0, \\overline{D}$" },
      { key: "d", text: "$\\overline{D}, 1, \\overline{D}, \\overline{D}, 1, \\overline{D}, 1, \\overline{D}$" }
    ],
    answer: "d",
    solution: `$f = \\Sigma m(0,2,3,4,6,8,9,10,12,13,14)$. Grouping pairs $(2k, 2k+1)$: $I_0=\\overline{D}$, $I_1=1$, $I_2=\\overline{D}$, $I_3=\\overline{D}$, $I_4=1$, $I_5=\\overline{D}$, $I_6=1$, $I_7=\\overline{D}$.`
  },
  {
    id: 11139, displayId: "Q39", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `For the $4:1$ multiplexer shown below, $R$ (MSB) and $S$ are control bits:<pre class="code-block"><code>I0 = P OR Q'
I1 = P
I2 = P AND Q
I3 = P
Output: Z(P,Q,R,S)</code></pre>The output $Z(P,Q,R,S)$ can be represented by:`,
    options: [
      { key: "a", text: "$Z = \\Sigma m(0, 8, 9, 11, 12, 13, 14, 15)$" },
      { key: "b", text: "$Z = \\Pi M(0, 8, 9, 11, 12, 13, 14, 15)$" },
      { key: "c", text: "$Z = \\Sigma m(1, 2, 3, 4, 5, 6, 7, 10)$" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `$Z = (P + \\overline{Q})\\overline{R}\\,\\overline{S} + P\\overline{R}S + PQR\\overline{S} + PRS = \\Sigma m(8, 12, 0) + \\Sigma m(9, 13) + \\Sigma m(14) + \\Sigma m(11, 15) = \\Sigma m(0, 8, 9, 11, 12, 13, 14, 15)$.`
  },
  {
    id: 11140, displayId: "Q40", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Function implemented by the following $4 \\times 1$ multiplexer circuit is?<pre class="code-block"><code>Select: S1=C, S0=D
I0 = A OR B'
I1 = 0
I2 = A AND B
I3 = A
Output: Y(A,B,C,D)</code></pre>`,
    options: [
      { key: "a", text: "$\\Sigma m(1, 8, 11, 12, 14, 15)$" },
      { key: "b", text: "$\\Sigma m(0, 8, 11, 12, 14, 15)$" },
      { key: "c", text: "$\\Sigma m(5, 8, 11, 12, 13, 14, 15)$" },
      { key: "d", text: "$\\Sigma m(2, 8, 11, 12)$" }
    ],
    answer: "b",
    solution: `$Y = (A + \\overline{B})\\overline{C}\\,\\overline{D} + AB C\\overline{D} + ACD = \\Sigma m(0, 8, 12) + \\Sigma m(14) + \\Sigma m(11, 15) = \\Sigma m(0, 8, 11, 12, 14, 15)$.`
  },
  {
    id: 11141, displayId: "Q41", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 2,
    question: `A four-variable Boolean function $F(U,V,W,X)$ is realized using two $4 \\times 1$ multiplexers:<pre class="code-block"><code>MUX1 (select S1=U, S0=V): I0=0, I1=1, I2=1, I3=0 --&gt; m
MUX2 (select S1=W, S0=X): I0=m, I1=m, I2=0, I3=0 --&gt; F(U,V,W,X)</code></pre>The minimized expression for $F(U,V,W,X)$ is:`,
    options: [
      { key: "a", text: "$(UV + \\overline{U}\\,\\overline{V})\\overline{W}$" },
      { key: "b", text: "$(UV + \\overline{U}\\,\\overline{V})(\\overline{W}\\,\\overline{U} + \\overline{W}X)$" },
      { key: "c", text: "$(U\\overline{V} + \\overline{U}V)\\overline{W}$" },
      { key: "d", text: "$(U\\overline{V} + \\overline{U}V)(\\overline{W}\\,\\overline{X} + \\overline{W}X)$" }
    ],
    answer: ["c", "d"],
    solution: `Output of MUX1 is $m = U\\overline{V} + \\overline{U}V = U \\oplus V$. Output of MUX2 is $F = m(\\overline{W}\\,\\overline{X} + \\overline{W}X) = (U\\overline{V} + \\overline{U}V)\\overline{W}$. Both (c) and (d) are equivalent.`
  },
  {
    id: 11142, displayId: "Q42", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 1,
    question: `Assuming that the inputs are not available in complemented form, the minimum number of 2-input NAND gates required to implement a half adder is ________`,
    answer: "5",
    solution: `An XOR gate needs 4 NAND gates ($n_1 = \\overline{AB}$, $n_2 = \\overline{A n_1}$, $n_3 = \\overline{B n_1}$, $S = \\overline{n_2 n_3}$), and the carry $C = AB = \\overline{n_1}$ reuses $n_1$ with 1 more NAND gate. Total $= 4 + 1 = 5$.`
  },
  {
    id: 11143, displayId: "Q43", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 1,
    question: `Assuming that the inputs are not available in complemented form, the minimum number of 2-input NAND gates required to implement a full adder is ________`,
    answer: "9",
    solution: `Two 4-NAND XOR blocks (sharing internal terms) plus 1 NAND gate to combine the intermediate carries: $4 + 4 + 1 = 9$ two-input NAND gates.`
  },
  {
    id: 11144, displayId: "Q44", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 1,
    question: `Assuming that the inputs are not available in complemented form, the minimum number of 2-input NOR gates required to implement a half adder is ________`,
    answer: "5",
    solution: `With 2-input NOR gates: $n_1 = \\overline{A+B}$, $n_2 = \\overline{A+n_1}$, $n_3 = \\overline{B+n_1}$, $C = \\overline{n_2 + n_3} = AB$ (Wait: $n_2 = \\overline{A}\\cdot B$, $n_3 = A\\cdot\\overline{B}$ so $n_4 = \\overline{n_2+n_3} = A \\odot B$ and $n_5 = \\overline{n_4} = A \\oplus B$, while $C = \\overline{A+B}$ is wrong — standard 5-NOR HA computes $A' = \\overline{A+A}$, $B' = \\overline{B+B}$, $C = \\overline{A'+B'} = AB$, $D = \\overline{A+B}$, $S = \\overline{C+D} = A \\oplus B$). Total $= 5$.`
  },
  {
    id: 11145, displayId: "Q45", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 1,
    question: `Assuming that the inputs are not available in complemented form, the minimum number of 2-input NOR gates required to implement a full adder is ________`,
    answer: "9",
    solution: `A full adder can be built minimally using 9 two-input NOR gates (4 for $A \\oplus B$ with $\\overline{A+B}$ and $AB$ available, plus 5 for the second stage with $C_{in}$).`
  },
  {
    id: 11146, displayId: "Q46", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 2,
    question: `For a straightforward two-level implementation (with NOT gates required to invert input variables) of a full adder using AND, OR, and NOT gates only, the number of gates required will be ________`,
    answer: "12",
    solution: `Carry $C_{out} = AB + BC + CA$ requires 3 AND + 1 OR = 4 gates. Sum $S = A'B'C + A'BC' + AB'C' + ABC$ requires 3 NOT (to invert $A, B, C$) + 4 AND + 1 OR = 8 gates. Total $= 4 + 8 = 12$ gates.`
  },
  {
    id: 11147, displayId: "Q47", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 1,
    question: `Suppose that the carry output of a full adder is implemented in two-level gate realization using NAND gates only. Assume that the propagation delay of a 2-input gate is 1 nsec, and that of a 3-input gate is 1.5 nsec. The total propagation delay to generate the carry will be ________ nsec.`,
    answer: "2.5",
    solution: `Two-level AND–OR ($AB + BC + CA$) converts to three 2-input NAND gates in parallel (1 nsec) feeding one 3-input NAND gate (1.5 nsec). Total delay $= 1 + 1.5 = 2.5\\text{ nsec}$.`
  },
  {
    id: 11148, displayId: "Q48", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `For a 4-bit ripple carry adder (using full adders), if $A = (15)_{10}$ and $B = (13)_{10}$ (with $C_0 = 0$), find the value of final carry with sum $(C_4 S_3 S_2 S_1 S_0)$ and intermediate carries $(C_3 C_2 C_1)$.`,
    options: [
      { key: "a", text: "$C_4 S_3 S_2 S_1 S_0 = 10101$ and $C_3 C_2 C_1 = 110$" },
      { key: "b", text: "$C_4 S_3 S_2 S_1 S_0 = 10101$ and $C_3 C_2 C_1 = 111$" },
      { key: "c", text: "$C_4 S_3 S_2 S_1 S_0 = 11100$ and $C_3 C_2 C_1 = 111$" },
      { key: "d", text: "$C_4 S_3 S_2 S_1 S_0 = 11100$ and $C_3 C_2 C_1 = 110$" }
    ],
    answer: "c",
    solution: `$A = 1111_2$, $B = 1101_2$.<br>• Bit 0: $1+1+0 \\Rightarrow S_0=0, C_1=1$<br>• Bit 1: $1+0+1 \\Rightarrow S_1=0, C_2=1$<br>• Bit 2: $1+1+1 \\Rightarrow S_2=1, C_3=1$<br>• Bit 3: $1+1+1 \\Rightarrow S_3=1, C_4=1$.<br>So $C_4 S_3 S_2 S_1 S_0 = 11100$ and $C_3 C_2 C_1 = 111$.`
  },
  {
    id: 11149, displayId: "Q49", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 1,
    question: `Consider a 4-bit adder with inputs $A = \\{A_3 A_2 A_1 A_0\\}$ and $B = \\{B_3 B_2 B_1 B_0\\}$. For which of the following input conditions would **no** carry-out be generated? (Assume $C_{in} = 0$.)`,
    options: [
      { key: "a", text: "$A = 1011,\\; B = 0101$" },
      { key: "b", text: "$A = 1011,\\; B = 0001$" },
      { key: "c", text: "$A = 1011,\\; B = 0100$" },
      { key: "d", text: "$A = 1001,\\; B = 0101$" }
    ],
    answer: ["b", "c", "d"],
    solution: `A 4-bit adder generates a carry-out iff $A + B \\ge 16$.<br>(a) $11 + 5 = 16$ (carry-out = 1).<br>(b) $11 + 1 = 12$ (no carry).<br>(c) $11 + 4 = 15$ (no carry).<br>(d) $9 + 5 = 14$ (no carry).`
  },
  {
    id: 11150, displayId: "Q50", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 1,
    question: `If $A = 1010$ and $B = 1000$ (leftmost bit is MSB) are fed to a ripple carry adder where the time required to generate a carry bit is 1 unit and the time to generate the sum is 2 units, then the time required for the carry-out to settle to its final value is ________`,
    answer: "1",
    solution: `Since $A_3 = B_3 = 1$, the MSB stage is in generate mode ($G_3 = 1$) and no lower stage generates or propagates a carry. Only the final full adder needs 1 unit to produce $C_{out} = 1$.`
  },
  {
    id: 11151, displayId: "Q51", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 2,
    question: `Consider a standard full adder built with two XOR gates ($S = (A \\oplus B) \\oplus C_0$), two AND gates, and one OR gate ($C_1 = AB + C_0(A \\oplus B)$). Assume each logic gate has a delay of 2 ns. What is the worst-case propagation delay on $C_1$ due to a change in $C_0$ (with $A, B$ unchanged)?`,
    options: [
      { key: "a", text: "2 ns" },
      { key: "b", text: "4 ns" },
      { key: "c", text: "6 ns" },
      { key: "d", text: "8 ns" }
    ],
    answer: "b",
    solution: `Because $A$ and $B$ do not change, $A \\oplus B$ and $AB$ are already stable (1st-level delay is not incurred). A change in $C_0$ passes through the 2nd-level AND gate (2 ns) and the 3rd-level OR gate (2 ns): $2 + 2 = 4\\text{ ns}$.`
  },
  {
    id: 11152, displayId: "Q52", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 2,
    question: `Using the same full adder as Q51 (each logic gate has a delay of 2 ns), an 8-bit ripple carry adder is constructed by connecting each output carry to the next input carry. What is the total propagation delay (in ns) from the input carry bit $C_0$ to the output carry bit $C_7$? ________`,
    answer: "30",
    solution: `The PDF interprets $C_7$ as the carry-out of the 7th full adder (index 6): 1st full adder takes 3 gate delays ($3 \\times 2 = 6\\text{ ns}$) to generate its carry, and the next 6 stages each take 2 gate delays ($6 \\times 2 \\times 2 = 24\\text{ ns}$). Total $= 6 + 24 = 30\\text{ ns}$.`
  },
  {
    id: 11153, displayId: "Q53", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 1,
    question: `Assume that for a full adder implementation, the delay for sum and carry generation are 6 nsec and 4 nsec respectively. The worst-case delay of a 16-bit ripple carry adder will be ________ nsec.`,
    answer: "66",
    solution: `Total delay $= (n - 1) t_c + \\max(t_s, t_c) = 15 \\times 4 + \\max(6, 4) = 60 + 6 = 66\\text{ nsec}$.`
  },
  {
    id: 11154, displayId: "Q54", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `A 16-bit ripple carry adder is realized using 16 identical full adders (FA). The carry propagation delay of each FA is 12 ns and the sum propagation delay of each FA is 15 ns. The worst-case delay (in ns) of this 16-bit adder will be:`,
    options: [
      { key: "a", text: "190 ns" },
      { key: "b", text: "195 ns" },
      { key: "c", text: "245 ns" },
      { key: "d", text: "250 ns" }
    ],
    answer: "b",
    solution: `Worst-case delay $= (16 - 1) \\times 12 + \\max(15, 12) = 180 + 15 = 195\\text{ ns}$.`
  },
  {
    id: 11155, displayId: "Q55", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 2,
    question: `If you are given the $N$-bit sum ($S$) and carry ($C_o$) of adding two $N$-bit numbers $A$ and $B$ with $C_{in} = 0$, what can be said about the sum and carry when $\\sim A$ and $\\sim B$ (bitwise complements) are fed to the adder?`,
    options: [
      { key: "a", text: "Carry-out should be $\\sim C_o$ when $C_{in} = 1$" },
      { key: "b", text: "Sum should be $\\sim S$ when $C_{in} = 0$" },
      { key: "c", text: "Carry-out should be $\\sim C_o$ when $C_{in} = 0$" },
      { key: "d", text: "Sum should be $\\sim S$ when $C_{in} = 1$" }
    ],
    answer: ["a", "d"],
    solution: `$(\\sim A) + (\\sim B) + 1 = (2^N - 1 - A) + (2^N - 1 - B) + 1 = (2^{N+1} - 1) - (A + B)$. Thus every output bit — both the $N$-bit sum and the carry-out — is the bitwise complement of $(A + B)$. So (a) and (d) are true. (For (c), $A=0000, B=1111$ gives $C_{out}=0$ in both cases.)`
  },
  {
    id: 11156, displayId: "Q56", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `When two 8-bit numbers $A_7 \\dots A_0$ and $B_7 \\dots B_0$ in 2's complement representation (with $A_0, B_0$ as LSBs) are added using a ripple-carry adder, the sum bits are $S_7 \\dots S_0$ and the carry bits are $C_7 \\dots C_0$. An overflow is said to have occurred if:`,
    options: [
      { key: "a", text: "the carry bit $C_7$ is 1" },
      { key: "b", text: "all the carry bits $(C_7, \\dots, C_0)$ are 1" },
      { key: "c", text: "$(A_7 \\cdot B_7 \\cdot S_7' + A_7' \\cdot B_7' \\cdot S_7)$ is 1" },
      { key: "d", text: "$(A_0 \\cdot B_0 \\cdot S_0' + A_0' \\cdot B_0' \\cdot S_0)$ is 1" }
    ],
    answer: "c",
    solution: `Signed overflow occurs when adding two numbers of the same sign produces a result of the opposite sign: both negative ($A_7=B_7=1$) giving positive ($S_7=0$), or both positive ($A_7=B_7=0$) giving negative ($S_7=1$).`
  },
  {
    id: 11157, displayId: "Q57", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 2,
    question: `Which of the following is/are true about an $N$-bit ripple adder that employs a full adder with the following properties:<br>1. Time to generate a carry-out is identical to the time required to propagate the carry-in.<br>2. Time to generate the sum bit is twice the time required to generate the carry-out.`,
    options: [
      { key: "a", text: "The worst-case delay is when the LSB is in generate mode and the remaining full adders are in propagate mode" },
      { key: "b", text: "The worst-case delay is when the center bit is in generating mode" },
      { key: "c", text: "The worst-case delay is when all $N$ full adders are in propagate mode" },
      { key: "d", text: "The worst-case delay is when the MSB is in generate mode" }
    ],
    answer: ["a", "c"],
    solution: `Since carry generate time equals carry propagate time, the worst-case critical path occurs whenever a carry must travel through all $N$ stages: either generated at the LSB and propagated through the remaining $N-1$ stages (a), or propagated through all $N$ stages (c).`
  },
  {
    id: 11158, displayId: "Q58", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 2,
    question: `A half adder is implemented with XOR and AND gates. A full adder is implemented with two half adders and one OR gate. Consider the propagation delay of an XOR gate is twice that of an AND/OR gate, and the propagation delay of an AND/OR gate is $1.2\\;\\mu\\text{s}$. A 4-bit ripple-carry binary adder is implemented using full adders. What is the total propagation time (numeric value) according to the PDF solution? ________<br><em>(PDF printed options: (a) 19.2 ms, (b) 19.5 ms, (c) 4.8 ms, (d) 9.6 ms; PDF answer: None (12 ns).)</em>`,
    answer: "12",
    accept: ["12", "12.0"],
    solution: `Delay of 1st FA to generate carry $= t_{XOR} + t_{AND} + t_{OR} = 2.4 + 1.2 + 1.2 = 4.8$. Each of the remaining $n - 1 = 3$ FAs propagates the carry in $t_{AND} + t_{OR} = 1.2 + 1.2 = 2.4$. Total $= 4.8 + 3 \\times 2.4 = 12$.<br><strong>PDF quirk:</strong> The printed answer is <code>None (12ns)</code> — the problem says $1.2\\;\\mu\\text{s}$ and asks for $\\mu\\text{s}$, options print <code>ms</code>, and the solution prints <code>12ns</code> (exact numeric value is $12\\;\\mu\\text{s}$).`
  },
  {
    id: 11159, displayId: "Q59", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `Consider a two-level logic implementation of the look-ahead carry generator. Assume all $P_i$ and $G_i$ are available, and AND/OR gates can have any number of inputs. The number of AND gates and OR gates needed to implement the look-ahead carry generator for an $n$-bit adder are:`,
    options: [
      { key: "a", text: "$n$ and $(n+1)/2$" },
      { key: "b", text: "$n(n+1)/2$ and $n$" },
      { key: "c", text: "$(n+1)/2$ and $n$" },
      { key: "d", text: "$n$ and $n(n+1)/2$" }
    ],
    answer: "b",
    solution: `$C_1$ needs 1 AND, $C_2$ needs 2 ANDs, ..., $C_n$ needs $n$ ANDs $\\Rightarrow \\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$ AND gates. Each carry $C_1 \\dots C_n$ needs 1 OR gate $\\Rightarrow n$ OR gates.`
  },
  {
    id: 11160, displayId: "Q60", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 2,
    question: `A 4-bit carry look-ahead adder is designed using AND, OR, NOT, NAND, NOR gates only. Assuming all inputs are available in both complemented and un-complemented forms, the delay of each gate is 2 time units, and the carry network uses two-level AND–OR logic, what is the overall propagation delay of the adder? ________`,
    answer: "14",
    solution: `Using basic gates only (no XOR gate): generating $P_i = A_i\\overline{B_i} + \\overline{A_i}B_i$ takes 2 levels, carry look-ahead network takes 2 levels, and the final sum $S_i = P_i \\oplus C_i = P_i\\overline{C_i} + \\overline{P_i}C_i$ takes 3 levels (1 for $\\overline{C_i}$, 1 for AND, 1 for OR). Total $= 2 + 2 + 3 = 7$ levels $\\times 2 = 14$ time units.`
  },
  {
    id: 11161, displayId: "Q61", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 1,
    question: `For some stage $FA_i$ in a carry look-ahead adder, which of the following statements is/are **false**?`,
    options: [
      { key: "a", text: "The carry generate function $G_i$ will be 1 if both inputs $A_i$ and $B_i$ are 1." },
      { key: "b", text: "The carry propagate function $P_i$ will be 1 if at least one of the inputs $A_i$ and $B_i$ is 1." },
      { key: "c", text: "The carry generate function $G_i$ will be 1 if exactly one of the inputs $A_i$ and $B_i$ is 1." },
      { key: "d", text: "None of the above" }
    ],
    answer: ["b", "c"],
    solution: `$G_i = A_i \\cdot B_i$ is 1 when both $A_i$ and $B_i$ are 1, so (a) is true and (c) is false. In this PDF's definition, $P_i = A_i \\oplus B_i$ is 1 when **exactly one** of $A_i, B_i$ is 1, so (b) is false.`
  },
  {
    id: 11162, displayId: "Q62", subject: "Digital Logic", topic: "Combinational Circuits", type: "MSQ", marks: 1,
    question: `Which of the following statements are true for a carry look-ahead adder?`,
    options: [
      { key: "a", text: "The carry generate function specifies the condition when a full adder stage can generate a carry irrespective of its carry input." },
      { key: "b", text: "The carry generate function specifies the condition when a full adder stage can generate a carry considering its carry input." },
      { key: "c", text: "The carry propagate function specifies the condition when a carry input can propagate to the carry output in a full adder stage." },
      { key: "d", text: "The cost of the carry look-ahead circuit increases rapidly with increase in the number of bits." }
    ],
    answer: ["a", "c", "d"],
    solution: `$G_i = A_i B_i$ is independent of $C_i$, so (a) is true and (b) is false. (c) is true by definition of $P_i$. (d) is true because gate count grows quadratically as $n(n+1)/2$ AND gates and $n$ OR gates.`
  },
  {
    id: 11163, displayId: "Q63", subject: "Digital Logic", topic: "Combinational Circuits", type: "NAT", marks: 2,
    question: `A 16-bit adder is designed by cascading four 4-bit carry look-ahead adder (CLA) modules. If the delay of a 4-bit CLA module (including carry generate and propagate circuits) is 15 nanoseconds, and the delay of an exclusive-OR gate is 7 nanoseconds, the worst-case delay of the adder (in ns) will be ________`,
    answer: "39",
    solution: `Carry generation delay per 4-bit block $= 15 - 7 = 8\\text{ ns}$. Total delay $= (16/4 - 1) \\times 8 + 15 = 3 \\times 8 + 15 = 39\\text{ ns}$.`
  },
  {
    id: 11164, displayId: "Q64", subject: "Digital Logic", topic: "Combinational Circuits", type: "MCQ", marks: 1,
    question: `Compared with an $n$-bit ripple-carry adder, an $n$-bit carry look-ahead adder:`,
    options: [
      { key: "a", text: "reduces delay while increasing complexity (of the circuit)" },
      { key: "b", text: "reduces delay and reduces complexity" },
      { key: "c", text: "increases delay and increases complexity" },
      { key: "d", text: "increases delay but reduces complexity" }
    ],
    answer: "a",
    solution: `Carry look-ahead eliminates sequential carry rippling (reducing delay), but requires $\\frac{n(n+1)}{2}$ AND gates and $n$ OR gates with high fan-in (increasing circuit complexity).`
  }
];
