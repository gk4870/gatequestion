window.CN_TRANS = [
  {
    id: 10601, displayId: "Q1", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `You intercept a packet from a router on the Internet with two headers X and Y as shown: <code>[Header X | Header Y | Message]</code>. If you know that these two are the transport layer and network layer headers, which is the transport layer header and which is the network layer header?`,
    options: [
      { key: "a", text: "Header X – Network Layer, Header Y – Transport Layer" },
      { key: "b", text: "Header X – Transport Layer, Header Y – Network Layer" },
      { key: "c", text: "Header X – Network Layer, Header Y – Network Layer" },
      { key: "d", text: "Can’t say anything about it" }
    ],
    answer: "a",
    solution: `As data moves down the protocol stack, the Transport layer adds its header first (<code>Header Y</code>), and the Network layer wraps it with the IP header (<code>Header X</code>).`
  },
  {
    id: 10602, displayId: "Q2", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `Which of the following is NOT correct in TCP/IP architecture?`,
    options: [
      { key: "a", text: "A TCP packet is encapsulated in an IP packet." },
      { key: "b", text: "A UDP packet is encapsulated in a TCP packet." },
      { key: "c", text: "A UDP packet is encapsulated in an IP packet." },
      { key: "d", text: "An HTTP packet is encapsulated in an IP packet." }
    ],
    answer: "b",
    solution: `TCP and UDP are sibling Transport-layer protocols; both are encapsulated in IP packets. A UDP packet is never encapsulated in a TCP packet.`
  },
  {
    id: 10603, displayId: "Q3", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `<b>Data for Q3–Q9:</b> Consider the following dump of a TCP header in hexadecimal format:<br><code>E2930017 00000001 00000000 500207FF …</code><br>Answer all numbers in decimal format.<br><br>The source port number (in decimal) is: ________`,
    answer: "58003",
    solution: `First 2 bytes: <code>0xE293</code> $= 14(4096) + 2(256) + 9(16) + 3 = 58003$.`
  },
  {
    id: 10604, displayId: "Q4", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP header dump from Q3, the destination port number (in decimal) is: ________`,
    answer: "23",
    solution: `Next 2 bytes: <code>0x0017</code> $= 16 + 7 = 23$ (Telnet).`
  },
  {
    id: 10605, displayId: "Q5", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP header dump from Q3, the sequence number (in decimal) is: ________`,
    answer: "1",
    solution: `Bytes 4–7: <code>0x00000001</code> $= 1$.`
  },
  {
    id: 10606, displayId: "Q6", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP header dump from Q3, the acknowledgment number (in decimal) is: ________`,
    answer: "0",
    solution: `Bytes 8–11: <code>0x00000000</code> $= 0$.`
  },
  {
    id: 10607, displayId: "Q7", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP header dump from Q3, the length of the header (in decimal) is: ________ bytes`,
    answer: "20",
    solution: `The Data Offset nibble is <code>5</code> (from <code>5002</code>): $5 \\times 4 = 20$ bytes.`
  },
  {
    id: 10608, displayId: "Q8", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP header dump from Q3, the window size (in decimal) is: ________ bytes`,
    answer: "2047",
    solution: `Bytes 14–15: <code>0x07FF</code> $= 7(256) + 15(16) + 15 = 2047$ bytes.`
  },
  {
    id: 10609, displayId: "Q9", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `Using the TCP header dump from Q3, what is the type of the segment?`,
    options: [
      { key: "a", text: "SYN Segment" },
      { key: "b", text: "Data Segment" },
      { key: "c", text: "FIN Segment" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `The flags byte is <code>0x02</code> (<code>00000010</code>), which sets only the <b>SYN</b> flag.`
  },
  {
    id: 10610, displayId: "Q10", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `<b>Data for Q10–Q12:</b> Consider the following dump of a UDP header in hexadecimal format:<br><code>0632000D 001CE217…</code><br>Answer all numbers in decimal format.<br><br>The source port number (in decimal) is: ________`,
    answer: "1586",
    solution: `First 2 bytes: <code>0x0632</code> $= 6(256) + 3(16) + 2 = 1586$.`
  },
  {
    id: 10611, displayId: "Q11", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the UDP header dump from Q10, the destination port number (in decimal) is: ________`,
    answer: "13",
    solution: `Bytes 2–3: <code>0x000D</code> $= 13$.`
  },
  {
    id: 10612, displayId: "Q12", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the UDP header dump from Q10, the header length (in decimal) is: ________ bytes`,
    answer: "8",
    solution: `A UDP header always has a fixed length of <b>8 bytes</b>.`
  },
  {
    id: 10613, displayId: "Q13", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `TCP host A sends 10KB message to TCP destination B. A TCP connection between A and B is already established. MSS used by A is 500 bytes. Initial sequence number used by A is 50. All packets reach destination. Which of the following is NOT a possible sequence number of segments sent from A to B?`,
    options: [
      { key: "a", text: "550" },
      { key: "b", text: "1050" },
      { key: "c", text: "2050" },
      { key: "d", text: "2250" }
    ],
    answer: "d",
    solution: `Sequence numbers start at 50 and increment by MSS = 500: $50, 550, 1050, 1550, 2050, 2550, \\dots$. <b>2250</b> is not possible.`
  },
  {
    id: 10614, displayId: "Q14", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `Consider a TCP session with an end-to-end bandwidth of 1 Gbps ($= 10^9$ bits-per-second). The session starts with a sequence number of 0. The minimum time (in seconds) before this sequence number can be used again is ________. (Round off to two decimal places)`,
    answer: "34.36",
    solution: `32-bit sequence space $= 2^{32}$ bytes $= 2^{32} \\times 8$ bits. Wrap time $= \\frac{2^{32} \\times 8}{10^9} = 34.3597 \\approx 34.36\\text{ s}$.`
  },
  {
    id: 10615, displayId: "Q15", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `TCP is sending data at 1 Mbytes/sec. If the sequence number starts with 100,000, how long (in seconds) does it take before the sequence number goes back to 0? ________ (Rounded off to 2 decimal places)`,
    answer: "4294.87",
    solution: `Remaining bytes before wraparound $= 2^{32} - 100000 = 4294867296$. At $10^6$ B/s, time $= 4294.867 \\approx 4294.87\\text{ s}$.`
  },
  {
    id: 10616, displayId: "Q16", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Consider a TCP connection with a Round trip time of 20 ms. Assume that the network has a bandwidth of 10 Mbps and that packets are 1000 bytes. What should be the window size to fully utilize the network capacity? ________ Kb.`,
    answer: "200",
    solution: `Bandwidth-delay product $= 10\\text{ Mbps} \\times 20\\text{ ms} = 10 \\times 10^3\\text{ kbps} \\times 0.02\\text{ s} = 200\\text{ Kb}$.`
  },
  {
    id: 10617, displayId: "Q17", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `<b>Data for Q17–Q18:</b> You are hired to design a reliable byte-stream protocol that uses sliding window (like TCP). This protocol will run over a 100-Mbps network. The RTT of the network is 100 ms, and the maximum segment lifetime is 60 seconds.<br><br>How many bits would you include in the Advertised Window field of your protocol header? ________`,
    answer: "1.25",
    solution: `Printed answer key gives <b>1.25</b>. <i>Note:</i> $100\\text{ Mbps} \\times 100\\text{ ms} = 10^7\\text{ bits} = 1.25\\text{ MB}$ (the window size in bytes); in header <i>bits</i>, it would be $\\lceil \\log_2(1.25 \\times 10^6) \\rceil = 21$ bits.`
  },
  {
    id: 10618, displayId: "Q18", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `Using the same protocol design parameters as Q17 (100 Mbps, RTT = 100 ms, MSL = 60 s), how many bits would you include in the Sequence Num field of your protocol header? ________`,
    answer: "30",
    solution: `Bytes sent during MSL $= 100\\text{ Mbps} \\times 60\\text{ s} / 8 = 7.5 \\times 10^8$ bytes. Bits needed $= \\lceil \\log_2(7.5 \\times 10^8) \\rceil = 30$ bits.`
  },
  {
    id: 10619, displayId: "Q19", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `The bytes of data being transferred in each connection are numbered by TCP. The numbering starts with a:`,
    options: [
      { key: "a", text: "0" },
      { key: "b", text: "1" },
      { key: "c", text: "Randomly generated number" },
      { key: "d", text: "None of the choices are correct" }
    ],
    answer: "c",
    solution: `TCP chooses a random 32-bit Initial Sequence Number (ISN) for each connection to prevent old duplicate segments from confusing new connections.`
  },
  {
    id: 10620, displayId: "Q20", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `TCP assigns a sequence number to each segment that is being sent. The sequence number for each segment is the number of the _______ byte carried in that segment.`,
    options: [
      { key: "a", text: "First" },
      { key: "b", text: "Last" },
      { key: "c", text: "Middle" },
      { key: "d", text: "None of the choices are correct" }
    ],
    answer: "a",
    solution: `The TCP sequence number identifies the <b>first</b> data byte carried in that segment.`
  },
  {
    id: 10621, displayId: "Q21", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `A SYN segment cannot carry data; it consumes _____ sequence number(s).`,
    options: [
      { key: "a", text: "No" },
      { key: "b", text: "One" },
      { key: "c", text: "Two" },
      { key: "d", text: "None of the choices are correct" }
    ],
    answer: "b",
    solution: `A SYN flag consumes <b>1</b> sequence number even though it carries no payload data.`
  },
  {
    id: 10622, displayId: "Q22", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `A SYN + ACK segment cannot carry data; it consumes _____ sequence numbers.`,
    options: [
      { key: "a", text: "No" },
      { key: "b", text: "Three" },
      { key: "c", text: "Two" },
      { key: "d", text: "None of the choices are correct" }
    ],
    answer: "d",
    solution: `Printed answer key gives <b>d (None of the choices are correct)</b> because a SYN+ACK consumes <b>1</b> sequence number (for SYN; ACK consumes 0), and "One" is not listed.`
  },
  {
    id: 10623, displayId: "Q23", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `An ACK segment, if carrying no data, consumes ______ sequence number(s).`,
    options: [
      { key: "a", text: "No" },
      { key: "b", text: "One" },
      { key: "c", text: "Two" },
      { key: "d", text: "None of the choices are correct" }
    ],
    answer: "a",
    solution: `Pure ACK segments carrying no data consume <b>no</b> sequence numbers.`
  },
  {
    id: 10624, displayId: "Q24", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `<b>Data for Q24–Q26:</b> Host A initiates a TCP connection with host B by sending a SYN packet, and B responds with a SYN-ACK packet. Upon receiving the SYN-ACK packet, A responds with an ACK packet.<br><br>What is the earliest time that A can start sending data to B?`,
    options: [
      { key: "a", text: "Immediately after sending the SYN packet to B" },
      { key: "b", text: "Immediately after receiving the SYN-ACK packet from B" },
      { key: "c", text: "Immediately after receiving data from B" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Host A transitions to <code>ESTABLISHED</code> upon receiving B's SYN-ACK, so it can send data immediately after (even piggybacked on the final ACK).`
  },
  {
    id: 10625, displayId: "Q25", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `What is the earliest time that B can start sending data to A?`,
    options: [
      { key: "a", text: "Immediately after receiving the SYN packet from A" },
      { key: "b", text: "Immediately after sending the SYN-ACK packet to A" },
      { key: "c", text: "Immediately after receiving the ACK packet from A" },
      { key: "d", text: "Immediately after receiving data from A" }
    ],
    answer: "c",
    solution: `Host B enters <code>ESTABLISHED</code> only after receiving A's ACK completing the 3-way handshake.`
  },
  {
    id: 10626, displayId: "Q26", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `Suppose the ACK packet from A gets lost. What ultimately triggers A to retransmit the lost ACK packet? Assume no other packets get lost and no data packets are sent.`,
    options: [
      { key: "a", text: "A retransmission timeout at A, triggering a retransmission of the SYN packet" },
      { key: "b", text: "A retransmission timeout at B, triggering a retransmission of the SYN-ACK packet" },
      { key: "c", text: "Three duplicate packet from B" },
      { key: "d", text: "None of the above" }
    ],
    answer: "b",
    solution: `Pure ACKs are not timed out by the sender. Instead, B's retransmission timer expires and B resends the SYN-ACK, prompting A to resend the ACK.`
  },
  {
    id: 10627, displayId: "Q27", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `<b>Data for Q27–Q34:</b> As per the TCP connection state diagram, initially the server connection is in the <code>LISTEN</code> state and the client is in the <code>SYN-SENT</code> state.<br><br>On receiving the SYN segment from the TCP client the state of the TCP server is:`,
    options: [
      { key: "a", text: "SYN-RCVD" },
      { key: "b", text: "ESTABLISHED" },
      { key: "c", text: "SYN-SENT" },
      { key: "d", text: "LISTEN" }
    ],
    answer: "a",
    solution: `When a server in <code>LISTEN</code> receives SYN and replies with SYN+ACK, it moves to <b>SYN-RCVD</b>.`
  },
  {
    id: 10628, displayId: "Q28", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `On receiving the SYN + ACK segment from the TCP Server the state of the TCP Client is:`,
    options: [
      { key: "a", text: "SYN-RCVD" },
      { key: "b", text: "ESTABLISHED" },
      { key: "c", text: "SYN-SENT" },
      { key: "d", text: "LISTEN" }
    ],
    answer: "b",
    solution: `Upon receiving SYN+ACK and sending ACK, the client transitions from <code>SYN-SENT</code> to <b>ESTABLISHED</b>.`
  },
  {
    id: 10629, displayId: "Q29", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `On receiving the ACK segment from the TCP client in response to the SYN + ACK segment, the state of the TCP server is:`,
    options: [
      { key: "a", text: "SYN-RCVD" },
      { key: "b", text: "ESTABLISHED" },
      { key: "c", text: "SYN-SENT" },
      { key: "d", text: "LISTEN" }
    ],
    answer: "b",
    solution: `Receiving the client's ACK completes the handshake and moves the server from <code>SYN-RCVD</code> to <b>ESTABLISHED</b>.`
  },
  {
    id: 10630, displayId: "Q30", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `When the client process has no more data to send, it issues an active close. The client TCP sends a FIN segment. The state of the client TCP after sending the FIN segment is:`,
    options: [
      { key: "a", text: "ESTABLISHED" },
      { key: "b", text: "FIN-WAIT-1" },
      { key: "c", text: "FIN-WAIT-2" },
      { key: "d", text: "CLOSE-WAIT" }
    ],
    answer: "b",
    solution: `After sending FIN on active close, the client transitions to <b>FIN-WAIT-1</b>.`
  },
  {
    id: 10631, displayId: "Q31", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `When the server TCP receives a FIN segment from the client TCP signifying no more data to be sent, the server sends an ACK to the client and delivers outstanding data in its queue to the application. The state of the server TCP after sending the ACK segment is:`,
    options: [
      { key: "a", text: "ESTABLISHED" },
      { key: "b", text: "FIN-WAIT-1" },
      { key: "c", text: "FIN-WAIT-2" },
      { key: "d", text: "CLOSE-WAIT" }
    ],
    answer: "d",
    solution: `Receiving FIN and replying with ACK moves the server (passive closer) into <b>CLOSE-WAIT</b>.`
  },
  {
    id: 10632, displayId: "Q32", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `When client TCP receives the ACK for the sent FIN, the server TCP can still send data to the client and receive acknowledgments, but no data can flow in the other direction. The state of the client TCP is:`,
    options: [
      { key: "a", text: "ESTABLISHED" },
      { key: "b", text: "FIN-WAIT-1" },
      { key: "c", text: "FIN-WAIT-2" },
      { key: "d", text: "CLOSE-WAIT" }
    ],
    answer: "c",
    solution: `Receiving the ACK for its FIN moves the client from <code>FIN-WAIT-1</code> to <b>FIN-WAIT-2</b>.`
  },
  {
    id: 10633, displayId: "Q33", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `The server TCP sends a FIN to the client to show that it is closing the connection too. After sending FIN, the state of the server TCP is:`,
    options: [
      { key: "a", text: "FIN-WAIT-1" },
      { key: "b", text: "FIN-WAIT-2" },
      { key: "c", text: "CLOSE-WAIT" },
      { key: "d", text: "LAST-ACK" }
    ],
    answer: "d",
    solution: `After sending its own FIN from <code>CLOSE-WAIT</code>, the server waits for the final ACK in <b>LAST-ACK</b>.`
  },
  {
    id: 10634, displayId: "Q34", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `When the FIN segment is received by the client TCP, the client TCP sends an ACK segment in response. The state of the client TCP after sending ACK is:`,
    options: [
      { key: "a", text: "FIN-WAIT-1" },
      { key: "b", text: "FIN-WAIT-2" },
      { key: "c", text: "CLOSE-WAIT" },
      { key: "d", text: "TIME-WAIT" }
    ],
    answer: "d",
    solution: `After sending the final ACK, the client enters <b>TIME-WAIT</b> (for 2 MSL) before moving to <code>CLOSED</code>.`
  },
  {
    id: 10635, displayId: "Q35", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `<b>Data for Q35–Q38:</b> Consider Alice (web server, TCP send buffer = 512 bytes) sending data to Bob (browser, TCP receive buffer = 1024 bytes). Assume TCP sequence numbers began at 0.<br><br>Bob’s stack received up to byte 560 in order from Alice, although its browser has only read up to the first 60 bytes. What will be the advertised window (in bytes) in the TCP header that Bob next sends to Alice? ________`,
    answer: "524",
    solution: `Free receive buffer $= 1024 - (560 - 60) = 1024 - 500 = 524$ bytes. (The ACK number sent alongside this window would be 560/561; printed key gives <b>524</b>.)`
  },
  {
    id: 10636, displayId: "Q36", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `Later in the same connection, Alice’s congestion window is set to 1 MSS = 536 bytes and the advertised flow-control window from Bob is 560 bytes. The last ACK that Alice received from Bob is byte 700, and the last byte that Alice sends to Bob is byte 900.<br><br>What is the smallest byte number that Bob will not accept? ________`,
    answer: "1261",
    solution: `Bob accepts up to byte $700 + 560 = 1260$. The smallest byte number Bob will not accept is <b>1261</b>.`
  },
  {
    id: 10637, displayId: "Q37", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `Using the same parameters as Q36, assuming Alice doesn’t receive any more ACKs and her window does not change, what is the greatest byte number that Alice can send? ________`,
    answer: "1236",
    solution: `Effective send window $= \\min(\\text{cwnd}, \\text{rwnd}) = \\min(536, 560) = 536$ bytes. Greatest byte $= 700 + 536 = 1236$.`
  },
  {
    id: 10638, displayId: "Q38", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `Using the same parameters as Q36, assuming Alice doesn’t receive any additional ACKs, how many more bytes can the web server running on Alice write to its network socket before blocking? ________`,
    answer: "312",
    solution: `Alice's send buffer is 512 bytes. Unacknowledged bytes in buffer $= 900 - 700 = 200$ bytes. Remaining buffer space $= 512 - 200 = 312$ bytes.`
  },
  {
    id: 10639, displayId: "Q39", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `Consider the following statements about TCP:<br>S1: A TCP connection established between two hosts A and B. It is possible for the TCP port number on Host A to be the same as the TCP port number on Host B.<br>S2: A TCP host sending an acknowledgement piggybacked on a data segment. It is possible for the sequence number field and the acknowledgement number field in the header of this segment to be identical.<br>Which of the above statements is/are TRUE?`,
    options: [
      { key: "a", text: "S1 only" },
      { key: "b", text: "S2 only" },
      { key: "c", text: "Both S1 and S2" },
      { key: "d", text: "Neither S1 nor S2" }
    ],
    answer: "c",
    solution: `A TCP connection is identified by the 4-tuple (src IP, src port, dst IP, dst port), so both hosts can use the same port number (S1 true). Sequence and ACK numbers belong to independent byte streams in opposite directions, so they can be equal (S2 true).`
  },
  {
    id: 10640, displayId: "Q40", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 2,
    question: `TCP provides reliable transfer through a mixture of sequence number, receiver buffer, cumulative acknowledgement, and fast retransmission. Which of the following statements is/are TRUE?<br>1. Host A is sending Host B a large file over a TCP connection. Assume Host B has no data to send Host A. Host B will not send acknowledgments to Host A because Host B cannot piggyback the acknowledgments on data.<br>2. The TCP segment has a field in its header for rwnd.<br>3. Suppose Host A sends one segment with sequence number 38 and 4 bytes of data over a TCP connection to Host B. In this same segment the acknowledgment number is necessarily 42.`,
    options: [
      { key: "a", text: "1 and 3 only" },
      { key: "b", text: "2 and 3 only" },
      { key: "c", text: "1, 2 and 3 only" },
      { key: "d", text: "All are false statements" }
    ],
    answer: "b",
    solution: `Printed answer key gives <b>b (2 and 3 only)</b>. Statement 1 is false (TCP sends standalone ACKs). Statement 2 is true (16-bit window field = rwnd). <i>Note:</i> Strictly, statement 3 is also false because the ACK number in A's segment refers to the next byte A expects from B, not $38 + 4 = 42$.`
  },
  {
    id: 10641, displayId: "Q41", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 2,
    question: `<b>Data for Q41–Q49:</b> Consider the TCP Reno congestion window (cwnd, in segments) vs. transmission round (starting at 1):<br>Round 1: 1, Round 2: 2, Round 3: 4, Round 4: 8, Round 5: 16, Round 6: 32, Round 7: 33, ..., Round 15: 41, Round 16: 42 &rarr; drops to 21 at Round 17, then linear increase to 26 at Round 22 &rarr; drops to 1 at Round 23, Round 24: 2, Round 25: 4, Round 26: 8.<br><br>The intervals of time when TCP slow start is operating:`,
    options: [
      { key: "a", text: "1–26" },
      { key: "b", text: "1–6 and 23–26" },
      { key: "c", text: "31–41 and 21–26" },
      { key: "d", text: "6–22" }
    ],
    answer: "b",
    solution: `cwnd doubles exponentially during rounds <b>1–6</b> (1→32) and <b>23–26</b> (1→8).`
  },
  {
    id: 10642, displayId: "Q42", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 2,
    question: `Using the TCP Reno plot from Q41, the intervals of time when TCP congestion avoidance is operating (AIMD):`,
    options: [
      { key: "a", text: "1–26" },
      { key: "b", text: "1–6 and 23–26" },
      { key: "c", text: "31–41 and 21–26" },
      { key: "d", text: "6–22" }
    ],
    answer: "d",
    solution: `cwnd grows linearly (+1 segment/RTT) during rounds <b>6–16</b> (32→42) and <b>17–22</b> (21→26), i.e., <b>6–22</b>. <i>Note:</i> Option (d) is misprinted as <code>(c) 6-22</code> in the PDF, and the answer key highlights <b>D</b> in red.`
  },
  {
    id: 10643, displayId: "Q43", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `Using the TCP Reno plot from Q41, after the 16th transmission round, is segment loss detected by:`,
    options: [
      { key: "a", text: "a triple duplicate ACK" },
      { key: "b", text: "a timeout" },
      { key: "c", text: "Cumulative ACK" },
      { key: "d", text: "None of the mentioned" }
    ],
    answer: "a",
    solution: `After round 16, cwnd drops from 42 to half its value (21) rather than 1, which indicates a <b>triple duplicate ACK</b> (fast recovery).`
  },
  {
    id: 10644, displayId: "Q44", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP Reno plot from Q41, what is the initial value of ssthreshold (in segments) at the first transmission round? ________`,
    answer: "32",
    solution: `Exponential growth stops and linear growth begins at cwnd $= 32$ (round 6), so initial <code>ssthresh</code> $= 32$.`
  },
  {
    id: 10645, displayId: "Q45", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP Reno plot from Q41, what is the value of ssthreshold (in segments) at the 18th transmission round? ________`,
    answer: "21",
    solution: `Loss occurs at round 16 with cwnd $= 42$, so <code>ssthresh</code> is set to $42 / 2 = 21$.`
  },
  {
    id: 10646, displayId: "Q46", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP Reno plot from Q41, what is the value of ssthreshold (in segments) at the 24th transmission round? ________`,
    answer: "13",
    solution: `Loss (timeout) occurs after round 22 with cwnd $= 26$, so <code>ssthresh</code> is set to $26 / 2 = 13$.`
  },
  {
    id: 10647, displayId: "Q47", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `Using the TCP Reno plot from Q41, during what transmission round is the 70th segment sent? ________`,
    answer: "7",
    solution: `Cumulative segments sent: R1: 1, R2: 3, R3: 7, R4: 15, R5: 31, R6: 63, R7: 63+33 = 96. The 70th segment is sent during round <b>7</b>.`
  },
  {
    id: 10648, displayId: "Q48", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP Reno plot from Q41, assuming a packet loss is detected after the 26th round by the receipt of a triple duplicate ACK, what will be the value of the congestion-window size (in segments)? ________`,
    answer: "4",
    solution: `At round 26, cwnd $= 8$. On triple duplicate ACK, TCP Reno sets cwnd $= \\lfloor 8 / 2 \\rfloor = 4$.`
  },
  {
    id: 10649, displayId: "Q49", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Using the TCP Reno plot from Q41, assuming a packet loss is detected after the 26th round by the receipt of a triple duplicate ACK, what will be the value of ssthreshold (in segments)? ________`,
    answer: "4",
    solution: `At round 26, cwnd $= 8$, so <code>ssthresh</code> $= \\lfloor 8 / 2 \\rfloor = 4$.`
  },
  {
    id: 10650, displayId: "Q50", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Consider a TCP connection that has congestion window of size 4000 bytes. The MSS is 1000 byte. If there is one ACK per packet and the connection is in linear phase, what is the size of congestion window (in bytes) after transmitting 4 MSS and receiving ACK for all of them? ________`,
    answer: "5000",
    solution: `In the linear (congestion avoidance) phase, receiving ACKs for 1 full window (4 MSS) increases cwnd by 1 MSS: $4000 + 1000 = 5000$ bytes.`
  },
  {
    id: 10651, displayId: "Q51", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 1,
    question: `Consider a TCP connection that has congestion window of size 4000 bytes. The MSS is 1000 byte. If there is one ACK per packet and the connection is in slow-start phase, what is the size of congestion window (in bytes) after transmitting 2 MSS and receiving ACK for all of them? ________`,
    answer: "6000",
    solution: `In slow start, each ACK increases cwnd by 1 MSS. After 2 ACKs: $4000 + 2(1000) = 6000$ bytes.`
  },
  {
    id: 10652, displayId: "Q52", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `TCP provides congestion control through slow start and AIMD (additive increase and multiplicative decrease). Which of the following statements is/are TRUE?<br>S1. Consider congestion control in TCP. When a timer expires at the sender, the threshold is set to one half of its previous value.<br>S2. The slow start is really slow, which is one of the overhead introduced by congestion control.`,
    options: [
      { key: "a", text: "S1 only" },
      { key: "b", text: "S2 only" },
      { key: "c", text: "Both S1 and S2" },
      { key: "d", text: "Neither S1 nor S2" }
    ],
    answer: "d",
    solution: `On timeout, <code>ssthresh</code> is set to half of the <i>current cwnd</i> (not half of its previous threshold value), so S1 is false. Slow start grows exponentially (fast, not slow), so S2 is false.`
  },
  {
    id: 10653, displayId: "Q53", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `Which of the following statements is/are false?<br>1. In TCP three duplicate ACKs mean that data packets have been received out of order but all data is successfully received.<br>2. Sending the ACK of every TCP segment is useful because it keeps the sender’s congestion window size constant.<br>3. A TCP sender only retransmits a packet when it has not received an ACK of the segment within a time-out interval.`,
    options: [
      { key: "a", text: "Only 1 and 3" },
      { key: "b", text: "Only 2 and 3" },
      { key: "c", text: "Only 3" },
      { key: "d", text: "All are false" }
    ],
    answer: "d",
    solution: `1 is false (duplicate ACKs indicate a missing segment), 2 is false (ACKs grow cwnd), and 3 is false (fast retransmit happens on 3 duplicate ACKs before timeout). Thus <b>All are false</b>.`
  },
  {
    id: 10654, displayId: "Q54", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 2,
    question: `Which of the following is/are true about TCP’s reliable data transfer?<br>1. TCP uses multiple timers.<br>2. TCP may retransmit packets upon receiving duplicate acknowledgements.<br>3. TCP may retransmit packets upon timer timeout events.<br>4. TCP receiver always transmits acknowledgement immediately upon receiving a data packet.<br>5. TCP uses cumulative acknowledgement.`,
    options: [
      { key: "a", text: "1, 3 and 5 only" },
      { key: "b", text: "2, 3 and 4 only" },
      { key: "c", text: "2, 3 and 5 only" },
      { key: "d", text: "1, 2 and 4 only" }
    ],
    answer: "a",
    solution: `Printed answer key gives <b>a (1, 3 and 5 only)</b>. (<i>Note:</i> Statement 2 is also true in TCP Reno/Tahoe, while 4 is false due to delayed ACKs.)`
  },
  {
    id: 10655, displayId: "Q55", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `Which of following techniques does TCP use to detect lost segments?<br>1. A timeout<br>2. Four acknowledgments for the same segment<br>3. NACKs for the missing<br>4. Congestion control notification from network`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "2 and 3 only" },
      { key: "c", text: "1 and 3 only" },
      { key: "d", text: "3 and 4 only" }
    ],
    answer: "a",
    solution: `TCP detects lost segments via a <b>timeout</b> (1) and <b>1 original ACK + 3 duplicate ACKs = 4 ACKs for the same segment</b> (2). TCP does not use NACKs.`
  },
  {
    id: 10656, displayId: "Q56", subject: "Computer Networks", topic: "Transport Layer", type: "MSQ", marks: 2,
    question: `[MSQ] Which of the following statements is/are always FALSE?<br>1. The size of the TCP rwnd never changes throughout the duration of the connection.<br>2. Suppose Host A is sending Host B a large file over a TCP connection. The number of unacknowledged bytes that A sends cannot exceed the size of the receiver buffer.<br>3. Suppose Host A is sending Host B a large file over a TCP connection. If the sequence number for a segment of this connection is $m$, then the sequence number for the subsequent segment will necessarily be $m+1$.<br>4. Consider congestion control in TCP. When the timer expires at the sender, the value of ssthresh is set to one half of its previous value.`,
    options: [
      { key: "a", text: "Statement 1" },
      { key: "b", text: "Statement 2" },
      { key: "c", text: "Statement 3" },
      { key: "d", text: "Statement 4" }
    ],
    answer: ["a", "c", "d"],
    solution: `Statements <b>1, 3, and 4</b> (printed key: <code>i.iii,iv</code>) are false: rwnd varies with buffer space, next sequence number is $m + \\text{payload length}$, and ssthresh is set to half of current <code>cwnd</code> (not previous ssthresh).`
  },
  {
    id: 10657, displayId: "Q57", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `The order of the TCP system calls issued by the TCP server is:`,
    options: [
      { key: "a", text: "Socket(); Listen(); Bind(); Accept(); Send(); Receive();" },
      { key: "b", text: "Socket(); Bind(); Listen(); Accept(); Send(); Receive();" },
      { key: "c", text: "Socket(); Listen(); Bind(); Accept(); Receive(); Send();" },
      { key: "d", text: "Socket(); Bind(); Listen(); Accept(); Receive(); Send();" }
    ],
    answer: "d",
    solution: `Standard TCP server sequence: <code>socket() → bind() → listen() → accept() → recv() → send()</code>.`
  },
  {
    id: 10658, displayId: "Q58", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `The order of the TCP system calls issued by the TCP client is:`,
    options: [
      { key: "a", text: "Socket(); Connect(); Send(); Receive();" },
      { key: "b", text: "Socket(); Bind(); Connect(); Receive(); Send();" },
      { key: "c", text: "Socket(); Bind(); Connect(); Accept(); Receive(); Send();" },
      { key: "d", text: "Socket(); Bind(); Listen(); Connect(); Send(); Receive();" }
    ],
    answer: "a",
    solution: `Standard TCP client sequence: <code>socket() → connect() → send() → recv()</code>.`
  },
  {
    id: 10659, displayId: "Q59", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 2,
    question: `Match each statement on the right with the socket function on the left:<pre class="code-block"><code>1. bind     a. Tells the OS whether this socket will be a TCP or UDP socket
2. listen   b. Waits for data to be available for reading
3. connect  c. In a server, establishes the port number at which clients can contact the server
4. socket   d. Returns a new socket descriptor after a client contacts the server
5. accept   e. Cleans up completed per-client server processes in a forking TCP server
6. close    f. Identifies the host address and port number of a server that a client wishes to communicate with
7. recv     g. Tells the OS to allow connections to be made to the port associated with a socket</code></pre>`,
    options: [
      { key: "a", text: "1-c, 2-g, 3-f, 4-a, 5-d, 6-e, 7-b" },
      { key: "b", text: "1-g, 2-c, 3-a, 4-f, 5-d, 6-e, 7-b" },
      { key: "c", text: "1-d, 2-g, 3-f, 4-a, 5-c, 6-e, 7-b" },
      { key: "d", text: "1-g, 2-c, 3-f, 4-a, 5-d, 6-e, 7-b" }
    ],
    answer: "a",
    solution: `<code>bind→c</code>, <code>listen→g</code>, <code>connect→f</code>, <code>socket→a</code>, <code>accept→d</code>, <code>close→e</code>, <code>recv→b</code>.`
  },
  {
    id: 10660, displayId: "Q60", subject: "Computer Networks", topic: "Transport Layer", type: "MSQ", marks: 2,
    question: `[MSQ] Which of the following about TCP socket programming is/are TRUE (assuming no errors)?`,
    options: [
      { key: "a", text: "accept() returns when the receiver completes the three-way TCP handshake." },
      { key: "b", text: "When a TCP sender calls close(), the network stack immediately sends a FIN packet to its peer." },
      { key: "c", text: "The return value of recv() specifies the number of bytes read from a socket, or if the socket was closed or an error was encountered." },
      { key: "d", text: "send() on a TCP socket causes a sender to generate a TCP/IP packet and send it out the appropriate network interface." }
    ],
    answer: ["a", "c"],
    solution: `<code>accept()</code> returns after the 3-way handshake completes (a), and <code>recv()</code> returns bytes read, 0 on close, or -1 on error (c). <code>close()</code> and <code>send()</code> may buffer data first.`
  },
  {
    id: 10661, displayId: "Q61", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `Consider an application bound to UDP port 200. What happens if somebody decides to run two instances of this application on one machine and 4 UDP segments arrive at port 200?`,
    options: [
      { key: "a", text: "Both instances of the application receive all 4 segments." },
      { key: "b", text: "One instance receives all 4 segments." },
      { key: "c", text: "Some segments are received by one instance; other segments are received by the other instance." },
      { key: "d", text: "One instance receives segments 1 and 3, the other receives segments 2 and 4." }
    ],
    answer: "b",
    solution: `Without multicast/broadcast, a single UDP unicast socket bound to port 200 receives all 4 segments (<b>b</b>).`
  },
  {
    id: 10662, displayId: "Q62", subject: "Computer Networks", topic: "Transport Layer", type: "MCQ", marks: 1,
    question: `UDP and TCP use 1s complement for their checksums. Suppose you have the following three 8-bit bytes: <code>01010101</code>, <code>01110000</code>, and <code>01001100</code>. What is the checksum for these three bytes?`,
    options: [
      { key: "a", text: "00010010" },
      { key: "b", text: "00010001" },
      { key: "c", text: "11101101" },
      { key: "d", text: "11101110" }
    ],
    answer: "c",
    solution: `$01010101 + 01110000 = 11000101$. Adding $01001100$ gives $1\\,00010001$. End-around carry: $00010001 + 1 = 00010010$. 1's complement: <b>11101101</b>.`
  },
  {
    id: 10663, displayId: "Q63", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `Assume that the bandwidth for a TCP connection is 1 Mbps. Let $x$ be the value of RTT in milliseconds after which the TCP window scale option is needed. ________ (rounded off to two decimal places)`,
    answer: "524.28",
    solution: `Max unscaled TCP window $= 65535$ bytes $= 524280$ bits. RTT threshold $= \\frac{524280}{10^6} = 0.52428\\text{ s} = 524.28\\text{ ms}$.`
  },
  {
    id: 10664, displayId: "Q64", subject: "Computer Networks", topic: "Transport Layer", type: "NAT", marks: 2,
    question: `Assume that the bandwidth for a TCP connection is 1 Mbps. Let $x$ be the maximum possible window size with window scale option. Then the value of $x$ is ________ Mbytes. (Rounded off to two decimal places)`,
    answer: "1023.98",
    solution: `Max scaled window $= 65535 \\times 2^{14}$ bytes $= \\frac{65535 \\times 2^{14}}{2^{20}}\\text{ MB} = \\frac{65535}{64} \\approx 1023.98\\text{ MB}$.`
  }
];
