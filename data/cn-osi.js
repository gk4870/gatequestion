window.CN_OSI = [
  {
    id: 10001, displayId: "Q1", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which option contains the name of the layer responsible for translating, encrypting and compressing data within the OSI model?`,
    options: [
      { key: "a", text: "Physical Layer" },
      { key: "b", text: "Network Layer" },
      { key: "c", text: "Session Layer" },
      { key: "d", text: "Presentation Layer" }
    ],
    answer: "d",
    solution: `The <b>Presentation Layer</b> (Layer 6) handles data translation (syntax/encoding), encryption/decryption, and compression.`
  },
  {
    id: 10002, displayId: "Q2", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer of the OSI is the Date encapsulated into segments?`,
    options: [
      { key: "a", text: "Transport Layer" },
      { key: "b", text: "Network Layer" },
      { key: "c", text: "Data Link Layer" },
      { key: "d", text: "Physical Layer" }
    ],
    answer: "a",
    solution: `The PDU of the <b>Transport Layer</b> (Layer 4) is called a <b>segment</b> (in TCP).`
  },
  {
    id: 10003, displayId: "Q3", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which OSI layer provides mechanical, electrical, procedural requirements for activating and maintaining physical link?`,
    options: [
      { key: "a", text: "Presentation" },
      { key: "b", text: "Network" },
      { key: "c", text: "Application" },
      { key: "d", text: "Physical" }
    ],
    answer: "d",
    solution: `The <b>Physical Layer</b> (Layer 1) defines mechanical, electrical, functional, and procedural characteristics of the physical link.`
  },
  {
    id: 10004, displayId: "Q4", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer is responsible for determining if sufficient resources for the intended communication exist?`,
    options: [
      { key: "a", text: "Application" },
      { key: "b", text: "Network" },
      { key: "c", text: "Session" },
      { key: "d", text: "Presentation" }
    ],
    answer: "a",
    solution: `The <b>Application Layer</b> (Layer 7) identifies communication partners, determines resource availability, and synchronizes communication.`
  },
  {
    id: 10005, displayId: "Q5", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer of the OSI is the Date encapsulated into datagrams?`,
    options: [
      { key: "a", text: "Transport Layer" },
      { key: "b", text: "Network Layer" },
      { key: "c", text: "Data Link Layer" },
      { key: "d", text: "Physical Layer" }
    ],
    answer: "b",
    solution: `The PDU of the <b>Network Layer</b> (Layer 3) is called a <b>packet</b> or <b>datagram</b>.`
  },
  {
    id: 10006, displayId: "Q6", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `In the OSI model, all the layers except one append only a header to the above layer's data. The one layer that adds both a header as well as a trailer is the`,
    options: [
      { key: "a", text: "Transport" },
      { key: "b", text: "Network" },
      { key: "c", text: "Data Link" },
      { key: "d", text: "Physical" }
    ],
    answer: "c",
    solution: `The <b>Data Link Layer</b> (Layer 2) adds both a header and a trailer (e.g., CRC/FCS for error detection) to form a frame.`
  },
  {
    id: 10007, displayId: "Q7", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `According to OSI Model which layer establishes, maintains, and terminates communications between Applications located on different devices?`,
    options: [
      { key: "a", text: "Application" },
      { key: "b", text: "Presentation" },
      { key: "c", text: "Session" },
      { key: "d", text: "Transport" }
    ],
    answer: "c",
    solution: `The <b>Session Layer</b> (Layer 5) establishes, manages, and terminates sessions between applications.`
  },
  {
    id: 10008, displayId: "Q8", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer of the OSI is the Date encapsulated into frames?`,
    options: [
      { key: "a", text: "Transport Layer" },
      { key: "b", text: "Network Layer" },
      { key: "c", text: "Data Link Layer" },
      { key: "d", text: "Physical Layer" }
    ],
    answer: "c",
    solution: `The PDU of the <b>Data Link Layer</b> (Layer 2) is a <b>frame</b>.`
  },
  {
    id: 10009, displayId: "Q9", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer in OSI model is responsible for synchronizing sending and receiving applications?`,
    options: [
      { key: "a", text: "Presentation" },
      { key: "b", text: "Session" },
      { key: "c", text: "Transport" },
      { key: "d", text: "Application" }
    ],
    answer: "d",
    solution: `Per the printed answer key, the answer is <b>(d) Application</b> (identifying communication partners and synchronizing application-level communication; note that checkpoint-based dialogue synchronization is traditionally associated with the Session layer).`
  },
  {
    id: 10010, displayId: "Q10", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `What is the correct order of layers in the ISO OSI model form layer 7<sup>th</sup> to layer 1<sup>st</sup>?`,
    options: [
      { key: "a", text: "Physical, Data Link, Network, Transport, Session, Presentation and Application" },
      { key: "b", text: "Physical, Data Link, Network, Transport, Presentation, Session and Application" },
      { key: "c", text: "Application, Presentation, Session, Transport, Network, Data Link and Physical." },
      { key: "d", text: "Application, Session, Presentation, Transport, Network, Data Link and Physical" }
    ],
    answer: "c",
    solution: `From Layer 7 down to Layer 1: <b>Application, Presentation, Session, Transport, Network, Data Link, Physical</b>.`
  },
  {
    id: 10011, displayId: "Q11", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Consider to the following list.<br>1. Segments<br>2. Bits<br>3. Datagrams<br>4. Message<br>5. Frames<br>Select the correct order of data encapsulation when a device sends information.`,
    options: [
      { key: "a", text: "1 – 3 – 5 - 4 - 2" },
      { key: "b", text: "2 – 1 – 3 – 5 – 4" },
      { key: "c", text: "4 – 1 – 3 – 5 – 2" },
      { key: "d", text: "4 – 3 – 1 – 2 - 5" }
    ],
    answer: "c",
    solution: `Top-down encapsulation order: Message (4) → Segments (1) → Datagrams (3) → Frames (5) → Bits (2).`
  },
  {
    id: 10012, displayId: "Q12", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which one of the following layer is responsible for the flow control, error control and congestion control in the TCP/IP model?`,
    options: [
      { key: "a", text: "Transport Layer" },
      { key: "b", text: "Network Layer" },
      { key: "c", text: "Data Link Layer" },
      { key: "d", text: "Physical Layer" }
    ],
    answer: "a",
    solution: `In the TCP/IP model, end-to-end flow control, error control, and congestion control are performed by the <b>Transport Layer</b> (e.g., TCP).`
  },
  {
    id: 10013, displayId: "Q13", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer in TCP/IP model establishes, maintains, and terminates communications between applications located on different devices?`,
    options: [
      { key: "a", text: "Application Layer" },
      { key: "b", text: "Presentation Layer" },
      { key: "c", text: "Session Layer" },
      { key: "d", text: "Transport Layer" }
    ],
    answer: "d",
    solution: `In the TCP/IP model, there is no separate Session layer; connection setup, maintenance, and termination between applications on different devices are handled by the <b>Transport Layer</b> (per printed key: d).`
  },
  {
    id: 10014, displayId: "Q14", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `As the data packet moves from the upper to the lower layers, headers are________.`,
    options: [
      { key: "a", text: "Added" },
      { key: "b", text: "Removed" },
      { key: "c", text: "Modified" },
      { key: "d", text: "Rearranged" }
    ],
    answer: "a",
    solution: `During encapsulation (top-down at the sender), each lower layer <b>adds</b> its own header (and trailer at the Data Link layer).`
  },
  {
    id: 10015, displayId: "Q15", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `In TCP/IP_________ layer is equivalent to the combined session, presentation, and application layers of the OSI model`,
    options: [
      { key: "a", text: "Application Layer" },
      { key: "b", text: "Internet Layer" },
      { key: "c", text: "Transport Layer" },
      { key: "d", text: "Network Access Layer" }
    ],
    answer: "a",
    solution: `The TCP/IP <b>Application Layer</b> combines the functionalities of the OSI Session, Presentation, and Application layers.`
  },
  {
    id: 10016, displayId: "Q16", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer manages the reliable transfer of data from end to end?`,
    options: [
      { key: "a", text: "Network Layer" },
      { key: "b", text: "Data Link Layer" },
      { key: "c", text: "Presentation Layer" },
      { key: "d", text: "Transport Layer" }
    ],
    answer: "d",
    solution: `The <b>Transport Layer</b> provides reliable end-to-end (process-to-process) delivery.`
  },
  {
    id: 10017, displayId: "Q17", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 2,
    question: `Match the following parameters to the layers of the OSI model.<br>(a) Route determination &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (1) Application layer<br>(b) Flow control &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (2) Physical layer<br>(c) Interface to transmission media &nbsp; (3) Data link layer<br>(d) Provides access for the end user &nbsp; (4) Network layers`,
    options: [
      { key: "a", text: "a-4, b-3, c-1, d-2" },
      { key: "b", text: "a-1, b-2, c-3, d-4" },
      { key: "c", text: "a-2, b-3, c-1, d-4" },
      { key: "d", text: "a-4, b-3, c-2, d-1" }
    ],
    answer: "d",
    solution: `Route determination → Network (4); Flow control → Data link (3); Interface to transmission media → Physical (2); Access for end user → Application (1).`
  },
  {
    id: 10018, displayId: "Q18", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 2,
    question: `Match following properties with the corresponding protocol layers:<br>I. It provides end-to-end data delivery system.<br>II. It does not provide reliability, but deliver packets to a remote destination.<br>III. This layer provides node-to-node communication.<br>IV. Sometimes, it is considered as address of a host.<br>V. End users uses this layer directly.<br>VI. It can use almost any network interface available`,
    options: [
      { key: "a", text: "Application layer-&gt; I; Transport layer-&gt; II, VI; Network Layer-&gt; IV; Data link layer-&gt; III" },
      { key: "b", text: "Application layer-&gt; V; Transport layer-&gt; I; Network Layer-&gt; II, IV; Data link layer-&gt; VI, III" },
      { key: "c", text: "Application layer-&gt; III; Transport layer-&gt; I, II; Network Layer-&gt; V; Data link layer-&gt; III, IV" },
      { key: "d", text: "Application layer-&gt; V; Transport layer-&gt; I, II; Network Layer-&gt; VI; Data link layer-&gt; III, IV" }
    ],
    answer: "b",
    solution: `Application → V (used directly by end users); Transport → I (end-to-end delivery); Network → II, IV (unreliable packet delivery to remote destination, IP address identifies a host); Data link → VI, III (node-to-node communication over any network interface).`
  },
  {
    id: 10019, displayId: "Q19", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MSQ", marks: 2,
    question: `[MSQ]<br>Which of the following is/are true for below statement:<br>Error detection and recovery takes place at which layer?`,
    options: [
      { key: "a", text: "Transport" },
      { key: "b", text: "Presentation" },
      { key: "c", text: "Data link" },
      { key: "d", text: "Session Layer." }
    ],
    answer: ["a", "c"],
    solution: `Both the <b>Transport Layer</b> (end-to-end) and the <b>Data Link Layer</b> (hop-to-hop) perform error detection and recovery.`
  },
  {
    id: 10020, displayId: "Q20", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which OSI layer incorporates the MAC address and the LLC?`,
    options: [
      { key: "a", text: "Data link" },
      { key: "b", text: "Network" },
      { key: "c", text: "Physical" },
      { key: "d", text: "Transport" }
    ],
    answer: "a",
    solution: `The <b>Data Link Layer</b> is divided into two sublayers: <b>LLC</b> (Logical Link Control) and <b>MAC</b> (Media Access Control).`
  },
  {
    id: 10021, displayId: "Q21", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer handles the formatting of application data so that it will be readable by the destination system?`,
    options: [
      { key: "a", text: "Application" },
      { key: "b", text: "Presentation" },
      { key: "c", text: "Session" },
      { key: "d", text: "Transport" }
    ],
    answer: "b",
    solution: `The <b>Presentation Layer</b> translates/formats application data into a common syntax readable by the destination system.`
  },
  {
    id: 10022, displayId: "Q22", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Bit synchronization is handled at which layer?`,
    options: [
      { key: "a", text: "Data link" },
      { key: "b", text: "Session" },
      { key: "c", text: "Transport" },
      { key: "d", text: "Physical" }
    ],
    answer: "d",
    solution: `Clock/bit synchronization between sender and receiver is a function of the <b>Physical Layer</b>.`
  },
  {
    id: 10023, displayId: "Q23", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `In the OSI model, which layer functions as a liaison between user support layers and network support layers?`,
    options: [
      { key: "a", text: "Network layer" },
      { key: "b", text: "physical layer" },
      { key: "c", text: "transport layer" },
      { key: "d", text: "session layer" }
    ],
    answer: "c",
    solution: `The <b>Transport Layer</b> (Layer 4) bridges the upper user-support layers (5–7) and the lower network-support layers (1–3).`
  },
  {
    id: 10024, displayId: "Q24", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Flow control is the mechanism to regulate the flow of information, so that a fast host cannot overrun a slow one. This Is the function of the following OSI layer`,
    options: [
      { key: "a", text: "All Layers" },
      { key: "b", text: "Physical Layer" },
      { key: "c", text: "Transport Layer" },
      { key: "d", text: "Application layer" }
    ],
    answer: "c",
    solution: `End-to-end flow control between a fast host and a slow host is performed by the <b>Transport Layer</b>.`
  },
  {
    id: 10025, displayId: "Q25", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MSQ", marks: 1,
    question: `[MSQ]<br>In the OSI model, which of the following is/are an application layer service?`,
    options: [
      { key: "a", text: "Network virtual terminal" },
      { key: "b", text: "File transfer, access, and management" },
      { key: "c", text: "Mail service" },
      { key: "d", text: "none of the above" }
    ],
    answer: ["a", "b", "c"],
    solution: `All three — Network Virtual Terminal (NVT), FTAM, and Mail services — are standard OSI Application Layer services.`
  },
  {
    id: 10026, displayId: "Q26", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which answer correctly lists the OSI PDUs in order at sender site?`,
    options: [
      { key: "a", text: "Data, Packet, Frame, Segment, Bit" },
      { key: "b", text: "Bit, Data, Packet, Segment, Frame" },
      { key: "c", text: "Data, Segment, Packet, Frame, Bit" },
      { key: "d", text: "Bit, Frame, Packet, Segment, Data" }
    ],
    answer: "c",
    solution: `At the sender, PDUs flow down as: <b>Data → Segment → Packet → Frame → Bit</b>.`
  },
  {
    id: 10027, displayId: "Q27", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `The ______ layer is responsible for moving frames from one hop (node) to the next.`,
    options: [
      { key: "a", text: "physical" },
      { key: "b", text: "data link" },
      { key: "c", text: "transport" },
      { key: "d", text: "None of the choices are correct" }
    ],
    answer: "b",
    solution: `The <b>Data Link Layer</b> provides hop-to-hop (node-to-node) delivery of frames.`
  },
  {
    id: 10028, displayId: "Q28", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `The ______ layer adds a header to the packet coming from the upper layer that includes the logical Addresses of the sender and receiver.`,
    options: [
      { key: "a", text: "physical" },
      { key: "b", text: "data link" },
      { key: "c", text: "network" },
      { key: "d", text: "None of the choices are correct" }
    ],
    answer: "b",
    solution: `Per the printed answer key: <b>(b) data link</b>. Note: technically, the <b>Network Layer</b> adds logical (IP) addresses, while the Data Link Layer adds physical (MAC) addresses.`
  },
  {
    id: 10029, displayId: "Q29", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Transmission data rate is decided by`,
    options: [
      { key: "a", text: "network layer" },
      { key: "b", text: "physical layer" },
      { key: "c", text: "data link layer" },
      { key: "d", text: "transport layer" }
    ],
    answer: "b",
    solution: `The <b>Physical Layer</b> defines the data rate (number of bits sent per second) and bit duration.`
  },
  {
    id: 10030, displayId: "Q30", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `In the TCP/IP model, encryption and decryption are functions of ________layer.`,
    options: [
      { key: "a", text: "Presentation layer" },
      { key: "b", text: "transport layer" },
      { key: "c", text: "session layer" },
      { key: "d", text: "application layer" }
    ],
    answer: "d",
    solution: `Because TCP/IP has no separate Presentation layer, encryption and decryption are functions of the <b>Application Layer</b>.`
  },
  {
    id: 10031, displayId: "Q31", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layers of the OSI model are host-to-host layers of TCP/IP model?`,
    options: [
      { key: "a", text: "Transport, Session, Persentation, Application" },
      { key: "b", text: "Network, Transport, Session, Presentation" },
      { key: "c", text: "Data link, Physical" },
      { key: "d", text: "Physical, Data link, Network, Transport" }
    ],
    answer: "d",
    solution: `Per the printed answer key: <b>(d) Physical, Data link, Network, Transport</b> (note: in the 4-layer DoD model, the Transport layer itself is called Host-to-Host, while the lower layers handle network access and internetwork delivery).`
  },
  {
    id: 10032, displayId: "Q32", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `The DoD model (also called the TCP/IP stack) has four layers. Which layer of the DoD model is equivalent to the Network layer of the OSI model?`,
    options: [
      { key: "a", text: "Application" },
      { key: "b", text: "Host-to-Host" },
      { key: "c", text: "Internet" },
      { key: "d", text: "Network Access" }
    ],
    answer: "c",
    solution: `The <b>Internet Layer</b> in the DoD/TCP/IP model corresponds to the OSI Network Layer.`
  },
  {
    id: 10033, displayId: "Q33", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `In TCP/IP_________ layer is equivalent to the combined data link and physical layers of the OSI model`,
    options: [
      { key: "a", text: "Application Layer" },
      { key: "b", text: "Internet Layer" },
      { key: "c", text: "Transport Layer" },
      { key: "d", text: "Network Access Layer" }
    ],
    answer: "d",
    solution: `The <b>Network Access Layer</b> (Link Layer) combines the OSI Data Link and Physical layers.`
  },
  {
    id: 10034, displayId: "Q34", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Channel sharing is the function of which layer?`,
    options: [
      { key: "a", text: "physical layer" },
      { key: "b", text: "Media Access Control (MAC) layer" },
      { key: "c", text: "Logical Link Control (LLC)" },
      { key: "d", text: "Transport layer" }
    ],
    answer: "b",
    solution: `Sharing a broadcast/multi-access channel is handled by the <b>Media Access Control (MAC)</b> sublayer.`
  },
  {
    id: 10035, displayId: "Q35", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `____ Control means regulating the amount of data a source can send without overwhelming the destination.`,
    options: [
      { key: "a", text: "Error" },
      { key: "b", text: "congestion" },
      { key: "c", text: "flow" },
      { key: "d", text: "none of the above" }
    ],
    answer: "c",
    solution: `<b>Flow control</b> prevents a fast sender from overwhelming a slow receiver.`
  },
  {
    id: 10036, displayId: "Q36", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which of the following is generally NOT a function of the network layer?`,
    options: [
      { key: "a", text: "forwarding messages from source to destination" },
      { key: "b", text: "interpreting destination addresses for routing purposes" },
      { key: "c", text: "ensuring that every packet is received reliably" },
      { key: "d", text: "issues service requests to the data link layer" }
    ],
    answer: "c",
    solution: `Ensuring reliable packet delivery is a function of the <b>Transport Layer</b> (e.g., TCP), not the Network Layer (IP is best-effort).`
  },
  {
    id: 10037, displayId: "Q37", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MSQ", marks: 2,
    question: `[MSQ]<br>What are the services are provided by the transport layer?`,
    options: [
      { key: "a", text: "flow control" },
      { key: "b", text: "encryption of data" },
      { key: "c", text: "connection establishment" },
      { key: "d", text: "error recovery" }
    ],
    answer: ["a", "c", "d"],
    solution: `The Transport Layer provides <b>flow control</b>, <b>connection establishment</b>, and <b>error recovery</b>. Encryption of data is a Presentation/Application layer function.`
  },
  {
    id: 10038, displayId: "Q38", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `A network administrator is troubleshooting connectivity issues on a server. Using a tester, the administrator notices that the signals generated by the server NIC are distorted and not usable. In which layer of the OSI model is the error categorized?`,
    options: [
      { key: "a", text: "presentation layer" },
      { key: "b", text: "network layer" },
      { key: "c", text: "physical layer" },
      { key: "d", text: "data link layer" }
    ],
    answer: "c",
    solution: `Distorted electrical/optical signals are a <b>Physical Layer</b> issue.`
  },
  {
    id: 10039, displayId: "Q39", subject: "Computer Networks", topic: "ISO-OSI & TCP/IP Protocol Stacks", type: "MCQ", marks: 1,
    question: `Which layer is responsible for negotiating data transfer syntax?`,
    options: [
      { key: "a", text: "Network" },
      { key: "b", text: "Session" },
      { key: "c", text: "Application" },
      { key: "d", text: "Presentation" }
    ],
    answer: "d",
    solution: `The <b>Presentation Layer</b> negotiates and translates the transfer syntax between communicating systems.`
  }
];
