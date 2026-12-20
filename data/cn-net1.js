window.CN_NET1 = [
  {
    id: 10401, displayId: "Q1", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `The uppermost layer implemented by routers is?`,
    options: [
      { key: "a", text: "Application layer" },
      { key: "b", text: "Transport layer" },
      { key: "c", text: "Network layer" },
      { key: "d", text: "Data link layer" }
    ],
    answer: "c",
    solution: `Routers operate up to the <b>Network layer</b> (Layer 3) to inspect IP headers and forward packets between networks.`
  },
  {
    id: 10402, displayId: "Q2", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Using the limited broadcast address, a host can send a packet to _______ on _______.`,
    options: [
      { key: "a", text: "One specific host; the same network" },
      { key: "b", text: "All other hosts; the same network" },
      { key: "c", text: "One specific host; a remote network" },
      { key: "d", text: "All other hosts; a remote network" }
    ],
    answer: "b",
    solution: `The limited broadcast address (<code>255.255.255.255</code>) addresses all hosts on the <b>same (local) network</b> and is not forwarded by routers.`
  },
  {
    id: 10403, displayId: "Q3", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Assume that source S and destination D are connected through two intermediate routers labelled R1 and R2. Determine how many times each packet has to visit the network layer and the data link layer during a transmission from S to D.`,
    options: [
      { key: "a", text: "Network layer – 4 times and Data link layer – 4 times" },
      { key: "b", text: "Network layer – 4 times and Data link layer – 3 times" },
      { key: "c", text: "Network layer – 4 times and Data link layer – 6 times" },
      { key: "d", text: "Network layer – 2 times and Data link layer – 6 times" }
    ],
    answer: "c",
    solution: `Path: S → R1 → R2 → D (4 nodes, 3 links). Each packet visits the <b>Network layer 4 times</b> (S, R1, R2, D) and the <b>Data link layer 6 times</b> (send/receive on each of the 3 links).`
  },
  {
    id: 10404, displayId: "Q4", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In Distance Vector routing, each node periodically shares its routing table with _______ and whenever there is a change. Select the correct statement for the blank space.`,
    options: [
      { key: "a", text: "Every router in the network" },
      { key: "b", text: "Its immediate neighbours" },
      { key: "c", text: "One neighbour" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `In Distance Vector routing, each router exchanges its distance vector only with its <b>immediate neighbours</b>.`
  },
  {
    id: 10405, displayId: "Q5", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 2,
    question: `[MSQ] Consider the following statements:<br>1. The use of split-horizon and poison-reverse in a distance-vector protocol always successfully prevent the count-to-infinity problem.<br>2. Link state protocol creates more routing messages than similar distance vector protocols.<br>3. Both link state and distance vector protocols end up storing the same state at each node – the next hop for each destination and an associated route metric.<br>4. Link-state protocols do not suffer from the count-to-infinity problem.<br>Which of the above statements is/are true?`,
    options: [
      { key: "a", text: "Statement 1" },
      { key: "b", text: "Statement 2" },
      { key: "c", text: "Statement 3" },
      { key: "d", text: "Statement 4" }
    ],
    answer: ["b", "d"],
    solution: `Split-horizon/poison-reverse only prevents 2-node loops (not larger cycles), so 1 is false. Link state floods LSPs across the whole network (more messages) and avoids count-to-infinity, so <b>2 and 4</b> are true. Link state also stores the full topology graph, not just next-hop/metric.`
  },
  {
    id: 10406, displayId: "Q6", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 2,
    question: `[MSQ] Under some conditions, a distance vector protocol finding minimum cost paths suffers from the “count-to-infinity” problem. Which of the following statements is/are TRUE?<br>1. The count-to-infinity problem may arise in a distance vector protocol when the network gets disconnected.<br>2. The count-to-infinity problem may arise in a distance vector protocol even when the network never gets disconnected.<br>3. The “split horizon” technique always enables a distance vector protocol to converge without counting to infinity.<br>4. The “path vector” enhancement to a distance vector protocol always enables the protocol to converge without counting to infinity.`,
    options: [
      { key: "a", text: "Statement 1" },
      { key: "b", text: "Statement 2" },
      { key: "c", text: "Statement 3" },
      { key: "d", text: "Statement 4" }
    ],
    answer: ["c"],
    solution: `Printed answer key gives <b>c</b> (statement 3). <i>Note:</i> In standard networking theory, statements 1, 2, and 4 are actually true while split horizon (3) does not always prevent count-to-infinity in loops of 3 or more nodes.`
  },
  {
    id: 10407, displayId: "Q7", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following is/are true?`,
    options: [
      { key: "a", text: "The count-to-infinity problem in Distance Vector (DV) routing protocols occurs when a new node joins the subnet" },
      { key: "b", text: "When DV routing is used, nodes do not learn the complete topology of the network" },
      { key: "c", text: "DV routing nodes determines the shortest path to any destination" },
      { key: "d", text: "In the link state (LS) approach nodes exchange topology information only with their neighbours" }
    ],
    answer: ["b", "c"],
    solution: `In DV routing, nodes only know distance/next-hop vectors (not the full topology) and converge to shortest paths via Bellman-Ford. Count-to-infinity happens on link/node failure, not joining; LS floods to all nodes. Thus <b>b and c</b>.`
  },
  {
    id: 10408, displayId: "Q8", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 2,
    question: `[MSQ] Two popular routing algorithms are Distance Vector (DV) and Link State (LS) routing. Which of the following is/are true?<br>(S1) Count to infinity is a problem only with DV and not LS routing.<br>(S2) In LS, the shortest path algorithm is run only at one node.<br>(S3) In DV, the shortest path algorithm is run only at one node.<br>(S4) DV requires lesser number of network messages than LS.`,
    options: [
      { key: "a", text: "S1" },
      { key: "b", text: "S2" },
      { key: "c", text: "S3" },
      { key: "d", text: "S4" }
    ],
    answer: ["a", "b"],
    solution: `Printed answer key gives <b>S1 and S2</b> (<code>a, b</code>). <i>Note:</i> Count-to-infinity is indeed a DV problem (S1 true); in LS each router runs Dijkstra locally for its own view, and DV generally sends fewer messages than LS flooding (S4 is often considered true in other texts).`
  },
  {
    id: 10409, displayId: "Q9", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In a link-state routing protocol:`,
    options: [
      { key: "a", text: "A node informs only its neighbours about changes to the state of any of its links." },
      { key: "b", text: "The state of a link is dynamically queried to determine whether data can be routed through it." },
      { key: "c", text: "The state of a link will change based on the state of other links that share the same node." },
      { key: "d", text: "All nodes get updates on node connectivity so each node can build a full graph of the network." }
    ],
    answer: "d",
    solution: `Link-state protocols flood link-state packets to all routers so each router builds the complete topology graph and runs Dijkstra's algorithm.`
  },
  {
    id: 10410, displayId: "Q10", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `If delays are recorded as 8-bit numbers in a 50-router network, and link state packets are exchanged twice a second, how much bandwidth per (full duplex) line is taken by the link state routing algorithm? Assume each router has three lines to other routers. ________ (in bps)`,
    answer: "96",
    solution: `Each router records 3 neighbour delays × 8 bits = 24 bits. Exchanged 2 times/sec per direction on a full-duplex line: $24 \\times 2 \\times 2 = 96\\text{ bps}$ (matching printed key <b>96</b>).`
  },
  {
    id: 10411, displayId: "Q11", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `The routers A, B, C, D, and E are fully connected, and table below gives the symmetric cost of the link between each pair.<pre class="code-block"><code>    A   B   C   D
E   2   7   3   6
D   8   2   2
C   6   3
B   9</code></pre>After the distance vector routing protocol has been stabilized, a packet is sent from A to B. What path does it take?`,
    options: [
      { key: "a", text: "A→E→D→B" },
      { key: "b", text: "A→C→B" },
      { key: "c", text: "A→D→B" },
      { key: "d", text: "A→E→C→B" }
    ],
    answer: "d",
    solution: `Costs: A→B = 9; A→C→B = 6+3 = 9; A→D→B = 8+2 = 10; A→E→D→B = 2+6+2 = 10; A→E→C→B = 2+3+3 = <b>8</b>. Shortest path is <b>A→E→C→B</b>.`
  },
  {
    id: 10412, displayId: "Q12", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `A network with four routers A, B, C, D uses Distance Vector Routing. The distance table for the router A is &lt;0 1 4 100&gt;. Router A receives from B the vector &lt;1 0 1 1&gt;. What is the updated distance table for router A?`,
    options: [
      { key: "a", text: "&lt;0,1,2,3&gt;" },
      { key: "b", text: "&lt;0,1,3,2&gt;" },
      { key: "c", text: "&lt;0,2,2,2&gt;" },
      { key: "d", text: "&lt;0,1,2,2&gt;" }
    ],
    answer: "d",
    solution: `Cost(A,B) = 1. Adding 1 to B's vector &lt;1,0,1,1&gt; gives &lt;2,1,2,2&gt;. Taking elementwise min with A's &lt;0,1,4,100&gt; yields <b>&lt;0,1,2,2&gt;</b>.`
  },
  {
    id: 10413, displayId: "Q13", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `When compensating for link cost changes in the distance vector algorithm, it can generally be said that:`,
    options: [
      { key: "a", text: "Increased costs are propagated quickly, i.e., “bad news” travels fast" },
      { key: "b", text: "Decreased costs are propagated rapidly, i.e., “good news” travels fast" },
      { key: "c", text: "Decreased costs do not converge" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `In Distance Vector routing, <b>good news (decreased costs) travels fast</b>, while bad news (increased costs / failures) travels slowly (count-to-infinity).`
  },
  {
    id: 10414, displayId: "Q14", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `<b>Data for Q14–Q15:</b> Consider two networks: network I (linear chain A — B — C) and network II (triangle D — E — F — D). The Distance Vector Protocol is used in both networks. Advertisements are sent every 5 time steps, all links are fully functional and there is no delay in the links. Nodes take zero time to process advertisements once they receive them. The HELLO protocol runs every time step so any changes in link connectivity are reflected in the next DV advertisement. We count time steps from t=0.<br><br>Consider the following table with missing values W, X, Y and Z:<pre class="code-block"><code>Event                              | Number of time steps
A's routing table has entry for B  | W
A's routing table has entry for C  | X
D's routing table has entry for E  | Y
F's routing table has entry for D  | Z</code></pre>The missing values of W, X, Y and Z respectively will be:`,
    options: [
      { key: "a", text: "5, 5, 10, 5" },
      { key: "b", text: "5, 10, 10, 5" },
      { key: "c", text: "5, 5, 10, 5" },
      { key: "d", text: "5, 10, 5, 5" }
    ],
    answer: "d",
    solution: `Direct neighbours (A–B, D–E, F–D) learn of each other at the first advertisement at $t = 5$. Node A learns about 2-hop node C at the second advertisement at $t = 10$. Thus <b>5, 10, 5, 5</b>.`
  },
  {
    id: 10415, displayId: "Q15", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `Now assume the link B-C fails at t = 51 and link D-E fails at t = 71 time steps. Consider the following table with missing values X, Y and Z:<pre class="code-block"><code>Event                                         | Number of time steps
B's advertisements reflect C is unreachable   | X
A's routing table reflects C is unreachable   | Y
D's routing table reflects a new route for E  | Z</code></pre>The missing values of X, Y and Z respectively will be:`,
    options: [
      { key: "a", text: "51, 55, 71" },
      { key: "b", text: "51, 56, 76" },
      { key: "c", text: "55, 55, 75" },
      { key: "d", text: "56, 56, 76" }
    ],
    answer: "c",
    solution: `Advertisements occur at multiples of 5. Link B–C fails at $t=51$, so B advertises C unreachable at $t=55$, and with zero link/processing delay A updates at $t=55$. Link D–E fails at $t=71$, so D learns the new route via F at $t=75$. Thus <b>55, 55, 75</b>.`
  },
  {
    id: 10416, displayId: "Q16", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `<b>Data for Q16–Q18:</b> Consider the network with links A–B (5), B–C (18), A–D (15), B–D (10), C–D (5), C–E (11), D–E (17). The initial distance vectors (A, B, C, D, E) at round 1 are:<br>A: (0, 5, ∞, 15, ∞), B: (5, 0, 18, 10, ∞), C: (0, 18, 0, 5, 11), D: (15, 10, 5, 0, 17), E: (∞, ∞, 11, 17, 0).<br>(Note: C's entry for A is printed as 0 in the PDF, actually ∞.) All links are symmetric. In each round, nodes exchange their distance vectors with immediate neighbours and update.<br><br>The routing table of node E after one round of the algorithm:`,
    options: [
      { key: "a", text: "(∞, 29, 11, 17, 0)" },
      { key: "b", text: "(32, 29, 11, 16, 0)" },
      { key: "c", text: "(32, 27, 11, 17, 0)" },
      { key: "d", text: "(32, 27, 11, 16, 0)" }
    ],
    answer: "d",
    solution: `E's neighbours are C (cost 11) and D (cost 17). From C: (∞, 18, 0, 5, 11) + 11 = (∞, 29, 11, 16, 22). From D: (15, 10, 5, 0, 17) + 17 = (32, 27, 22, 17, 34). Elementwise min with E's (∞, ∞, 11, 17, 0) gives <b>(32, 27, 11, 16, 0)</b>.`
  },
  {
    id: 10417, displayId: "Q17", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `Using the same network and rules as Q16, the routing table of node E after two rounds of the algorithm:`,
    options: [
      { key: "a", text: "(∞, 29, 11, 17, 0)" },
      { key: "b", text: "(31, 26, 11, 16, 0)" },
      { key: "c", text: "(32, 27, 11, 17, 0)" },
      { key: "d", text: "(32, 26, 11, 16, 0)" }
    ],
    answer: "b",
    solution: `After round 1, C learns D's vector so C→B = 5+10 = 15 and C→A = 5+15 = 20. In round 2, E via C gets (11+20, 11+15, 11, 11+5, 0) = <b>(31, 26, 11, 16, 0)</b>.`
  },
  {
    id: 10418, displayId: "Q18", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `Using the same network as Q16, assume that round number starts from 1. After how many rounds have routes stabilized? ________`,
    answer: "4",
    solution: `With shortest paths spanning up to 4 hops (e.g., A–B–D–C–E), all distance vectors converge and stabilize after <b>4</b> rounds.`
  },
  {
    id: 10419, displayId: "Q19", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `<b>Data for Q19–Q20:</b> Consider a network of five routers with symmetric link costs: R1–R3 (7), R1–R2 (3), R2–R3 (2), R3–R5 (1), R2–R4 (5), R4–R5 (9). Initially (0th iteration) each node knows only the cost to itself. At each iteration, a node exchanges its minimum cost vector with its neighbours.<br><br>The cost of router R1 and R4 in the distance vector of R5 router after the 3rd iteration respectively is:`,
    options: [
      { key: "a", text: "8, 9" },
      { key: "b", text: "8, 8" },
      { key: "c", text: "6, 9" },
      { key: "d", text: "∞, 9" }
    ],
    answer: "c",
    solution: `Iter 1: R5 learns R3(1), R4(9). R3 learns R1(7), R2(2), R5(1). R2 learns R1(3), R3(2), R4(5). Iter 2: R5 gets R1=8, R2=3 via R3; R2 updates R1=3, R4=5. Iter 3: R3 gets R1=5 (via R2), R4=7 (via R2); R5 gets R1=1+5=<b>6</b> (via R3→R2→R1), R4=min(9, 1+7=8 or direct 9). Printed key gives <b>c (6, 9)</b>.`
  },
  {
    id: 10420, displayId: "Q20", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `Now assume that the link between R3 and R5 fails (note: printed text says R2 and R5, diagram removes R3–R5), leaving R1–R3(7), R1–R2(3), R2–R3(2), R2–R4(5), R4–R5(9). Using your final distance vector from the previous question as the 0th iteration, how many iterations does it take for the distance vector algorithm to converge on a new distance vector (not including the 0th iteration)? ________`,
    answer: "7",
    solution: `Following the printed answer key, the distance vector algorithm takes <b>7</b> iterations to converge after the link failure.`
  },
  {
    id: 10421, displayId: "Q21", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `Consider a 7-node network with links: (1,2)=2, (2,3)=1, (3,4)=8, (4,5)=1, (1,5)=4, (5,6)=2, (5,7)=1, (6,7)=4, (1,7)=3. A synchronous distance vector algorithm starts with each node knowing only the cost to its immediate neighbours. What is the maximum number of iterations required until the distributed algorithm converges? ________`,
    answer: "2",
    solution: `Since nodes already start with immediate neighbour costs (1-hop paths) and every shortest path in this graph has at most 3 hops, at most <b>2</b> additional iterations are required for convergence.`
  },
  {
    id: 10422, displayId: "Q22", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `<b>Data for Q22–Q25:</b> Consider a network with nodes B, A, C, D, E, F connected in a chain B—A(0.1), A—C(1), C—D(1), D—E(1), E—F(0.1), plus two shortcut links A—E(0.9) and B—F(0.1). Time is slotted ($t = 1, 2, 3, \\dots$); each node sends its distance vector at the start of a slot and it arrives at the end of that slot.<br><br>After three time slots the distance of node D in the distance vector of E is ________`,
    answer: "1",
    solution: `E and D are directly connected with link weight <b>1</b> (shortest path E–D = 1).`
  },
  {
    id: 10423, displayId: "Q23", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `Using the same network as Q22, after how many time slots does the distance vector of A converge? ________`,
    answer: "4",
    solution: `The shortest path from A to D is A→B(0.1)→F(0.1)→E(0.1)→D(1) = 1.3 (4 hops), so A's distance vector converges after <b>4</b> time slots.`
  },
  {
    id: 10424, displayId: "Q24", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `Assume that link BF is so congested that it takes two timeslots to traverse (a DV sent at the start of slot $j$ arrives at the end of slot $j+1$). All other links take 1 slot. After how many time slots does the distance vector of A converge? ________`,
    answer: "5",
    solution: `Because the 4-hop shortest path A–B–F–E–D uses link BF (which adds 1 extra slot of delay), A's distance vector converges after $4 + 1 = 5$ time slots.`
  },
  {
    id: 10425, displayId: "Q25", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `Assume that the cost/weight of link AC is 0.5, while the cost/weight of link BF is 1 (all other weights unchanged: AB=0.1, CD=1, DE=1, EF=0.1, AE=0.9). How many iterations are required, in this case, for A's distance vector to converge? ________`,
    answer: "2",
    solution: `Now the shortest paths from A are: B(0.1), C(0.5), D(0.5+1=1.5), E(0.9), F(0.9+0.1=1.0). Every shortest path has at most 2 hops, so A's distance vector converges in <b>2</b> iterations.`
  },
  {
    id: 10426, displayId: "Q26", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In the IPv4 addressing format, the number of networks allowed under Class A addresses is:`,
    options: [
      { key: "a", text: "$2^7$" },
      { key: "b", text: "$2^8$" },
      { key: "c", text: "$2^{24}$" },
      { key: "d", text: "$2^{31}$" }
    ],
    answer: "a",
    solution: `Class A has leading bit <code>0</code> and 7 remaining network bits, giving $2^7$ networks (128).`
  },
  {
    id: 10427, displayId: "Q27", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In the IPv4 addressing format, the number of networks allowed under Class B addresses is:`,
    options: [
      { key: "a", text: "$2^{14}$" },
      { key: "b", text: "$2^{16}$" },
      { key: "c", text: "$2^{30}$" },
      { key: "d", text: "$2^{31}$" }
    ],
    answer: "a",
    solution: `Class B has leading bits <code>10</code> and 14 remaining network bits, giving $2^{14}$ networks.`
  },
  {
    id: 10428, displayId: "Q28", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In the IPv4 addressing format, the number of networks allowed under Class C addresses is:`,
    options: [
      { key: "a", text: "$2^{21}$" },
      { key: "b", text: "$2^{24}$" },
      { key: "c", text: "$2^8$" },
      { key: "d", text: "$2^{29}$" }
    ],
    answer: "a",
    solution: `Class C has leading bits <code>110</code> and 21 remaining network bits, giving $2^{21}$ networks.`
  },
  {
    id: 10429, displayId: "Q29", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In the IPv4 addressing format, the number of addresses per network allowed under Class A addresses is:`,
    options: [
      { key: "a", text: "$2^7$" },
      { key: "b", text: "$2^8$" },
      { key: "c", text: "$2^{24}$" },
      { key: "d", text: "$2^{24} - 2$" }
    ],
    answer: "c",
    solution: `Class A has 24 host bits, so total addresses per network $= 2^{24}$. (Usable hosts would be $2^{24}-2$.)`
  },
  {
    id: 10430, displayId: "Q30", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In the IPv4 addressing format, the number of addresses per network allowed under Class B addresses is:`,
    options: [
      { key: "a", text: "$2^{14} - 2$" },
      { key: "b", text: "$2^{16} - 2$" },
      { key: "c", text: "$2^{16}$" },
      { key: "d", text: "$2^{31}$" }
    ],
    answer: "c",
    solution: `Class B has 16 host bits, so total addresses per network $= 2^{16}$.`
  },
  {
    id: 10431, displayId: "Q31", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In the IPv4 addressing format, the number of addresses per network allowed under Class C addresses is:`,
    options: [
      { key: "a", text: "$2^{21}$" },
      { key: "b", text: "$2^{24}$" },
      { key: "c", text: "$2^8 - 2$" },
      { key: "d", text: "$2^8$" }
    ],
    answer: "d",
    solution: `Class C has 8 host bits, so total addresses per network $= 2^8 = 256$.`
  },
  {
    id: 10432, displayId: "Q32", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Gate@zeal Institute has been assigned the Class B network address 165.87.0.0. Gate@zeal needs to divide the network into eight subnets. What subnet mask should be applied to the network to provide the most hosts per subnet?`,
    options: [
      { key: "a", text: "255.255.192.0" },
      { key: "b", text: "255.255.224.0" },
      { key: "c", text: "255.255.240.0" },
      { key: "d", text: "255.255.248.0" }
    ],
    answer: "c",
    solution: `Printed answer key gives <b>c (255.255.240.0)</b>. <i>Note:</i> In CIDR, 8 subnets require 3 bits ($2^3 = 8$), giving <code>255.255.224.0</code> (/19). Under legacy all-0s/all-1s subnet exclusion, 4 bits (/20 = <code>255.255.240.0</code>) gives $16 - 2 = 14$ usable subnets.`
  },
  {
    id: 10433, displayId: "Q33", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `Which address could be the beginning address of a block of 32 classless addresses?`,
    options: [
      { key: "a", text: "2.4.6.5" },
      { key: "b", text: "2.4.6.16" },
      { key: "c", text: "2.4.6.64" },
      { key: "d", text: "2.4.6.128" }
    ],
    answer: ["c", "d"],
    solution: `The starting address of a block of 32 must be divisible by 32. Both <code>64</code> and <code>128</code> are divisible by 32, so <b>c and d</b>.`
  },
  {
    id: 10434, displayId: "Q34", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Which address could be the beginning address of a block of 256 classless addresses?`,
    options: [
      { key: "a", text: "2.4.6.65" },
      { key: "b", text: "2.4.6.257" },
      { key: "c", text: "2.4.6.0" },
      { key: "d", text: "2.4.6.64" }
    ],
    answer: "c",
    solution: `A block of 256 addresses must start at an address whose last octet is <code>0</code> (divisible by 256): <b>2.4.6.0</b>.`
  },
  {
    id: 10435, displayId: "Q35", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `What is the first address of a block of classless addresses if one of the addresses is 12.2.2.76/27?`,
    options: [
      { key: "a", text: "12.2.2.0" },
      { key: "b", text: "12.2.2.32" },
      { key: "c", text: "12.2.2.64" },
      { key: "d", text: "12.2.2.65" }
    ],
    answer: "c",
    solution: `A <code>/27</code> block has size $2^{32-27} = 32$. Multiples of 32: 0, 32, 64, 96. Since $64 \\le 76 &lt; 96$, the first address is <b>12.2.2.64</b>.`
  },
  {
    id: 10436, displayId: "Q36", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Find the number of addresses in a block of classless addresses if one of the addresses is 12.2.2.7/24.`,
    options: [
      { key: "a", text: "32" },
      { key: "b", text: "64" },
      { key: "c", text: "256" },
      { key: "d", text: "512" }
    ],
    answer: "c",
    solution: `Number of addresses $= 2^{32-24} = 2^8 = 256$.`
  },
  {
    id: 10437, displayId: "Q37", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `What is the last address of a block of classless addresses if one of the addresses is 12.2.2.127/28?`,
    options: [
      { key: "a", text: "12.2.2.16" },
      { key: "b", text: "12.2.2.112" },
      { key: "c", text: "12.2.2.127" },
      { key: "d", text: "12.2.2.255" }
    ],
    answer: "c",
    solution: `A <code>/28</code> block has size 16. The block containing 127 is <code>112–127</code>, so the last address is <b>12.2.2.127</b>.`
  },
  {
    id: 10438, displayId: "Q38", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?`,
    options: [
      { key: "a", text: "/20" },
      { key: "b", text: "/24" },
      { key: "c", text: "/25" },
      { key: "d", text: "/23" }
    ],
    answer: "b",
    solution: `To create 10 subnets, borrow $\\lceil \\log_2 10 \\rceil = 4$ bits. New prefix length $= 20 + 4 = 24$ (<code>/24</code>).`
  },
  {
    id: 10439, displayId: "Q39", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Which of the following is a broadcast address?`,
    options: [
      { key: "a", text: "192.168.246.0/24" },
      { key: "b", text: "192.168.246.254/24" },
      { key: "c", text: "192.168.246.255/24" },
      { key: "d", text: "192.168.0.256/24" }
    ],
    answer: "c",
    solution: `For a <code>/24</code> network, the directed broadcast address has all 8 host bits set to 1: <b>192.168.246.255/24</b>.`
  },
  {
    id: 10440, displayId: "Q40", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `An organization has been assigned the class B network address: 140.25.0.0 and it needs to create a set of subnets that support up to 25 hosts on each subnet. What is the subnet mask you would use to do this?`,
    options: [
      { key: "a", text: "255.255.0.0" },
      { key: "b", text: "255.255.248.0" },
      { key: "c", text: "255.255.255.0" },
      { key: "d", text: "255.255.255.224" }
    ],
    answer: "d",
    solution: `Up to 25 usable hosts requires $2^h - 2 \\ge 25 \\Rightarrow h = 5$ host bits. Prefix $= 32 - 5 = 27$, which is <code>255.255.255.224</code>.`
  },
  {
    id: 10441, displayId: "Q41", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `Two computers C1 and C2 are configured as follows:<br>&bull; C1 has IP address 203.197.2.53/17<br>&bull; C2 has IP address 203.197.75.201/18<br>Which one of the following statements is true?`,
    options: [
      { key: "a", text: "C1 and C2 both assume they are on the same network" },
      { key: "b", text: "C2 assumes C1 is on same network, but C1 assumes C2 is on a different network" },
      { key: "c", text: "C1 assumes C2 is on same network, but C2 assumes C1 is on a different network" },
      { key: "d", text: "C1 and C2 both assume they are on different networks." }
    ],
    answer: "c",
    solution: `C1's <code>/17</code> mask covers 3rd octet 0–127, so C1 thinks C2 (75) is on the same network. C2's <code>/18</code> mask covers 3rd octet 64–127, so C2 thinks C1 (2) is on a different network. Thus <b>c</b>.`
  },
  {
    id: 10442, displayId: "Q42", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `<b>Data for Q42–Q43:</b> Suppose that there are 6 billion people in the world, and each person has 1000 communicating devices.<br><br>How many bits are required to assign a unique host address to each communicating device?`,
    options: [
      { key: "a", text: "42" },
      { key: "b", text: "43" },
      { key: "c", text: "10" },
      { key: "d", text: "11" }
    ],
    answer: "b",
    solution: `Total devices $= 6 \\times 10^9 \\times 10^3 = 6 \\times 10^{12}$. Since $2^{42} \\approx 4.4 \\times 10^{12} &lt; 6 \\times 10^{12} &lt; 2^{43}$, we need <b>43</b> bits.`
  },
  {
    id: 10443, displayId: "Q43", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Suppose that each device attaches to a single network and that each network on average has 10000 devices. How many bits are required to provide unique network IDs to each network?`,
    options: [
      { key: "a", text: "22" },
      { key: "b", text: "21" },
      { key: "c", text: "23" },
      { key: "d", text: "30" }
    ],
    answer: "d",
    solution: `Number of networks $= 6 \\times 10^{12} / 10^4 = 6 \\times 10^8$, which needs $\\lceil \\log_2(6 \\times 10^8) \\rceil = 30$ bits (<b>d</b>).`
  },
  {
    id: 10444, displayId: "Q44", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `<b>Data for Q44–Q46:</b> Consider an organization granted the block 130.56.0.0/16. The administrator wants to create 1024 subnets.<br><br>The number of assignable hosts in each subnet is ________.`,
    answer: "62",
    solution: `1024 subnets $= 2^{10}$ takes 10 bits, so prefix $= 16+10 = 26$. Remaining host bits $= 6$, giving $2^6 - 2 = 62$ assignable hosts per subnet.`
  },
  {
    id: 10445, displayId: "Q45", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `For the organization in Q44 (130.56.0.0/16 divided into 1024 subnets), the first and the last address in the first subnet is:`,
    options: [
      { key: "a", text: "First address = 130.56.0.0/26; Last address = 130.56.0.63/26" },
      { key: "b", text: "First address = 130.56.0.0/27; Last address = 130.56.0.31/27" },
      { key: "c", text: "First address = 130.56.0.64/26; Last address = 130.56.0.63/26" },
      { key: "d", text: "First address = 130.56.0.64/27; Last address = 130.56.0.31/27" }
    ],
    answer: "a",
    solution: `Each <code>/26</code> subnet has 64 addresses. The first subnet spans <b>130.56.0.0/26</b> to <b>130.56.0.63/26</b>.`
  },
  {
    id: 10446, displayId: "Q46", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `For the organization in Q44 (130.56.0.0/16 divided into 1024 subnets), the first and the last address in the last subnet is:`,
    options: [
      { key: "a", text: "First address = 130.56.255.128/26; Last address = 130.56.255.255/26" },
      { key: "b", text: "First address = 130.56.255.224/27; Last address = 130.56.255.255/27" },
      { key: "c", text: "First address = 130.56.255.192/26; Last address = 130.56.255.255/26" },
      { key: "d", text: "First address = 130.56.255.224/27; Last address = 130.56.255.255/27" }
    ],
    answer: "c",
    solution: `The last <code>/26</code> subnet spans the final 64 addresses: <b>130.56.255.192/26</b> to <b>130.56.255.255/26</b>.`
  },
  {
    id: 10447, displayId: "Q47", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `In a block of addresses, we know the IP address of one host is 25.34.99.56/20. What is the first address (network address) and the last address (limited broadcast address) in this block?`,
    options: [
      { key: "a", text: "First address = 25.34.0.0/20; Last address = 25.34.255.255/20" },
      { key: "b", text: "First address = 25.34.99.0/20; Last address = 25.34.255.255/20" },
      { key: "c", text: "First address = 25.34.96.0/20; Last address = 25.34.111.255/20" },
      { key: "d", text: "First address = 25.34.96.0/20; Last address = 25.34.255.255/20" }
    ],
    answer: "c",
    solution: `Mask for <code>/20</code> is <code>255.255.240.0</code>. <code>99 &amp; 240 = 96</code>, and block size in 3rd octet is 16 (96..111). Thus <b>25.34.96.0/20</b> to <b>25.34.111.255/20</b>.`
  },
  {
    id: 10448, displayId: "Q48", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `In a block of addresses, we know the IP address of one host is 182.44.82.16/26. What is the first address (network address) and the last address (limited broadcast address) in this block?`,
    options: [
      { key: "a", text: "First address = 182.44.82.0/26; Last address = 182.44.255.255/26" },
      { key: "b", text: "First address = 182.44.82.0/26; Last address = 182.44.82.255/26" },
      { key: "c", text: "First address = 182.44.82.16/26; Last address = 182.44.82.255/26" },
      { key: "d", text: "First address = 182.44.82.0/26; Last address = 182.44.82.63/26" }
    ],
    answer: "d",
    solution: `A <code>/26</code> block has 64 addresses. Since $0 \\le 16 \\le 63$, the block is <b>182.44.82.0/26</b> to <b>182.44.82.63/26</b>.`
  },
  {
    id: 10449, displayId: "Q49", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `An ISP is granted a block of addresses starting with 190.100.0.0/16 (65,536 addresses). The ISP needs to distribute these addresses to three groups of customers as follows:<br>a. The first group has 64 customers; each needs approximately 256 addresses.<br>b. The second group has 128 customers; each needs approximately 128 addresses.<br>c. The third group has 128 customers; each needs approximately 64 addresses.<br>The prefix length (number of 1’s in the subnet mask) for first, second and third group respectively is:`,
    options: [
      { key: "a", text: "18, 18, 19" },
      { key: "b", text: "25, 25, 25" },
      { key: "c", text: "25, 26, 27" },
      { key: "d", text: "24, 25, 26" }
    ],
    answer: "d",
    solution: `256 addresses $= 2^8 \\Rightarrow /24$; 128 addresses $= 2^7 \\Rightarrow /25$; 64 addresses $= 2^6 \\Rightarrow /26$. Prefix lengths: <b>24, 25, 26</b>.`
  },
  {
    id: 10450, displayId: "Q50", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `An ISP is granted a block of addresses starting with 120.60.4.0/22. The ISP wants to distribute these blocks to 100 organizations with each organization receiving just eight addresses. How many addresses are left with the ISP after these allocations? ________`,
    answer: "224",
    solution: `Total addresses $= 2^{32-22} = 1024$. Allocated $= 100 \\times 8 = 800$. Remaining $= 1024 - 800 = 224$.`
  }
];
