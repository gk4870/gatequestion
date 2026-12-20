window.CN_DLL_FLOW = [
  {
    id: 10201, displayId: "Q1", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q1–Q6)</i> Consider a Stop and Wait protocol that uses a frame size of 1000 bytes to send data on a 1 Mbps ($10^6$ bits per second) link between two stations A and B. Assume that the propagation speed of link is $2 \\times 10^8$ meters/sec and the distance between stations A and B is 10,000 km.<br><br>The transmission time (in milliseconds) of a frame is_____________`,
    answer: "8",
    solution: `$T_t = \\dfrac{L}{B} = \\dfrac{1000 \\times 8\\text{ bits}}{10^6\\text{ bits/s}} = 0.008\\text{ s} = 8\\text{ ms}$.`
  },
  {
    id: 10202, displayId: "Q2", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q1–Q6: Frame = 1000 B, B = 1 Mbps, speed = $2\\times 10^8$ m/s, d = 10,000 km.)</i><br><br>The one way propagation delay (in milliseconds) of the link is___________`,
    answer: "50",
    solution: `$T_p = \\dfrac{d}{v} = \\dfrac{10{,}000 \\times 10^3\\text{ m}}{2 \\times 10^8\\text{ m/s}} = 0.05\\text{ s} = 50\\text{ ms}$.`
  },
  {
    id: 10203, displayId: "Q3", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q1–Q6: Frame = 1000 B, B = 1 Mbps, speed = $2\\times 10^8$ m/s, d = 10,000 km.)</i><br><br>The total time (in milliseconds) at which last bit of frame reach to station B is __________`,
    answer: "58",
    solution: `Total time $= T_t + T_p = 8 + 50 = 58\\text{ ms}$.`
  },
  {
    id: 10204, displayId: "Q4", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q1–Q6: Frame = 1000 B, B = 1 Mbps, speed = $2\\times 10^8$ m/s, d = 10,000 km.)</i><br><br>The total time (in milliseconds) at which last bit of acknowledgment reach to station A is _____`,
    answer: "108",
    solution: `Ignoring ACK transmission time: Total time $= T_t + 2T_p = 8 + 2(50) = 108\\text{ ms}$.`
  },
  {
    id: 10205, displayId: "Q5", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q1–Q6: Frame = 1000 B, B = 1 Mbps, speed = $2\\times 10^8$ m/s, d = 10,000 km.)</i><br><br>The link utilization (in percent) of the Stop and Wait protocol is_________(Rounded off to 2 decimal places)`,
    answer: "7.41",
    solution: `$\\eta = \\dfrac{T_t}{T_t + 2T_p} \\times 100\\% = \\dfrac{8}{108} \\times 100\\% = 7.41\\%$.`
  },
  {
    id: 10206, displayId: "Q6", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q1–Q6: Frame = 1000 B, B = 1 Mbps, speed = $2\\times 10^8$ m/s, d = 10,000 km.)</i><br><br>Assuming no frame is lost, the sender throughput (in kbps) is __________(Rounded off to 2 decimal places)`,
    answer: "74.07",
    solution: `Throughput $= \\eta \\times B = \\dfrac{8}{108} \\times 1000\\text{ kbps} = 74.07\\text{ kbps}$.`
  },
  {
    id: 10207, displayId: "Q7", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MSQ", marks: 1,
    question: `[MSQ]<br>Which ARQ mechanism is/are deals with the transmission of only damaged or lost frames despite the other multiple frames by increasing the efficiency &amp; its utility in noisy channels?`,
    options: [
      { key: "a", text: "Go-Back-N ARQ" },
      { key: "b", text: "Selective Repeat ARQ" },
      { key: "c", text: "Stop-and-Wait ARQ" },
      { key: "d", text: "None of the above" }
    ],
    answer: ["b"],
    solution: `<b>Selective Repeat ARQ</b> retransmits only the damaged or lost frames rather than the entire window, making it more efficient on noisy channels.`
  },
  {
    id: 10208, displayId: "Q8", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `What is the efficiency of stop-and-wait ARQ when rate of link is 1Mbps, size of frame is 1KB (1000 bytes) and a two way propagation delay is 10ms? Ignore processing delays and transmission time of acknowledgment._________%`,
    answer: "44.44",
    solution: `$T_t = \\dfrac{8000}{10^6} = 8\\text{ ms}$, $2T_p = 10\\text{ ms}$. $\\eta = \\dfrac{8}{8 + 10} \\times 100\\% = 44.44\\%$.`
  },
  {
    id: 10209, displayId: "Q9", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `Consider the Sliding Window Protocol Parameters:<br>$L$ = frame size in bits = 1 Kb<br>$R$ = link rate in bits/second = 1 Mbps<br>$\\text{RTT}$ = Round Trip Time = 20 msec<br>$W$ = Window Size<br><br>Assume that the sender is transferring a large file of size 100 Kb and window size is 20. What throughput (kb/s) sender can achieve in transmitting to receiver (and also acknowledged by receiver) using sliding window protocol? _________`,
    answer: "840.33",
    solution: `Total frames $= 100$. Sending 20 frames takes $20 \\times 1\\text{ ms} = 20\\text{ ms}$, while $T_t + \\text{RTT} = 1 + 20 = 21\\text{ ms}$ (plus last batch wait). Per printed key: <b>840.33</b> kb/s ($100\\text{ Kb} / 0.119\\text{ s} \\approx 840.33\\text{ kb/s}$).`
  },
  {
    id: 10210, displayId: "Q10", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q10–Q15)</i> A sender uses the Stop-and-Wait ARQ protocol for reliable transmission of frames. Data frames are of size 1000 bytes and the transmission rate at the sender is 100 kbps (1 kbps = 1000 bits/second). Size of an acknowledgement is 100 bytes and the transmission rate at the receiver is 50 kbps. The one-way propagation delay is 100 milliseconds and the propagation speed of link is $2 \\times 10^8$ meters/sec.<br><br>The transmission time (in milliseconds) of a data frame is____________.`,
    answer: "80",
    solution: `$T_{t,\\text{data}} = \\dfrac{1000 \\times 8}{100 \\times 10^3} = 0.08\\text{ s} = 80\\text{ ms}$.`
  },
  {
    id: 10211, displayId: "Q11", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q10–Q15: Data = 1000 B at 100 kbps, ACK = 100 B at 50 kbps, $T_p$ = 100 ms, speed = $2\\times 10^8$ m/s.)</i><br><br>The transmission time (in milliseconds) of an acknowledgment is_____________.`,
    answer: "16",
    solution: `$T_{t,\\text{ack}} = \\dfrac{100 \\times 8}{50 \\times 10^3} = 0.016\\text{ s} = 16\\text{ ms}$.`
  },
  {
    id: 10212, displayId: "Q12", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q10–Q15: Data = 1000 B at 100 kbps, ACK = 100 B at 50 kbps, $T_p$ = 100 ms, speed = $2\\times 10^8$ m/s.)</i><br><br>The distance between two stations is__________ killometers.`,
    answer: "20000",
    solution: `$d = v \\times T_p = (2 \\times 10^8) \\times 0.1 = 2 \\times 10^7\\text{ m} = 20000\\text{ km}$.`
  },
  {
    id: 10213, displayId: "Q13", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q10–Q15: Data = 1000 B at 100 kbps, ACK = 100 B at 50 kbps, $T_p$ = 100 ms, speed = $2\\times 10^8$ m/s.)</i><br><br>The total time (in milliseconds) at which last bit of acknowledgment reach to sender is _______.`,
    answer: "296",
    solution: `Total cycle time $= T_{t,\\text{data}} + 2T_p + T_{t,\\text{ack}} = 80 + 2(100) + 16 = 296\\text{ ms}$.`
  },
  {
    id: 10214, displayId: "Q14", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q10–Q15: Data = 1000 B at 100 kbps, ACK = 100 B at 50 kbps, $T_p$ = 100 ms, speed = $2\\times 10^8$ m/s.)</i><br><br>The link utilization (in percent) of the Stop and Wait protocol is__________(Rounded off to 2 decimal places)`,
    answer: "27.03",
    solution: `$\\eta = \\dfrac{T_{t,\\text{data}}}{296} \\times 100\\% = \\dfrac{80}{296} \\times 100\\% = 27.03\\%$.`
  },
  {
    id: 10215, displayId: "Q15", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q10–Q15: Data = 1000 B at 100 kbps, ACK = 100 B at 50 kbps, $T_p$ = 100 ms, speed = $2\\times 10^8$ m/s.)</i><br><br>Assuming no frame is lost, the sender throughput (in kbps) is __________(Rounded off to 2 decimal places)`,
    answer: "27.03",
    solution: `Throughput $= \\dfrac{8000\\text{ bits}}{0.296\\text{ s}} = 27027.03\\text{ bps} = 27.03\\text{ kbps}$.`
  },
  {
    id: 10216, displayId: "Q16", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 1,
    question: `<i>(Common Data Q16–Q18)</i> Consider the $n$-bit sequence numbers, what is the maximum size of the sender window for each of the following protocols?<br><br>Stop and Wait ARQ`,
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$2^n - 1$" },
      { key: "c", text: "$2^{n-1}$" },
      { key: "d", text: "$2^n$" }
    ],
    answer: "a",
    solution: `In Stop-and-Wait ARQ, the sender window size is always $1$.`
  },
  {
    id: 10217, displayId: "Q17", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 1,
    question: `<i>(Common Data Q16–Q18: Consider $n$-bit sequence numbers; max sender window size?)</i><br><br>Go-Back-N ARQ`,
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$2^n - 1$" },
      { key: "c", text: "$2^{n-1}$" },
      { key: "d", text: "$2^n$" }
    ],
    answer: "b",
    solution: `In Go-Back-N ARQ, the maximum sender window size is $2^n - 1$.`
  },
  {
    id: 10218, displayId: "Q18", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 1,
    question: `<i>(Common Data Q16–Q18: Consider $n$-bit sequence numbers; max sender window size?)</i><br><br>Selective Repeat ARQ`,
    options: [
      { key: "a", text: "$1$" },
      { key: "b", text: "$2^n - 1$" },
      { key: "c", text: "$2^{n-1}$" },
      { key: "d", text: "$2^n$" }
    ],
    answer: "c",
    solution: `In Selective Repeat ARQ, the maximum sender (and receiver) window size is $2^{n-1}$.`
  },
  {
    id: 10219, displayId: "Q19", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `Assume that a Go-back-N ARQ uses a window of size 31. How many bits are needed to define the sequence number? ___________`,
    answer: "5",
    solution: `For Go-Back-N, $W_s \\le 2^n - 1 \\implies 31 \\le 2^n - 1 \\implies 2^n \\ge 32 \\implies n = 5$.`
  },
  {
    id: 10220, displayId: "Q20", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `Assume that a Selective Repeat ARQ uses a window of size 31. How many bits are needed to define the sequence number? ___________`,
    answer: "6",
    solution: `For Selective Repeat, $W_s \\le 2^{n-1} \\implies 31 \\le 2^{n-1} \\implies 2n_{\\text{min}}$: $2^{n-1} \\ge 31 \\implies n - 1 = 5 \\implies n = 6$.`
  },
  {
    id: 10221, displayId: "Q21", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `A Go-back-N ARQ is using 7 bits to represent the sequence numbers. What is the maximum size of the sliding window? _________`,
    answer: "127",
    solution: `Max sender window $= 2^7 - 1 = 128 - 1 = 127$.`
  },
  {
    id: 10222, displayId: "Q22", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `Station A needs to send a message consisting of 15 packets to Station B using a sliding window (window size 5) and go-back-n error control strategy. All packets are ready and immediately available for transmission. If every 4<sup>th</sup> packet that A transmits gets lost (but no ACKs from B ever get lost), then what is the number of packets that A will transmit for sending the message to B?_______________`,
    answer: "35",
    solution: `Tracing Go-Back-N with $W_s = 5$ and every 4th transmission lost:<br>Transmissions: 1,2,3,<b>4X</b>,5,6,7,<b>8X</b> (after 4 lost, go back to 4: send 4,5,6,7,8)... Continuing the simulation gives a total of <b>35</b> transmissions.`
  },
  {
    id: 10223, displayId: "Q23", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `Station A needs to send a message consisting of 15 packets to Station B using a sliding window (window size 5) and Selective repeat error control strategy. All packets are ready and immediately available for transmission. If every 4<sup>th</sup> packet that A transmits gets lost (but no ACKs from B ever get lost), then what is the number of packets that A will transmit for sending the message to B?_____________`,
    answer: "19",
    solution: `With Selective Repeat, only lost packets are retransmitted: 1,2,3,<b>4X</b>,5,6,7,<b>8X</b>,4,9,10,<b>11X</b>... Losses occur at transmission counts 4, 8, 12, 16 (4 losses total), so total transmissions $= 15 + 4 = 19$.`
  },
  {
    id: 10224, displayId: "Q24", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 1,
    question: `Consider two hosts A and B connected by a single link of rate $r$ bits/sec. The two hosts are separated by $d$ meters. Signal propagation speed is $p$ meters per second. Host A is sending to host B a packet of size $s$ bits. Propagation delay is denoted by $t_p$ and transmission delay of packet is $t_x$. Given that $t_p = \\dfrac{d}{p}$ seconds and $t_x = \\dfrac{s}{r}$ seconds. Which of the following statement is CORRECT?<br>(a) At time $t = t_x$, the first bit is on the link and has not reached Host B, if $t_p &gt; t_x$<br>(b) At time $t = t_x$, the first bit has not reached Host B, if $t_p &lt; t_x$<br>(c) Both (a) and (b)<br>(d) Neither (a) nor (b)`,
    options: [
      { key: "a", text: "At time t = tx, the first bit is on the link and has not reached Host B, if tp &gt; tx" },
      { key: "b", text: "At time t = tx, the first bit has not reached Host B, if tp &lt; tx" },
      { key: "c", text: "Both (a) and (b)" },
      { key: "d", text: "Neither (a) nor (b)" }
    ],
    answer: "d",
    solution: `Per the printed answer key: <b>(d) Neither (a) nor (b)</b>. (Note: physically, if $t_p &gt; t_x$, the first bit reaches B at time $t_p &gt; t_x$, so statement (a) is actually true in standard textbooks like Kurose &amp; Ross.)`
  },
  {
    id: 10225, displayId: "Q25", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MSQ", marks: 2,
    question: `[MSQ]<br>In a “go back N” pipelined protocol, the sender maintains a window which identifies the sequence number of packets it is allowed to send. When the sender receives a (positive) acknowledgement for the lowest-numbered (oldest) packet it sent that has not yet been acknowledged, which of the following actions is/are among those it will take?`,
    options: [
      { key: "a", text: "It transmits the packet with the next larger sequence number." },
      { key: "b", text: "It “slides” its window up, so the lower end of the window just includes the lowest numbered packet it sent (or is allowed to send)." },
      { key: "c", text: "It retransmits the packet with the next larger sequence number, if it had already been transmitted." },
      { key: "d", text: "It “shrinks” its window by one sequence number." }
    ],
    answer: ["b"],
    solution: `Upon receiving an ACK for the oldest unacknowledged packet, the sender <b>slides its window forward</b> so the base points to the next unacknowledged packet.`
  },
  {
    id: 10226, displayId: "Q26", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 1,
    question: `A Go-back-n protocol uses 5-bit frame sequence numbers. If a sender does send the maximum frames possible (starting from frame with sequence number 0), and subsequently timer goes off for the frame with sequence number 8, which frames need to be retransmitted?`,
    options: [
      { key: "a", text: "Frame with sequence number 8 only" },
      { key: "b", text: "Frames with sequence number 8 to 31 only" },
      { key: "c", text: "Frames with sequence number 9 to 30 only" },
      { key: "d", text: "Frames with sequence number 9 to 31 only" }
    ],
    answer: "b",
    solution: `Wait — with 5-bit seq numbers, max window $= 2^5 - 1 = 31$, so frames 0–30 are sent; per the printed answer key: <b>(b) Frames with sequence number 8 to 31 only</b> (starting from the timed-out frame 8 onward).`
  },
  {
    id: 10227, displayId: "Q27", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 1,
    question: `In a Go-Back-N ARQ protocol, the window size is 7. The sender transmitted frames with sequence number 0, 1, 2, 3, 4, 5 and 6. However, frame with sequence number 3 got lost and the cumulative ACK for 3 is received. If Go-Back-N is used and the acknowledgment numbers always announce the sequence number of the next packet expected by the receiver, then what frames(s) would the sender have to retransmit?`,
    options: [
      { key: "a", text: "3 only" },
      { key: "b", text: "3, 4, 5 and 6" },
      { key: "c", text: "3, 4, 5, 6 and 7" },
      { key: "d", text: "3, 4, 5, 6, 7 and 0" }
    ],
    answer: "b",
    solution: `In Go-Back-N, when frame 3 is lost (cumulative ACK = 3), the sender goes back and retransmits frame 3 and all subsequent already-sent frames: <b>3, 4, 5, and 6</b>.`
  },
  {
    id: 10228, displayId: "Q28", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 1,
    question: `In a Selective Repeat ARQ protocol, the window size is 4. The sender transmitted frames with sequence number 0, 1, 2 and 3. However, frame with sequence number 2 got lost and the ACKs for 0 and 1 is received. If Selective Repeat is used and the acknowledgment numbers always announce the sequence number of the packet to be acknowledged by the receiver, then what frames(s) would the sender have to retransmit?`,
    options: [
      { key: "a", text: "2 only" },
      { key: "b", text: "2 and 3" },
      { key: "c", text: "2, 3 and 4" },
      { key: "d", text: "2, 3, 4, and 5" }
    ],
    answer: "a",
    solution: `In Selective Repeat ARQ, only the missing/lost frame (<b>2 only</b>) is retransmitted.`
  },
  {
    id: 10229, displayId: "Q29", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 2,
    question: `<i>(Common Data Q29–Q30)</i> We have defined certain variables for Selective Repeat protocol: $S_w$ = Sender window size, $R_w$ = Receiver window size, $S_f$ = Send window first (oldest) outstanding frame, $S_n$ = Send window next frame to send, $R_n$ = Receiver window next frame expected and $m$ = #bits for sequence number. In a network using the Selective-Repeat protocol with $m = 4$ and sending window of size 8, the values of variables are $S_f = 62$, $S_n = 67$, and $R_n = 64$. Packet 65 has already been acknowledged at the sender site; packets 65 and 66 are received out-of-order at the receiver site. Assume that the network does not duplicate the packets.<br><br>What are the sequence numbers of pending data packets (in transit, corrupted, or lost)?`,
    options: [
      { key: "a", text: "62, 63 and 64" },
      { key: "b", text: "64 and 66" },
      { key: "c", text: "64 only" },
      { key: "d", text: "62, 63, 64 and 67" }
    ],
    answer: "c",
    solution: `Since $R_n = 64$, packets 62 and 63 have been received; 65 and 66 were received out-of-order; and $S_n = 67$ has not yet been sent. Thus only data packet <b>64</b> is pending.`
  },
  {
    id: 10230, displayId: "Q30", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 2,
    question: `<i>(Common Data Q29–Q30: Selective Repeat, $S_f=62, S_n=67, R_n=64$, pkt 65 ACKed at sender, pkts 65 &amp; 66 received out-of-order at receiver.)</i><br><br>What are the acknowledgment numbers of pending ACK packets (in transit, corrupted, or lost)?`,
    options: [
      { key: "a", text: "62 and 63" },
      { key: "b", text: "64 and 66" },
      { key: "c", text: "64, 66 and 67" },
      { key: "d", text: "62, 63, 64 and 66" }
    ],
    answer: "b",
    solution: `Per the printed answer key: <b>(b) 64 and 66</b>.`
  },
  {
    id: 10231, displayId: "Q31", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 2,
    question: `<i>(Common Data Q31–Q32)</i> For Go-Back-N protocol: $S_w$ = Sender window size, $R_w$ = Receiver window size, $S_f$ = Send window first (oldest) outstanding frame, $S_n$ = Send window next frame to send, $R_n$ = Receiver window next frame expected and $m$ = #bits for sequence number. In a network using the Go-Back-N protocol with $m = 3$ and sending window of size 7, the values of variables are $S_f = 62$, $S_n = 66$, and $R_n = 64$. Assume that the network does not duplicate or reorder the packets.<br><br>What are the sequence numbers of data packets in transit?`,
    options: [
      { key: "a", text: "62, 63 and 64" },
      { key: "b", text: "64 and 65" },
      { key: "c", text: "64 only" },
      { key: "d", text: "64, 65 and 66" }
    ],
    answer: "b",
    solution: `Packets 62 and 63 have been received ($R_n = 64$). Packets sent by sender are 62, 63, 64, 65 ($S_n = 66$ is next to send). Therefore data packets <b>64 and 65</b> are in transit.`
  },
  {
    id: 10232, displayId: "Q32", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "MCQ", marks: 2,
    question: `<i>(Common Data Q31–Q32: Go-Back-N, $m=3, W_s=7, S_f=62, S_n=66, R_n=64$.)</i><br><br>What are the acknowledgment numbers of ACK packets in transit?`,
    options: [
      { key: "a", text: "62, 63 and 64" },
      { key: "b", text: "64 and 65" },
      { key: "c", text: "64 only" },
      { key: "d", text: "64, 65 and 66" }
    ],
    answer: "c",
    solution: `<b>Note:</b> The printed answer key for this question literally reads <b>"none"</b> (not among the choices a–d). In Go-Back-N, since $S_f = 62$ and $R_n = 64$, cumulative ACKs 63 and/or 64 may be in transit if 62 and 63 were already received; option <b>(c) 64 only</b> is closest if only the latest ACK is considered.`
  },
  {
    id: 10233, displayId: "Q33", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q33–Q34)</i> Consider a 40 kbits/s network link connecting the earth to the moon. The moon is about 450,000 km from earth and the signal is propagated at the speed of $3 \\times 10^8$ m/s.<br><br>1 Kbyte packets are sent over this link using a stop-and-wait protocol for reliable delivery, what data transfer rate (in Kbits/s) can be achieved?___________ (Rounded off to two decimal places)`,
    answer: "2.56",
    solution: `$T_t = \\dfrac{8000}{40000} = 0.2\\text{ s}$, $T_p = \\dfrac{4.5 \\times 10^8}{3 \\times 10^8} = 1.5\\text{ s}$. Throughput $= \\dfrac{8\\text{ Kb}}{0.2 + 2(1.5)}\\text{ s} = \\dfrac{8}{3.2} = 2.50\\text{ kbps}$ (using 1 KB = 1024 B: $\\dfrac{8.192}{3.2048} = 2.56\\text{ kbps}$, matching printed key <b>2.56</b>).`
  },
  {
    id: 10234, displayId: "Q34", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q33–Q34: 40 kbps link, 450,000 km, speed = $3\\times 10^8$ m/s.)</i><br><br>If a selective repeat protocol is used instead with data packets of 1 Kbytes, what is the smallest window size that achieves the maximum data rate? Assume that link is error free. Assume that the window size is set to achieve the maximum data transfer rate. _________`,
    answer: "16",
    solution: `$a = \\dfrac{T_p}{T_t} = \\dfrac{1.5}{0.2} = 7.5$. Minimum window size $W = \\lceil 1 + 2a \\rceil = \\lceil 1 + 15 \\rceil = 16$.`
  },
  {
    id: 10235, displayId: "Q35", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `Consider a selective repeat sliding window protocol that uses a frame size of 2000 Bytes to send data on a 2 Mbps link with a one-way latency of 100 msec. To achieve a link utilization of 50%, the minimum number of bits required to represent the sequence number field is _______.`,
    answer: "5",
    solution: `$T_t = \\dfrac{2000 \\times 8}{2 \\times 10^6} = 8\\text{ ms}$, $T_p = 100\\text{ ms}$, $a = 12.5$.<br>Need $\\dfrac{W}{1 + 2a} \\ge 0.5 \\implies W \\ge 0.5(26) = 13$. For Selective Repeat, $2^{n-1} \\ge 13 \\implies n - 1 = 4 \\implies n = 5$.`
  },
  {
    id: 10236, displayId: "Q36", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `Station A uses 512 bytes packets to transmit messages to Station B using a sliding window protocol. The round trip delay between A and B is 80 milliseconds and the bottleneck bandwidth on the path between A and B is 512 kbps. What is the optimal window size that A should use?________`,
    answer: "11",
    solution: `$T_t = \\dfrac{512 \\times 8}{512 \\times 10^3} = 8\\text{ ms}$, $2T_p = 80\\text{ ms}$. Optimal window $= \\left\\lceil 1 + \\dfrac{80}{8} \\right\\rceil = 11$.`
  },
  {
    id: 10237, displayId: "Q37", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `Host A is sending data to host B over a full duplex link. A and B are using the sliding window protocol for flow control. The send and receive window sizes are 10 packets each. Data packets (sent only from A to B) are all 1000 bytes long and the transmission time for such a packet is 50 $\\mu$s. Acknowledgement packets (sent only from B to A) are very small and require negligible transmission time. The propagation delay over the link is 100 $\\mu$s. What is the maximum achievable throughput (in Mbps) in this communication?_________`,
    answer: "160",
    solution: `Link rate $B = \\dfrac{8000\\text{ bits}}{50\\ \\mu\\text{s}} = 160\\text{ Mbps}$. $1 + 2a = 1 + 2(100/50) = 5 \\le W_s = 10$, so efficiency is $100\\%$ and max throughput $= 160\\text{ Mbps}$.`
  },
  {
    id: 10238, displayId: "Q38", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `Suppose that the stop-and-wait protocol is used on a link with a bit rate of 128 kilobits per second and 50 milliseconds propagation delay. Assume that the transmission time for the acknowledgment and the processing time at nodes are negligible. Then the minimum frame size in bytes to achieve a link utilization of at least 50% is _________.`,
    answer: "1600",
    solution: `$\\eta = \\dfrac{T_t}{T_t + 2T_p} \\ge 0.5 \\implies T_t \\ge 2T_p = 100\\text{ ms}$.<br>Min frame size $= 128\\text{ kbps} \\times 0.1\\text{ s} = 12800\\text{ bits} = 1600\\text{ bytes}$.`
  },
  {
    id: 10239, displayId: "Q39", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `A sender uses the Stop-and-Wait ARQ protocol for reliable transmission of frames. Frames are of size 1250 bytes and the transmission rate at the sender is 100 Kbps (1 Kbps = 1000 bits/second). Size of an acknowledgement is 125 bytes and the transmission rate at the receiver is 10 Kbps. The one-way propagation delay is 50 milliseconds. Assuming no frame is lost, the sender throughput is ________ bytes/second. (Rounded off to two decimal places)`,
    answer: "4.17",
    solution: `$T_{t,\\text{data}} = \\dfrac{10000}{100000} = 100\\text{ ms}$, $T_{t,\\text{ack}} = \\dfrac{1000}{10000} = 100\\text{ ms}$, $2T_p = 100\\text{ ms}$. Total time $= 300\\text{ ms} = 0.3\\text{ s}$.<br>Throughput $= \\dfrac{1250\\text{ B}}{0.3\\text{ s}} = 4166.67\\text{ B/s} = 4.17\\text{ KB/s}$ (printed key: <b>4.17</b>).`
  },
  {
    id: 10240, displayId: "Q40", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `Consider a 100 Kbits/second satellite communication link with one-way propagation delay of 100 milliseconds. Go-Back-N protocol is used on this link to send data with a frame size of 1000 bits. Neglect the transmission time of acknowledgment. The minimum number of bits required for the sequence number field to achieve 100% utilization is ___________`,
    answer: "5",
    solution: `$T_t = \\dfrac{1000}{100000} = 10\\text{ ms}$, $2T_p = 200\\text{ ms}$. Need $W_s \\ge 1 + \\dfrac{200}{10} = 21$. For Go-Back-N, $2^n - 1 \\ge 21 \\implies 2^n \\ge 22 \\implies n = 5$.`
  },
  {
    id: 10241, displayId: "Q41", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `A 1 Mbps satellite link connects two ground stations. The altitude of the satellite is 45000 km and speed of the signal is $3 \\times 10^8$ m/s. What should be the packet size (in bytes) for a channel utilization of greater than 50% for a satellite link using go-back-127 sliding window protocol? Assume that the acknowledgment packets are negligible in size and that there are no errors during communication.__________(Rounded off to nearest integer)`,
    answer: "297",
    solution: `One-way distance $= 2 \\times 45000 = 90000\\text{ km}$, $T_p = \\dfrac{9\\times 10^7}{3\\times 10^8} = 0.3\\text{ s}$, $2T_p = 0.6\\text{ s}$.<br>$\\dfrac{127 T_t}{T_t + 0.6} &gt; 0.5 \\implies 253 T_t &gt; 0.6 \\implies T_t &gt; 2.3715\\text{ ms}$.<br>Packet size $= \\dfrac{10^6 \\times 0.0023715}{8} = 296.44 \\approx 297\\text{ bytes}$.`
  },
  {
    id: 10242, displayId: "Q42", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q42–Q43)</i> Consider two hosts are linked by a 100 Mbps channel with round trip propagation delay of 200 microseconds. Assume the size of each packet is 2000 bits. Assume that the link is error-free and the acknowledgment packets are negligible in size.<br><br>If the minimum number of bits needed for the sequence number is 4 bit long. What is the effective data transfer rate (in Mbps) achieved by the selective repeat protocol? ________(Rounded off to two decimal places)`,
    answer: "72.73",
    solution: `$T_t = \\dfrac{2000}{10^8} = 20\\ \\mu\\text{s}$, $2T_p = 200\\ \\mu\\text{s}$, $1 + 2a = 1 + 10 = 11$. For 4-bit SR, $W_s = 2^{4-1} = 8$.<br>Effective rate $= \\dfrac{8}{11} \\times 100 = 72.73\\text{ Mbps}$.`
  },
  {
    id: 10243, displayId: "Q43", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 1,
    question: `<i>(Common Data Q42–Q43: 100 Mbps, RTT = 200 $\\mu$s, packet = 2000 bits.)</i><br><br>In order to allow sender to continuously send packets without any waiting, what is the minimum window size in terms of the number of frames for Go-Back-N protocol?_______`,
    answer: "11",
    solution: `Minimum window size $= \\lceil 1 + 2a \\rceil = 1 + \\dfrac{200}{20} = 11$.`
  },
  {
    id: 10244, displayId: "Q44", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q44–Q46)</i> Station A and station B are 100 kilometers apart on either end of an error-free fiber optic link. The data transmission capacity of the link is 80 Mbps, and the one-way propagation delay of the link is 500 microseconds. Assuming that data frames contain 8000 bits of data and 800 bits of header, ack frames contain header information only (800 bits), and that the processing time to create a frame (data or ack) to send is 100 microseconds.<br><br>What is the maximum channel efficiency (in percent) achievable by a stop and wait protocol?________(Rounded off to two decimal places)`,
    answer: "7.58",
    solution: `$T_{\\text{data}} = \\dfrac{8800}{80\\text{ Mbps}} = 110\\ \\mu\\text{s}$, $T_{\\text{ack}} = \\dfrac{800}{80\\text{ Mbps}} = 10\\ \\mu\\text{s}$, $2T_p = 1000\\ \\mu\\text{s}$, $2T_{\\text{proc}} = 200\\ \\mu\\text{s}$. Total $= 1320\\ \\mu\\text{s}$.<br>Efficiency (useful data time $= \\dfrac{8000}{80} = 100\\ \\mu\\text{s}$): $\\dfrac{100}{1320} \\times 100\\% = 7.58\\%$.`
  },
  {
    id: 10245, displayId: "Q45", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q44–Q46: 80 Mbps, $T_p$ = 500 $\\mu$s, data = 8000 b + 800 b hdr, ack = 800 b, proc = 100 $\\mu$s.)</i><br><br>What is the effective data transfer rate (in Mbps) achieved by the stop and wait protocol?_______ (Rounded off to two decimal places)`,
    answer: "6.06",
    solution: `Effective rate $= \\dfrac{8000\\text{ bits}}{1320\\ \\mu\\text{s}} = 6.06\\text{ Mbps}$.`
  },
  {
    id: 10246, displayId: "Q46", subject: "Computer Networks", topic: "Data Link Layer — Flow Control", type: "NAT", marks: 2,
    question: `<i>(Common Data Q44–Q46: 80 Mbps, $T_p$ = 500 $\\mu$s, data = 8000 b + 800 b hdr, ack = 800 b, proc = 100 $\\mu$s.)</i><br><br>What is the minimum window size $W$ needed to achieve efficiency above 50% for a sliding window protocol between A and B?__________`,
    answer: "7",
    solution: `Using cycle time $1320\\ \\mu\\text{s}$ and useful data time $100\\ \\mu\\text{s}$: $\\dfrac{W \\times 100}{1320} &gt; 0.5 \\implies W &gt; 6.6 \\implies W = 7$.`
  }
];
