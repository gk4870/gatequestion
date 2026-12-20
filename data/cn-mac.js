window.CN_MAC = [
  {
    id: 10301, displayId: "Q1", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `Suppose that the ALOHA protocol is used to share a 56 kbps satellite channel. Suppose that frames are 1000 bits long. Find the maximum throughput of the system in frames/second.__________`,
    answer: "10",
    solution: `Frame rate $= \\dfrac{56000}{1000} = 56$ frames/s. Pure ALOHA max efficiency $= \\dfrac{1}{2e} \\approx 0.184$. Max throughput $= 56 \\times 0.184 \\approx 10.3 \\approx 10$ frames/s.`
  },
  {
    id: 10302, displayId: "Q2", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `Suppose that the slotted ALOHA protocol is used to share a 56 kbps satellite channel. Suppose that frames are 1000 bits long. Find the maximum throughput of the system in frames/second.__________`,
    answer: "20",
    solution: `Slotted ALOHA max efficiency $= \\dfrac{1}{e} \\approx 0.368$. Max throughput $= 56 \\times 0.368 \\approx 20.6 \\approx 20$ frames/s.`
  },
  {
    id: 10303, displayId: "Q3", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 2,
    question: `<i>(Common Data Q3–Q6)</i> Suppose three active nodes – nodes A, B, and C – are competing for access to a channel. Assume that time is divided into slots and each node has an infinite number of packets to send. Each node attempts to transmit in each slot with probability $p$. The first slot is numbered slot 1, the second slot is numbered slot 2, and so on.<br><br>What is the probability $P_1$ that node A succeeds for the first time in slot 4?`,
    options: [
      { key: "a", text: "$p(1 - p)^2$" },
      { key: "b", text: "$3p(1 - p)^2$" },
      { key: "c", text: "$p(1 - p)^2(1 - p(1 - p)^2)^3$" },
      { key: "d", text: "$(1 - 3p(1 - p)^3)^2 \\times 3p(1 - p)^3$" }
    ],
    answer: "c",
    solution: `Probability A succeeds in a slot $= p(1-p)^2$. A fails in slots 1, 2, 3 and succeeds in slot 4: $p(1-p)^2(1 - p(1-p)^2)^3$.`
  },
  {
    id: 10304, displayId: "Q4", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `<i>(Common Data Q3–Q6: Three nodes A, B, C, each transmits with probability $p$ per slot.)</i><br><br>What is the probability $P_2$ that some node (either A, B or C) succeeds in slot 3?`,
    options: [
      { key: "a", text: "$p(1 - p)^2$" },
      { key: "b", text: "$3p(1 - p)^2$" },
      { key: "c", text: "$p(1 - p)^2(1 - p(1 - p)^2)^3$" },
      { key: "d", text: "$(1 - 3p(1 - p)^3)^2 \\times 3p(1 - p)^3$" }
    ],
    answer: "b",
    solution: `Since the three mutually exclusive events (A succeeds, B succeeds, C succeeds) each have probability $p(1-p)^2$, $P_2 = 3p(1-p)^2$.`
  },
  {
    id: 10305, displayId: "Q5", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 2,
    question: `<i>(Common Data Q3–Q6: Three nodes A, B, C, each transmits with probability $p$ per slot.)</i><br><br>What is the probability $P_3$ that the first success occurs in slot 3?`,
    options: [
      { key: "a", text: "$p(1 - p)^2$" },
      { key: "b", text: "$3p(1 - p)^2$" },
      { key: "c", text: "$p(1 - p)^2(1 - p(1 - p)^2)^3$" },
      { key: "d", text: "$(1 - 3p(1 - p)^2)^2 \\times {}^3C_1\\, p(1 - p)^2$" }
    ],
    answer: "d",
    solution: `No node succeeds in slots 1 and 2, and one node succeeds in slot 3: $(1 - 3p(1-p)^2)^2 \\cdot 3p(1-p)^2$.`
  },
  {
    id: 10306, displayId: "Q6", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `<i>(Common Data Q3–Q6: Three nodes A, B, C, each transmits with probability $p$ per slot.)</i><br><br>What is the efficiency $E$ of this three-node system (all nodes succeed)?`,
    options: [
      { key: "a", text: "$p(1 - p)^2$" },
      { key: "b", text: "$3p(1 - p)^2$" },
      { key: "c", text: "$p(1 - p)^2(1 - p(1 - p)^2)^3$" },
      { key: "d", text: "$(1 - p(1 - p)^2)^3$" }
    ],
    answer: "b",
    solution: `Efficiency is the probability that exactly one node transmits successfully in a slot: $E = 3p(1-p)^2$.`
  },
  {
    id: 10307, displayId: "Q7", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `<i>(Common Data Q7–Q10)</i> There are 5 stations in a slotted LAN. Each station attempts to transmit with a probability $0.5$ in each time slot. Then find probability:<br><br>That exactly one station transmits in a given time slot? __________`,
    answer: "0.15625",
    solution: `$P(X = 1) = \\binom{5}{1}(0.5)^1(0.5)^4 = \\dfrac{5}{32} = 0.15625$.`
  },
  {
    id: 10308, displayId: "Q8", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `<i>(Common Data Q7–Q10: 5 stations, $p = 0.5$ per slot.)</i><br><br>That no station transmits in a given time slot? _________`,
    answer: "0.03125",
    solution: `$P(X = 0) = (0.5)^5 = \\dfrac{1}{32} = 0.03125$.`
  },
  {
    id: 10309, displayId: "Q9", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `<i>(Common Data Q7–Q10: 5 stations, $p = 0.5$ per slot.)</i><br><br>That at least two station transmits in a given time slot? __________`,
    answer: "0.8125",
    solution: `$P(X \\ge 2) = 1 - P(0) - P(1) = 1 - \\dfrac{1}{32} - \\dfrac{5}{32} = \\dfrac{26}{32} = 0.8125$.`
  },
  {
    id: 10310, displayId: "Q10", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `<i>(Common Data Q7–Q10: 5 stations, $p = 0.5$ per slot.)</i><br><br>That all station transmits in a given time slot? ___________`,
    answer: "0.03125",
    solution: `$P(X = 5) = (0.5)^5 = \\dfrac{1}{32} = 0.03125$.`
  },
  {
    id: 10311, displayId: "Q11", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `<i>(Common Data Q11–Q13)</i> Consider the following multiple access scheme that combines TDMA and slotted ALOHA. There are 30 users, separated into two groups, one of 4 users and the other of 26 users. Even time slots (i.e., 0, 2, 4, ...) are reserved for the 4-user group. Odd time slots (i.e., 1, 3, 5, ...) are reserved for the 26-user group. Contention within each group is resolved by the slotted ALOHA protocol. The optimal $p$ is $1/N$, where $N$ is the total number of nodes in particular group. Assume that every user always has something to send and in each group the users use the optimal probability.<br><br>What is the probability of successful transmission in even slot?`,
    options: [
      { key: "a", text: "$(3/4)^3$" },
      { key: "b", text: "$(1/4)^4$" },
      { key: "c", text: "$(25/26)^{25}$" },
      { key: "d", text: "$(1/26)^{26}$" }
    ],
    answer: "a",
    solution: `For $N = 4$ and $p = 1/4$: $P_{\\text{even}} = 4 \\cdot \\dfrac{1}{4} \\cdot \\left(1 - \\dfrac{1}{4}\\right)^3 = (3/4)^3$.`
  },
  {
    id: 10312, displayId: "Q12", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `<i>(Common Data Q11–Q13: TDMA + slotted ALOHA; 4 users on even slots, 26 users on odd slots, optimal $p = 1/N$.)</i><br><br>What is the probability of successful transmission in odd slot?`,
    options: [
      { key: "a", text: "$(3/4)^3$" },
      { key: "b", text: "$(1/4)^4$" },
      { key: "c", text: "$(25/26)^{25}$" },
      { key: "d", text: "$(1/26)^{26}$" }
    ],
    answer: "c",
    solution: `For $N = 26$ and $p = 1/26$: $P_{\\text{odd}} = 26 \\cdot \\dfrac{1}{26} \\cdot \\left(1 - \\dfrac{1}{26}\\right)^{25} = (25/26)^{25}$.`
  },
  {
    id: 10313, displayId: "Q13", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `<i>(Common Data Q11–Q13: TDMA + slotted ALOHA; 4 users on even slots, 26 users on odd slots, optimal $p = 1/N$.)</i><br><br>What is the overall throughput of the system?`,
    options: [
      { key: "a", text: "$[(1/4) + (1/26)^{26}]$" },
      { key: "b", text: "$[(3/4)^3 + (25/26)^{25}]$" },
      { key: "c", text: "$(1/2)[(1/4)^4 + (1/26)^{26}]$" },
      { key: "d", text: "$(1/2)[(3/4)^3 + (25/26)^{25}]$" }
    ],
    answer: "d",
    solution: `Half the slots are even and half are odd, so overall throughput $= \\dfrac{1}{2}[(3/4)^3 + (25/26)^{25}]$.`
  },
  {
    id: 10314, displayId: "Q14", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Which one of the following is the multiple access protocol for channel access control?`,
    options: [
      { key: "a", text: "CSMA/CD" },
      { key: "b", text: "CSMA/CA" },
      { key: "c", text: "both (a) and (b)" },
      { key: "d", text: "none of the mentioned" }
    ],
    answer: "c",
    solution: `Both <b>CSMA/CD</b> (Ethernet) and <b>CSMA/CA</b> (Wi-Fi) are multiple access protocols for channel access control.`
  },
  {
    id: 10315, displayId: "Q15", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `In the _________ method, after the station finds the line idle, it sends its frame immediately. If the line is not idle, it continuously senses the line until it finds it idle.`,
    options: [
      { key: "a", text: "non-persistent" },
      { key: "b", text: "1-persistent" },
      { key: "c", text: "p-persistent" },
      { key: "d", text: "none of the above" }
    ],
    answer: "b",
    solution: `In <b>1-persistent CSMA</b>, a station continuously senses a busy channel and transmits immediately (probability 1) once it becomes idle.`
  },
  {
    id: 10316, displayId: "Q16", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `In the ________method, a station that has a frame to send senses the line. If the line is idle, it sends immediately. If the line is not idle, it waits a random amount of time and then senses the line again.`,
    options: [
      { key: "a", text: "non-persistent" },
      { key: "b", text: "1-persistent" },
      { key: "c", text: "p-persistent" },
      { key: "d", text: "none of the above" }
    ],
    answer: "a",
    solution: `In <b>non-persistent CSMA</b>, if the channel is busy, the station backs off for a random time before sensing again.`
  },
  {
    id: 10317, displayId: "Q17", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Automatic repeat request error management mechanism is provided by`,
    options: [
      { key: "a", text: "logical link control sub layer" },
      { key: "b", text: "media access control sub layer" },
      { key: "c", text: "network interface control sub layer" },
      { key: "d", text: "none of the mentioned" }
    ],
    answer: "a",
    solution: `ARQ (flow and error control) is handled by the <b>Logical Link Control (LLC)</b> sublayer.`
  },
  {
    id: 10318, displayId: "Q18", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MSQ", marks: 2,
    question: `[MSQ]<br>Consider the following statements about the CSMA/CD process is/are true:`,
    options: [
      { key: "a", text: "After a collision occurs, devices must synchronize to find a predetermined time to wait before trying to transmit again." },
      { key: "b", text: "After a collision occurs, devices independently choose a random time to wait before trying to transmit again." },
      { key: "c", text: "The algorithm never permits collisions to happen." },
      { key: "d", text: "Multiple hosts can transmit data simultaneously." },
      { key: "e", text: "The hosts must wait until the media is not in use before transmitting." }
    ],
    answer: ["b", "d"],
    solution: `Per the printed answer key: <b>(b), (d)</b> (note: statement (e) is also true in CSMA/CD since hosts sense the carrier and wait until idle before transmitting).`
  },
  {
    id: 10319, displayId: "Q19", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Select all correct statement(s) regarding data link layer protocols and MAC sub-layer protocols.<br>1. If the physical layer is very reliable and can always provide correct transmission, flow control will be unnecessary at the data link layer.<br>2. The MAC sub-layer protocol is to solve channel contention among multiple hosts and decide who gets to use the channel in a broadcast network.<br>3. The purpose of a MAC sub-layer protocol is to solve contention among multiple hosts, so error control is not required`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "2 and 3 only" },
      { key: "c", text: "1 and 3 only" },
      { key: "d", text: "2 only" }
    ],
    answer: "d",
    solution: `Only statement <b>2</b> is true. Flow control is still needed even on a reliable link (to prevent buffer overflow), and error control may still be needed.`
  },
  {
    id: 10320, displayId: "Q20", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `A 1 km long broadcast LAN has 10 Mbps ($10^7$ bps) bandwidth and uses CSMA/CD. The signal travels along the wire at $2 \\times 10^8$ m/s. What is the minimum frame size that can be used on this network? _________bits`,
    answer: "100",
    solution: `$T_p = \\dfrac{1000}{2 \\times 10^8} = 5\\ \\mu\\text{s}$. Minimum frame size $L_{\\min} = 2T_p \\times B = 2(5\\ \\mu\\text{s})(10\\text{ Mbps}) = 100$ bits.`
  },
  {
    id: 10321, displayId: "Q21", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `What is the minimum frame size of a 1 Gbps CSMA/CD LAN with 57 nodes over a wire that is 500 meters long? Assume that the speed of light in the medium is 6 microseconds per Km.`,
    options: [
      { key: "a", text: "12Kbits" },
      { key: "b", text: "6Kbits" },
      { key: "c", text: "9Kbits" },
      { key: "d", text: "10Kbits" }
    ],
    answer: "b",
    solution: `$T_p = 0.5\\text{ km} \\times 6\\ \\mu\\text{s/km} = 3\\ \\mu\\text{s}$. $L_{\\min} = 2T_p \\times B = 2(3\\ \\mu\\text{s})(10^9) = 6000$ bits = <b>6 Kbits</b>.`
  },
  {
    id: 10322, displayId: "Q22", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `Consider a CSMA/CD network that transmits data at a rate of 100 Mbps ($10^8$ bits per second) over a 1 km (kilometre) cable with no repeaters. If the minimum frame size required for this network is 1250 bytes, what is the signal speed (km/sec) in the cable?____________`,
    answer: "20000",
    solution: `$T_t = \\dfrac{1250 \\times 8}{10^8} = 100\\ \\mu\\text{s} = 2T_p \\implies T_p = 50\\ \\mu\\text{s}$.<br>Speed $v = \\dfrac{1\\text{ km}}{50 \\times 10^{-6}\\text{ s}} = 20000$ km/s.`
  },
  {
    id: 10323, displayId: "Q23", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `Suppose the round trip time for a 10 Mbps LAN having 48-bit jamming signal is 46.4 $\\mu$s. The minimum frame size (in bytes) is:__________`,
    answer: "64",
    solution: `Minimum frame bits $= \\text{RTT} \\times B + \\text{jam} = (46.4\\ \\mu\\text{s})(10\\text{ Mbps}) + 48 = 464 + 48 = 512$ bits $= 64$ bytes.`
  },
  {
    id: 10324, displayId: "Q24", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 2,
    question: `The following waveform belongs to an IEEE Manchester encoded binary data stream. Determine the beginning and end of bit periods and give the data sequence.<br><i>(Refer to the waveform diagram on Page 26 of the Questions PDF.)</i>`,
    options: [
      { key: "a", text: "111010001010" },
      { key: "b", text: "000101110101" },
      { key: "c", text: "000110001010" },
      { key: "d", text: "111001110101" }
    ],
    answer: "a",
    solution: `In IEEE 802.3 Manchester encoding, a low-to-high transition at mid-bit represents <code>1</code> and a high-to-low transition represents <code>0</code>. Reading each bit period yields <code>111010001010</code>.`
  },
  {
    id: 10325, displayId: "Q25", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `How many of the following sequences could be IEEE Manchester-coded (where H stands for “high level” and L for “low level”)? You may assume that the sequence starts at the beginning of a bit.________<br>(i) <code>LHHLLHLLHL</code><br>(ii) <code>HLLHHLHLHL</code><br>(iii) <code>LLHLLHLHHL</code><br>(iv) <code>HLLHLHHHLH</code><br>(v) <code>HLHLHLHHHL</code>`,
    answer: "1",
    solution: `A valid Manchester sequence must have a transition (<code>LH</code> or <code>HL</code>) inside every 2-symbol bit period. Checking pairs:<br>(i) <code>LH|HL|LH|LL|HL</code> (invalid: <code>LL</code>)<br>(ii) <code>HL|LH|HL|HL|HL</code> (<b>valid!</b>)<br>(iii) <code>LL|HL|LH|LH|HL</code> (invalid: <code>LL</code>)<br>(iv) <code>HL|LH|LH|HH|LH</code> (invalid: <code>HH</code>)<br>(v) <code>HL|HL|HL|HH|HL</code> (invalid: <code>HH</code>).<br>Only <b>1</b> sequence is valid.`
  },
  {
    id: 10326, displayId: "Q26", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `Consider a 100 Mbps LAN. Suppose the maximum propagation delay between any two nodes on the LAN is 0.512 microseconds. What is the efficiency of this LAN? Assume a frame length of 64 bytes.____%`,
    answer: "83.33",
    accept: ["83.33", "60.83", "66.67"],
    solution: `<b>Note:</b> The printed answer key for Q26 is <b>blank</b>.<br>$T_t = \\dfrac{64 \\times 8}{100 \\times 10^6} = 5.12\\ \\mu\\text{s}$, $T_p = 0.512\\ \\mu\\text{s}$, $a = \\dfrac{T_p}{T_t} = 0.1$.<br>Using $\\eta = \\dfrac{1}{1 + 2a} = \\dfrac{1}{1.2} = 83.33\\%$ (with CSMA/CD factor $6.44a$: $\\dfrac{1}{1 + 0.644} = 60.83\\%$).`
  },
  {
    id: 10327, displayId: "Q27", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `In a circuit switching network, suppose there are 4 hops between two end systems. If the propagation delay per hop is equal to 0.001 seconds. What is the total propagation delay in seconds to send a call request signal?`,
    options: [
      { key: "a", text: "0.003" },
      { key: "b", text: "0.004" },
      { key: "c", text: "0.005" },
      { key: "d", text: "0.008" }
    ],
    answer: "b",
    solution: `Total propagation delay $= 4 \\times 0.001 = 0.004$ seconds.`
  },
  {
    id: 10328, displayId: "Q28", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MSQ", marks: 2,
    question: `[MSQ]<br>Binary exponential backoff is a mechanism used in some MAC protocols. Which of the following statements is/are correct?`,
    options: [
      { key: "a", text: "It ensures that two nodes that experience a collision in a time slot will never collide with each other when they each retry that packet." },
      { key: "b", text: "It ensures that two or more nodes that experience a collision in a time slot will experience a lower probability of colliding with each other when they each retry that packet." },
      { key: "c", text: "It can be used with slotted Aloha but not with carrier sense multiple access." },
      { key: "d", text: "Over short time scales, it improves the fairness of the throughput achieved by different nodes compared to not using the mechanism." }
    ],
    answer: ["b"],
    solution: `Binary exponential backoff doubles the contention window after each collision, thereby <b>reducing the probability of repeated collisions</b> (it does not eliminate them completely).`
  },
  {
    id: 10329, displayId: "Q29", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MSQ", marks: 1,
    question: `[MSQ]<br>In an CSMA/CD local area network, which one of the following statements is/are TRUE?`,
    options: [
      { key: "a", text: "A station stops to sense the channel once it starts transmitting a frame." },
      { key: "b", text: "The purpose of the jamming signal is to pad the frames that are smaller than the minimum frame size." },
      { key: "c", text: "A station continues to transmit the packet even after the collision is detected." },
      { key: "d", text: "The exponential back-off mechanism reduces the probability of collision on retransmissions." }
    ],
    answer: ["d"],
    solution: `Only <b>(d)</b> is true. Stations continue sensing while transmitting (for collision detection), stop immediately upon detecting a collision, and use the jam signal to ensure all nodes detect the collision.`
  },
  {
    id: 10330, displayId: "Q30", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `A and B are the only two stations on an CSMA/CD LAN. Each has a steady queue of frames to send. Both A and B attempt to transmit a frame, collide, and A wins the first back-off race. At the end of this successful transmission by A, both A and B attempt to transmit and collide. The probability that A wins the second back-off race is _________(Rounded off to three decimal place)`,
    answer: "0.625",
    solution: `After winning once, A's backoff count resets to $k=1$ (picks from $\\{0, 1\\}$); B is on its 2nd collision $k=2$ (picks from $\\{0, 1, 2, 3\\}$). Total outcomes $= 2 \\times 4 = 8$. A wins if $K_A &lt; K_B$: $(0,1),(0,2),(0,3),(1,2),(1,3)$ = 5 cases. Probability $= 5/8 = 0.625$.`
  },
  {
    id: 10331, displayId: "Q31", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `A and B are the only two stations on an CSMA/CD LAN. Each has a steady queue of frames to send. Both A and B attempt to transmit a frame, collide, and A wins the first back-off race. At the end of this successful transmission by A, both A and B attempt to transmit and collide. The probability that B wins the second back-off race is ________(Rounded off to three decimal place)`,
    answer: "0.125",
    solution: `B wins if $K_B &lt; K_A$: only $(K_A, K_B) = (1, 0)$ = 1 case out of 8. Probability $= 1/8 = 0.125$.`
  },
  {
    id: 10332, displayId: "Q32", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Suppose that a message of size 5000 bits is to be sent through a packet switching network. What is the required number of packets if the packet size is 1000 bits (of which there are 200 overhead bits)?`,
    options: [
      { key: "a", text: "8" },
      { key: "b", text: "7" },
      { key: "c", text: "6" },
      { key: "d", text: "5" }
    ],
    answer: "b",
    solution: `Usable payload per packet $= 1000 - 200 = 800$ bits. Number of packets $= \\lceil 5000 / 800 \\rceil = \\lceil 6.25 \\rceil = 7$.`
  },
  {
    id: 10333, displayId: "Q33", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `We would like to transfer 20 KB file across a network from node A to node F. Packets have a length of 1 KB (neglecting header). The path from node A to node D passes through 3 links, and 2 intermediate nodes. Each of the links is a 10 km optical fiber with a rate of 10 Mbps. The 2 intermediate nodes are store-and-forward switches and each intermediate node must perform a 25 $\\mu$sec routing table look up after receiving a complete packet before it can begin sending it on the outgoing link. How long (in msec) does it take to send the entire file across the network? (Assume the propagation speed through optical fiber is $2 \\times 10^8$ m/sec)._________(Rounded off to two decimal places)`,
    answer: "18.22",
    solution: `Per packet: $T_t = \\dfrac{1024 \\times 8}{10^7} = 0.8192\\text{ ms}$, $T_p = \\dfrac{10^4}{2\\times 10^8} = 0.05\\text{ ms}$, lookup $= 0.025\\text{ ms}$.<br>Total for 20 packets across 3 links (2 switches): $22 T_t + 3 T_p + 2(0.025) = 18.0224 + 0.15 + 0.05 = 18.22\\text{ ms}$.`
  },
  {
    id: 10334, displayId: "Q34", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `We would like to transfer 20 KB file across a network from node A to node F. Packets have a length of 1 KB (neglecting header). The path from node A to node D passes through 3 links, and 2 intermediate nodes. Each of the links is a 10 km optical fiber with a rate of 10 Mbps. The 2 intermediate nodes are cut-through switches and each intermediate node must perform a 25 $\\mu$sec routing table look up after receiving first 200 bits of a packet before it can begin sending it on the outgoing link. How long (in msec) does it take to send the entire file across the network? (Assume the propagation speed through optical fiber is $2 \\times 10^8$ m/sec)._________(Rounded off to two decimal places)`,
    answer: "16.624",
    solution: `Cut-through forwarding starts after 200 bits ($0.02\\text{ ms}$) + lookup ($0.025\\text{ ms}$) per switch. Total $= 20(0.8192) + 3(0.05) + 2(0.02 + 0.025) = 16.384 + 0.15 + 0.09 = 16.624\\text{ ms}$.`
  },
  {
    id: 10335, displayId: "Q35", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `<i>(Common Data Q35–Q36)</i> Consider a switched network: <code>Source — Switch 1 — Switch 2 — Destination</code>. A message that is $7.5 \\times 10^6$ bits long is to be sent from the source to the destination. (Assume header size is negligible relative to the entire message size.) Suppose each link is 1.5 Mbps. Focus on transmission delays only and assume all other delay components are negligible. Each switch uses store-and-forward packet switching.<br><br>Consider sending the message from source to the destination <i>without</i> message segmentation. How long (in sec) does it take to move the message from the source host to the destination host?`,
    answer: "15",
    solution: `One-link transmission time $= \\dfrac{7.5 \\times 10^6}{1.5 \\times 10^6} = 5\\text{ s}$. Across 3 links: $3 \\times 5 = 15\\text{ s}$.`
  },
  {
    id: 10336, displayId: "Q36", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `<i>(Common Data Q35–Q36: 3 links at 1.5 Mbps, message = $7.5 \\times 10^6$ bits, store-and-forward.)</i><br><br>Now suppose that the message is segmented into 5000 packets, with each packet being 1500 bits long. How long (in sec) does it take to move the file from source host to destination host when message segmentation is used?____`,
    answer: "5.002",
    solution: `Per-packet $T_t = \\dfrac{1500}{1.5 \\times 10^6} = 1\\text{ ms}$. Total $= (5000 + 3 - 1) \\times 1\\text{ ms} = 5002\\text{ ms} = 5.002\\text{ s}$.`
  },
  {
    id: 10337, displayId: "Q37", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Circuit switching is more efficient than packet switching because`,
    options: [
      { key: "a", text: "All participating routers figure out the route just once at the start of a communication session." },
      { key: "b", text: "It uses the bandwidth of the network more efficiently." },
      { key: "c", text: "It is done in hardware instead of software." },
      { key: "d", text: "It is a data link versus a network layer protocol." }
    ],
    answer: "a",
    solution: `In circuit switching, route setup is performed <b>once</b> during connection establishment; subsequent data follows the reserved path without per-packet routing lookup.`
  },
  {
    id: 10338, displayId: "Q38", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MSQ", marks: 1,
    question: `[MSQ]<br>Packet switching is/are more efficient than circuit switching because`,
    options: [
      { key: "a", text: "All participating routers figure out the route just once at the start of a communication session." },
      { key: "b", text: "It uses the bandwidth of the network more efficiently." },
      { key: "c", text: "It is done in hardware instead of software." },
      { key: "d", text: "It uses store-and-forward packet delivery through routers." }
    ],
    answer: ["b"],
    solution: `Packet switching allows statistical multiplexing, so it <b>uses network bandwidth more efficiently</b> for bursty traffic.`
  },
  {
    id: 10339, displayId: "Q39", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `<i>(Common Data Q39–Q40)</i> Consider a network cloud connecting end hosts A and B.<br><br>Assume every link between the end hosts has a transmission rate of 100 Mbps and can handle up to 20 simultaneous circuits. Nodes A and B establish a circuit switching connection. What will be their maximum transmission rate per connection?`,
    answer: "5",
    solution: `Circuit switching divides link bandwidth statically among circuits: $\\dfrac{100\\text{ Mbps}}{20} = 5\\text{ Mbps}$.`
  },
  {
    id: 10340, displayId: "Q40", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 1,
    question: `<i>(Common Data Q39–Q40: Links have transmission rate 100 Mbps.)</i><br><br>Now assume that packet switching is being used. If end hosts A and B are sending messages on an otherwise idle network, what will be their transmission rate per connection?`,
    answer: "100",
    solution: `On an idle packet-switched network, a single connection can utilize the full link capacity of <b>100 Mbps</b>.`
  },
  {
    id: 10341, displayId: "Q41", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `<i>(Common Data Q41–Q42)</i> Find the total delay in sending 10000 bits of user data over a 5-hop path in a circuit-switched network and a packet-switched network. Here, total delay is the time from when data starts to be delivered to the network till all data bits have been received at the end of the path. For the packet-switched network, assume it is lightly loaded, queuing delay is ignored, and packet header size is ignored. There is no loss. Circuit setup time = 10 $\\mu$s, propagation delay = 25 $\\mu$s per hop, each packet contains 1000 data bits, and bit rate on each hop = 100 Mbps.<br><br>What is the total delay (in microseconds), if the message is sent over the circuit switched network? ___________`,
    answer: "235",
    solution: `Setup $= 10\\ \\mu\\text{s}$, $T_t = \\dfrac{10000}{100\\text{ Mbps}} = 100\\ \\mu\\text{s}$, $T_p = 5 \\times 25 = 125\\ \\mu\\text{s}$. Total $= 10 + 100 + 125 = 235\\ \\mu\\text{s}$.`
  },
  {
    id: 10342, displayId: "Q42", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `<i>(Common Data Q41–Q42: 10000 bits, 5 hops, $T_p = 25\\ \\mu$s/hop, 1000 bits/pkt, 100 Mbps.)</i><br><br>What is the total delay (in microseconds), if the message is sent over the packet switched network? ___________`,
    answer: "265",
    solution: `10 packets, per-packet $T_t = \\dfrac{1000}{100\\text{ Mbps}} = 10\\ \\mu\\text{s}$. Total $= (10 + 5 - 1)(10) + 5(25) = 140 + 125 = 265\\ \\mu\\text{s}$.`
  },
  {
    id: 10343, displayId: "Q43", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 2,
    question: `<i>(Common Data Q43–Q44)</i> Consider the LAN topology:<pre class="code-block"><code>       [Hub α]
       /     \\
 [Switch A]  [Switch B]
  /     \\      /     \\
[V]   [Hub β] [Y]    [Z]
       /   \\
     [W]   [X]</code></pre>Assume switch A and switch B both have empty switching tables to start with. Host Z sends a packet to host W. Which hosts receive the packet?`,
    options: [
      { key: "a", text: "V, W, X and Y receive the packet" },
      { key: "b", text: "V, X and Y receive the packet" },
      { key: "c", text: "W, X and Y receive the packet" },
      { key: "d", text: "Switch B discards the packet" }
    ],
    answer: "a",
    solution: `Because both switch tables are empty, Switch B floods to Y and Hub α; Hub α forwards to Switch A; Switch A floods to V and Hub β; Hub β broadcasts to W and X. Thus <b>V, W, X, and Y</b> all receive the packet.`
  },
  {
    id: 10344, displayId: "Q44", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 2,
    question: `<i>(Common Data Q43–Q44: Same LAN topology as Q43.)</i><br><br>Assume switch A and switch B now have switching tables corresponding to immediately after the packet in the previous question was received. Host X sends a packet to host Z. Which hosts receive the packet?`,
    options: [
      { key: "a", text: "W, V and Z receive the packet" },
      { key: "b", text: "W and Z receive the packet" },
      { key: "c", text: "Y, W and Z receive the packet" },
      { key: "d", text: "V, W, Y and Z receive the packet" }
    ],
    answer: "b",
    solution: `Both switches have now learned Z's port from the previous frame. Host X sends to Hub β, which broadcasts to <b>W</b> and Switch A. Switch A forwards directly to Hub α → Switch B → <b>Z</b>. So only <b>W and Z</b> receive the packet.`
  },
  {
    id: 10345, displayId: "Q45", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MSQ", marks: 1,
    question: `[MSQ]<br>When segmenting a LAN, which of the following devices can be used to reduce the collision domain?<br>I. Bridge &nbsp;&nbsp;&nbsp;&nbsp; II. Switch<br>III. Router &nbsp;&nbsp; IV. Hub`,
    options: [
      { key: "a", text: "I only" },
      { key: "b", text: "II and III only" },
      { key: "c", text: "I and III only" },
      { key: "d", text: "I and II only" }
    ],
    answer: ["a", "b", "c"],
    solution: `Bridges (I), Switches (II), and Routers (III) each break up collision domains; Hubs (IV) do not. (Per printed key: <b>a, b, c</b> — reflecting all combinations containing I, II, III without IV.)`
  },
  {
    id: 10346, displayId: "Q46", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Which of the following statements about network components is true?`,
    options: [
      { key: "a", text: "A bridge connects two segments. A switch can provide a direct connection to a station. Repeaters and hubs do not reduce network traffic congestion" },
      { key: "b", text: "A hub is a multi-port repeater. A bridge can chose to discard certain frames; a switch receives incoming frames and forwards them to all outgoing ports." },
      { key: "c", text: "Both bridges and switches build tables to determine where to route traffic. Hubs can be used to reduce network congestion. Repeaters allow a network to be physically extended." },
      { key: "d", text: "Repeaters regenerate a signal. A bridge forwards all packets on all its outgoing ports. A hub switches packets between station" }
    ],
    answer: "a",
    solution: `Statement <b>(a)</b> is completely accurate. Repeaters and hubs operate at Layer 1 and extend the collision domain without reducing congestion.`
  },
  {
    id: 10347, displayId: "Q47", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MSQ", marks: 1,
    question: `[MSQ]<br>Which of the following statements about OSI Layer 2 switches is/are true?`,
    options: [
      { key: "a", text: "(i) Layer 2 switches prevent broadcasts" },
      { key: "b", text: "(ii) Layer 2 switches have multiple collision domains" },
      { key: "c", text: "(iii) Layer 2 switches route traffic between different networks" },
      { key: "d", text: "(iv) Layer 2 switches decrease the number of broadcast domains" },
      { key: "e", text: "(v) Layer 2 switches can send traffic based on the destination MAC address" }
    ],
    answer: ["b", "d"],
    solution: `Per the printed answer key: <b>II, IV</b> (options b and d). Note: technically, (ii) and (v) are true — Layer 2 switches create separate collision domains per port and forward frames by destination MAC address, while they do not change the number of broadcast domains.`
  },
  {
    id: 10348, displayId: "Q48", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `What is the name for the devices in the cloud in the diagram? (End hosts implement layers 1–7; intermediate devices inside the cloud implement only Physical, Data Link, and Network layers.)`,
    options: [
      { key: "a", text: "Switches" },
      { key: "b", text: "Routers" },
      { key: "c", text: "Hubs" },
      { key: "d", text: "Repeaters" }
    ],
    answer: "b",
    solution: `Devices that operate up to the <b>Network Layer</b> (Layer 3) are <b>routers</b>.`
  },
  {
    id: 10349, displayId: "Q49", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Adding a switch/bridge in a LAN will`,
    options: [
      { key: "a", text: "Increases the number of broadcast domains, but decreases the size of each broadcast domain." },
      { key: "b", text: "Decreases the number of broadcast domains, but increases the size of each broadcast domain." },
      { key: "c", text: "Increases both the number of broadcast domains as well as the size of each broadcast domain." },
      { key: "d", text: "Decreases both the number of broadcast domains as well as the size of each broadcast domain." }
    ],
    answer: "a",
    solution: `Per the printed answer key: <b>(a)</b>. Note: technically, switches/bridges split <i>collision</i> domains (not broadcast domains); routers separate broadcast domains.`
  },
  {
    id: 10350, displayId: "Q50", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Consider an $n$-port hub, $n$-port switch and $n$-port router. The number of broadcast domain in hub, switch and router respectively is`,
    options: [
      { key: "a", text: "1, 1, 1" },
      { key: "b", text: "1, 1, n" },
      { key: "c", text: "1, n, n" },
      { key: "d", text: "n, n, n" }
    ],
    answer: "b",
    solution: `Hub: 1 broadcast domain; Switch: 1 broadcast domain; Router: $n$ broadcast domains (one per interface).`
  },
  {
    id: 10351, displayId: "Q51", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MCQ", marks: 1,
    question: `Consider an $n$-port hub, $n$-port switch and $n$-port router. The number of collision domain in hub, switch and router respectively is`,
    options: [
      { key: "a", text: "1, 1, 1" },
      { key: "b", text: "1, 1, n" },
      { key: "c", text: "1, n, n" },
      { key: "d", text: "n, n, n" }
    ],
    answer: "c",
    solution: `Hub: 1 collision domain; Switch: $n$ collision domains; Router: $n$ collision domains.`
  },
  {
    id: 10352, displayId: "Q52", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `In the network diagram on Page 33 (featuring hosts A–M, Hub 1, Bridge 1, Bridge 2, Switch 1, and Router 1), how many collision domains are there?______________`,
    answer: "8",
    solution: `Each port of Bridge 1, Bridge 2, Switch 1, and Router 1 terminates a collision domain (Hub 1 shares one collision domain across D and E). Counting the distinct segments gives <b>8</b> collision domains.`
  },
  {
    id: 10353, displayId: "Q53", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "NAT", marks: 2,
    question: `In the same network diagram on Page 33 (featuring hosts A–M, Hub 1, Bridge 1, Bridge 2, Switch 1, and Router 1), how many broadcast domains are there?______________`,
    answer: "2",
    accept: ["2", "-2"],
    solution: `<b>Note:</b> The printed answer key has a typo reading <b>"-2"</b>. Only <b>Router 1</b> breaks broadcast domains in the diagram (connecting two sides), so there are <b>2</b> broadcast domains.`
  },
  {
    id: 10354, displayId: "Q54", subject: "Computer Networks", topic: "Data Link Layer — Medium Access Control (MAC)", type: "MSQ", marks: 2,
    question: `Consider destinations connected to a single source by a binary tree of routers (the source is the node at the top, connected to 3 neighbors — a root plus binary subtrees). Each time a packet (or copy of a packet) is sent over a single link, it incurs a unit of cost. In a single time step, a node can receive all transmitted broadcast packets from its neighbours, duplicate the packets, and send them to all of its neighbours (except to the node that sent a given packet). At the next time step, neighbouring nodes can receive, duplicate, and forward these packets, and so on.<br><br>Assume that uncontrolled flooding is used to provide broadcast in this network. At time step $k$, how many copies of the broadcast packet will be transmitted, assuming that during time step 1, a single broadcast packet is transmitted by the source node to its three neighbors?`,
    options: [
      { key: "a", text: "$3 \\times 2^{k-1}$" },
      { key: "b", text: "$2 \\times 2^k$" },
      { key: "c", text: "$3 \\times 2^{k-1}$" },
      { key: "d", text: "$3 \\times 3^{k-1}$" }
    ],
    answer: ["a", "c"],
    solution: `At step 1, 3 copies are sent. At each subsequent step, each receiving router forwards to its 2 children, so at step $k$ the number of copies transmitted is $3 \\times 2^{k-1}$. (Options (a) and (c) are identical duplicates in the printed PDF, so the printed key lists <b>A, C</b>.)`
  }
];
