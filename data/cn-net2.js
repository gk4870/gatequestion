window.CN_NET2 = [
  {
    id: 10451, displayId: "Q51", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Consider the following IP addresses:<br>1. 128.56.24.0/24<br>2. 128.56.25.0/24<br>3. 128.56.26.0/24<br>4. 128.56.27.0/24<br>The CIDR aggregation on the above IP Addresses is:`,
    options: [
      { key: "a", text: "128.56.24.0/21" },
      { key: "b", text: "128.56.24.0/22" },
      { key: "c", text: "128.56.24.0/23" },
      { key: "d", text: "Not possible to perform aggregation" }
    ],
    answer: "b",
    solution: `In binary, 24..27 are <code>00011000</code> to <code>00011011</code>. They share the first 6 bits of the 3rd octet, so $16 + 6 = 22$: <b>128.56.24.0/22</b>.`
  },
  {
    id: 10452, displayId: "Q52", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Consider the following IP addresses:<br>1. 200.96.86.0/24<br>2. 200.96.87.0/24<br>3. 200.96.88.0/24<br>4. 200.96.89.0/24<br>The CIDR aggregation on the above IP Addresses is:`,
    options: [
      { key: "a", text: "128.56.86.0/21" },
      { key: "b", text: "128.56.86.0/22" },
      { key: "c", text: "128.56.86.0/23" },
      { key: "d", text: "Not possible to perform aggregation" }
    ],
    answer: "d",
    solution: `86 is not a multiple of 4 (86 = <code>01010110</code>, 88 = <code>01011000</code>), so these four contiguous <code>/24</code> blocks cannot be aggregated into a single <code>/22</code> supernet.`
  },
  {
    id: 10453, displayId: "Q53", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `An IP packet has arrived with the first few hexadecimal digits as shown below:<br><code>45000054 00030000 20065850 7C4E0302 B40E0F02 40E0F020</code><br>How many hops can this packet travel before being dropped? ________`,
    answer: "32",
    solution: `The TTL field is the 9th byte (first byte of the 3rd 32-bit word): <code>0x20</code> $= 2 \\times 16 = 32$ hops.`
  },
  {
    id: 10454, displayId: "Q54", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `An IP datagram has arrived with the following information in the header (in hexadecimal):<br><code>45000054 00030000 20060000 7C4E0302 B40E0F02 40E0F020</code><br>What is the identification number of the packet? ________`,
    answer: "3",
    solution: `The Identification field is bytes 4–5: <code>0x0003</code> $= 3$.`
  },
  {
    id: 10455, displayId: "Q55", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `An IP datagram has arrived with the following information in the header (in hexadecimal):<br><code>4A000428 00030000 20060000 7C4E0302 B40E0F02 40E0F020</code><br>How many bytes of data is the IP datagram carrying? ________`,
    answer: "1024",
    solution: `HLEN = <code>0xA</code> = 10 $\\Rightarrow$ header length $= 10 \\times 4 = 40$ bytes. Total length = <code>0x0428</code> $= 1064$ bytes. Data $= 1064 - 40 = 1024$ bytes.`
  },
  {
    id: 10456, displayId: "Q56", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `In an IP packet, the value of HLEN is 1000 in binary. How many bytes of options are being carried by this packet? ________`,
    answer: "12",
    solution: `HLEN = $(1000)_2 = 8 \\Rightarrow$ header length $= 8 \\times 4 = 32$ bytes. Options $= 32 - 20 = 12$ bytes.`
  },
  {
    id: 10457, displayId: "Q57", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Consider an IP packet with the first eight bits as 01001000. How many bytes of options are there in the packet?`,
    options: [
      { key: "a", text: "32 byte" },
      { key: "b", text: "0 byte" },
      { key: "c", text: "12 byte" },
      { key: "d", text: "24 byte" }
    ],
    answer: "c",
    solution: `Version = <code>0100</code> (4), HLEN = <code>1000</code> (8). Header $= 8 \\times 4 = 32$ bytes; options $= 32 - 20 = 12$ bytes.`
  },
  {
    id: 10458, displayId: "Q58", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Consider an IP packet with the value of HLEN is 5, and the value of the total length field is 1000. How many bytes of data the packet is carrying?`,
    options: [
      { key: "a", text: "980 bytes" },
      { key: "b", text: "995 bytes" },
      { key: "c", text: "1000 bytes" },
      { key: "d", text: "910 bytes" }
    ],
    answer: "a",
    solution: `Header $= 5 \\times 4 = 20$ bytes. Data $= 1000 - 20 = 980$ bytes.`
  },
  {
    id: 10459, displayId: "Q59", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `Consider an IP packet with the HLEN value as 5, the fragment offset field as 150, and the total length field as 2000. What is the offset of first and last byte of this datagram in the original datagram?`,
    options: [
      { key: "a", text: "0 and 1979" },
      { key: "b", text: "1200 and 3180" },
      { key: "c", text: "0 and 1980" },
      { key: "d", text: "1200 and 3179" }
    ],
    answer: "d",
    solution: `First byte $= 150 \\times 8 = 1200$. Data length $= 2000 - 20 = 1980$ bytes. Last byte $= 1200 + 1980 - 1 = 3179$.`
  },
  {
    id: 10460, displayId: "Q60", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `<b>Data for Q60–Q62:</b> Consider the following IPv4 header, shown in hex below, received for an IP packet at its destination:<br><code>4500 003c 1c46 4000 4017 c311 aca8 0101 aca8 0102</code><br><br>What is total length of IP payload? ________`,
    answer: "40",
    solution: `HLEN = 5 (20 bytes header). Total length = <code>0x003c</code> $= 60$ bytes. Payload $= 60 - 20 = 40$ bytes.`
  },
  {
    id: 10461, displayId: "Q61", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `Using the IPv4 header from Q60, what is actual fragment offset of this packet? ________`,
    answer: "0",
    solution: `Flags + Fragment Offset = <code>0x4000</code> (DF=1, MF=0, Offset=0). Actual offset $= 0 \\times 8 = 0$.`
  },
  {
    id: 10462, displayId: "Q62", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `Using the IPv4 header from Q60, what is the value of TTL? ________`,
    answer: "64",
    solution: `TTL is the 9th byte: <code>0x40</code> $= 64$.`
  },
  {
    id: 10463, displayId: "Q63", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `<b>Data for Q63–Q65:</b> An IP packet has arrived with the first few hexadecimal digits as shown below:<br><code>45000028000100000102...</code><br><br>What is the value of HLEN? ________`,
    answer: "5",
    solution: `The second hex digit is <code>5</code>, so HLEN $= 5$ (20-byte header).`
  },
  {
    id: 10464, displayId: "Q64", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `Using the IP packet header from Q63, what is the value of Total length? ________`,
    answer: "40",
    solution: `Bytes 2–3 are <code>0x0028</code> $= 2 \\times 16 + 8 = 40$ bytes.`
  },
  {
    id: 10465, displayId: "Q65", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `Using the IP packet header from Q63, how many hops can this packet travel before being dropped? ________`,
    answer: "1",
    solution: `The TTL field (9th byte) is <code>0x01</code> $= 1$ hop.`
  },
  {
    id: 10466, displayId: "Q66", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `An IP packet has arrived in which the fragment offset value is 100, the value of HLEN is 5 and the value of total length field is 200. What is the number of last byte in packet?`,
    options: [
      { key: "a", text: "194" },
      { key: "b", text: "394" },
      { key: "c", text: "979" },
      { key: "d", text: "1179" }
    ],
    answer: "c",
    solution: `First byte $= 100 \\times 8 = 800$. Data $= 200 - 20 = 180$ bytes. Last byte $= 800 + 180 - 1 = 979$.`
  },
  {
    id: 10467, displayId: "Q67", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `An IP datagram carrying 10000 bytes of data must be sent over a link (i.e. network) that has an MTU of 1500 bytes. Assume the datagram has no Options, and the Identification number is 218. How many fragments will be generated? ________`,
    answer: "7",
    solution: `Max payload per fragment $= 1500 - 20 = 1480$ bytes (divisible by 8). Fragments $= \\lceil 10000 / 1480 \\rceil = 7$.`
  },
  {
    id: 10468, displayId: "Q68", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `For the same IP datagram in Q67 (10000 bytes data, MTU 1500, no Options, ID = 218), what are the values (in decimal numbers) of the following fields for the third fragment: Total Length, D-bit, M-bit, and Fragmentation Offset?`,
    options: [
      { key: "a", text: "Total Length = 1500, D-bit = 0, M-bit = 1, Fragmentation Offset = 370" },
      { key: "b", text: "Total Length = 1480, D-bit = 0, M-bit = 1, Fragmentation Offset = 555" },
      { key: "c", text: "Total Length = 1500, D-bit = 1, M-bit = 0, Fragmentation Offset = 370" },
      { key: "d", text: "Total Length = 1480, D-bit = 1, M-bit = 0, Fragmentation Offset = 555" }
    ],
    answer: "a",
    solution: `3rd fragment: Total Length $= 1500$ (1480 data + 20 header), D-bit $= 0$ (fragmentable), M-bit $= 1$ (more fragments follow), Offset $= (2 \\times 1480) / 8 = 370$.`
  },
  {
    id: 10469, displayId: "Q69", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `[MSQ] An IPv4 datagram is fragmented into three smaller datagrams. Which of the following is/are true?`,
    options: [
      { key: "a", text: "The do not fragment bit is set to 1 for all three datagrams." },
      { key: "b", text: "The more fragment bit is set to 0 for all three datagrams." },
      { key: "c", text: "The identification field is the same for all three datagrams." },
      { key: "d", text: "The offset field is the same for all three datagrams." }
    ],
    answer: ["c"],
    solution: `All fragments of the same original datagram share the same <b>Identification</b> field (<b>c</b>). DF is 0, MF is 1 for the first two and 0 for the last, and offsets differ.`
  },
  {
    id: 10470, displayId: "Q70", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 2,
    question: `Consider the following IPv4 packet fields:<br>1. IP Source address &nbsp;&nbsp; 2. IP Destination address<br>3. TTL &nbsp;&nbsp; 4. Identification Field<br>5. Fragment Offset &nbsp;&nbsp; 6. IHL<br>7. Total Length &nbsp;&nbsp; 8. Checksum<br>9. Flags<br>Which of the above fields are updated during normal IP packet forwarding by a router?`,
    options: [
      { key: "a", text: "3, 5, 6, 7, 8 and 9" },
      { key: "b", text: "2, 3, 4, 5, 8 and 9" },
      { key: "c", text: "2, 3, 5, 6, 7, 8 and 9" },
      { key: "d", text: "3, 5, 7, 8 and 9" }
    ],
    answer: ["c", "d"],
    solution: `Printed answer key gives <b>c, d</b>. <i>Note:</i> During normal forwarding without fragmentation, only TTL (3) and Header Checksum (8) change; if fragmentation occurs, Total Length (7), Flags (9), and Fragment Offset (5) also change (making <b>d</b> the intended answer when fragmentation is considered).`
  },
  {
    id: 10471, displayId: "Q71", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `What is the maximum number of IP addresses recorded in an IP packet, if the value of the length field in the record route option of that packet is 27? ________`,
    answer: "8",
    solution: `Printed answer key gives <b>8</b>. <i>Note:</i> Standard IPv4 Record Route option has a 3-byte header (code, length, pointer), leaving $(27 - 3) / 4 = 6$ IPv4 addresses.`
  },
  {
    id: 10472, displayId: "Q72", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `[MSQ] A source IP host sends an IP datagram across an internet to a destination IP host. Router X in the internet has received that IP datagram. Consider the IP datagram sent by router X, which statement is/are true?`,
    options: [
      { key: "a", text: "The destination address in the IP header is the IP address of the next router in the path." },
      { key: "b", text: "The destination address in the IP header is the MAC address of the next router in the path." },
      { key: "c", text: "The source address in the IP header is the IP address of router X." },
      { key: "d", text: "The source address in the IP header is the IP address of the source host." }
    ],
    answer: ["d"],
    solution: `Without NAT, routers do not modify the source or destination IP addresses. So the source IP remains the <b>source host's IP address</b> (<b>d</b>).`
  },
  {
    id: 10473, displayId: "Q73", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `IPv4 Fragmentation and Re-assembly can best be described as:`,
    options: [
      { key: "a", text: "Fragment at the source host only; re-assemble at the destination host." },
      { key: "b", text: "Fragment at the source host and routers only; re-assemble at the destination host." },
      { key: "c", text: "Fragment at the source host and routers only; re-assemble at the routers and destination host." },
      { key: "d", text: "Fragment at the source host only; re-assemble at the routers and destination host." }
    ],
    answer: "b",
    solution: `In IPv4, fragmentation may occur at the source host or intermediate routers, and reassembly is performed <b>only at the final destination host</b>.`
  },
  {
    id: 10474, displayId: "Q74", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following is/are true?`,
    options: [
      { key: "a", text: "An IP packet carries information in the IP header to indicate the next higher protocol." },
      { key: "b", text: "A TCP packet carries information in the TCP header to indicate the next lower protocol." },
      { key: "c", text: "Every IP packet must carry a TCP packet within it." },
      { key: "d", text: "Every TCP packet must carry an IP packet within it." }
    ],
    answer: ["a"],
    solution: `The IPv4 header includes a <code>Protocol</code> field (e.g., 6 for TCP, 17 for UDP, 1 for ICMP) identifying the next higher-layer protocol (<b>a</b>).`
  },
  {
    id: 10475, displayId: "Q75", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `The fragment offset in an IP fragment-packet has a value of 100, it means that:`,
    options: [
      { key: "a", text: "The packet is 100 bytes in size" },
      { key: "b", text: "The 1st byte in the payload of this packet is byte 400 in the original IP packet" },
      { key: "c", text: "The 1st byte in the payload of this packet is byte 800 in the original IP packet" },
      { key: "d", text: "None of the above" }
    ],
    answer: "c",
    solution: `Fragment offset is measured in units of 8 bytes: $100 \\times 8 = 800$.`
  },
  {
    id: 10476, displayId: "Q76", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `An Internet access link has a transmission rate of 12 Mbps. Frames carrying a message are 1200 bytes long including 100 bytes of link layer protocol headers. What is the effective data rate for message data?`,
    options: [
      { key: "a", text: "11.1 Mbps" },
      { key: "b", text: "12 Mbps" },
      { key: "c", text: "1 Mbps" },
      { key: "d", text: "11 Mbps" }
    ],
    answer: "d",
    solution: `Effective rate $= 12 \\times \\frac{1200 - 100}{1200} = 11\\text{ Mbps}$.`
  },
  {
    id: 10477, displayId: "Q77", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 2,
    question: `A host has to transmit a 3000 byte datagram onto a link with an MTU of 500 bytes. (MTU is the maximum size of an IP packet (IP header + data) passed from the network to data-link layer.) Assuming an IP header of 20 bytes, how many total bytes of overhead does IP add to this transmission?`,
    options: [
      { key: "a", text: "20" },
      { key: "b", text: "120" },
      { key: "c", text: "140" },
      { key: "d", text: "160" }
    ],
    answer: "c",
    solution: `Max payload per fragment $= 500 - 20 = 480$ bytes. Number of fragments $= \\lceil 3000 / 480 \\rceil = 7$. Total IP header overhead $= 7 \\times 20 = 140$ bytes.`
  },
  {
    id: 10478, displayId: "Q78", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Which of the following is true?`,
    options: [
      { key: "a", text: "An IP packet carries information in the IP header to indicate the next higher protocol." },
      { key: "b", text: "A TCP packet carries information in the TCP header to indicate the next lower protocol." },
      { key: "c", text: "Every IP packet must carry a TCP packet within it." },
      { key: "d", text: "Every TCP packet must carry an IP packet within it." }
    ],
    answer: "a",
    solution: `The IP header's <code>Protocol</code> field identifies the upper-layer protocol encapsulated inside the IP payload (<b>a</b>).`
  },
  {
    id: 10479, displayId: "Q79", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `The address resolution protocol (ARP) is used for:`,
    options: [
      { key: "a", text: "Finding the IP address from the DNS" },
      { key: "b", text: "Finding the IP address of the default gateway" },
      { key: "c", text: "Finding the IP address that corresponds to a MAC address" },
      { key: "d", text: "Finding the MAC address that corresponds to an IP address" }
    ],
    answer: "d",
    solution: `ARP resolves a known IPv4 address to its corresponding link-layer (MAC) address on the local network.`
  },
  {
    id: 10480, displayId: "Q80", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Which destination address is used in an ARP request frame?`,
    options: [
      { key: "a", text: "255.255.255.255" },
      { key: "b", text: "FFFF.FFFF.FFFF" },
      { key: "c", text: "AAAA.AAAA.AAAA" },
      { key: "d", text: "the physical address of the destination host" }
    ],
    answer: "b",
    solution: `An ARP request is broadcast at Layer 2 using destination MAC address <code>FF:FF:FF:FF:FF:FF</code> (<code>FFFF.FFFF.FFFF</code>).`
  },
  {
    id: 10481, displayId: "Q81", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `Assume that source S and destination D are connected through three intermediate routers:<br><code>S — R1 — R2 — R3 — D</code><br>How many times is the address resolution protocol (ARP) invoked to find a MAC address? ________`,
    answer: "4",
    solution: `There are 4 links (S–R1, R1–R2, R2–R3, R3–D). Assuming empty ARP caches, ARP is invoked once per hop = <b>4</b> times.`
  },
  {
    id: 10482, displayId: "Q82", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `A host is trying to send a packet to a device on a remote LAN segment, but there are currently no mappings in its ARP cache. How will the device obtain a destination MAC address?`,
    options: [
      { key: "a", text: "It will send an ARP request for the MAC address of the destination device." },
      { key: "b", text: "It will send an ARP request for the MAC address of the default gateway" },
      { key: "c", text: "It will send the frame and use its own MAC address as the destination" },
      { key: "d", text: "It will send a request to the DNS server for the destination MAC address" }
    ],
    answer: "a",
    solution: `Printed answer key gives <b>a</b>. <i>Note:</i> In standard networking, for a remote LAN destination a host ARPs for the MAC address of its <b>default gateway</b> (<b>b</b>).`
  },
  {
    id: 10483, displayId: "Q83", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 2,
    question: `[MSQ] Which of the following statements about ARP protocol is/are true?<br>1. If a host is ready to send a packet to a local destination device and it has the IP address but not the MAC address of the destination, it generates an ARP broadcast.<br>2. An ARP request is sent to all devices on the Ethernet LAN and contains the IP address of the destination host and its multicast MAC address.<br>3. When a host is encapsulating a packet into a frame, it refers to the MAC address table to determine the mapping of IP addresses to MAC addresses.<br>4. If no device responds to the ARP request, then the originating node will broadcast the data packet to all devices on the network segment.<br>5. If a device receiving an ARP request has the destination IPv4 address, it responds with an ARP reply.`,
    options: [
      { key: "a", text: "Statement 1" },
      { key: "b", text: "Statement 2" },
      { key: "c", text: "Statement 3" },
      { key: "d", text: "Statement 4" },
      { key: "e", text: "Statement 5" }
    ],
    answer: ["a", "e"],
    solution: `Statements <b>1 and 5</b> are true (key: <code>1.5</code>). ARP requests use a broadcast MAC (not multicast), hosts use the ARP cache (not a switch MAC table), and failed ARP drops the packet.`
  },
  {
    id: 10484, displayId: "Q84", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `<b>Data for Q84–Q87:</b> An enterprise has a private network with 16,000 addresses. The enterprise’s ISP assigns it public network <code>9.0.0.0/x</code>.<br><br>Determine the smallest appropriate value of x, assuming no PAT. ________`,
    answer: "8",
    solution: `Printed answer key gives <b>8</b> (Class A prefix <code>/8</code> for <code>9.0.0.0</code>, the smallest prefix length allowed for this public block).`
  },
  {
    id: 10485, displayId: "Q85", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `For the enterprise in Q84 (16,000 addresses, public network <code>9.0.0.0/x</code>), determine the largest appropriate value of x. ________`,
    answer: "18",
    solution: `To accommodate 16,000 addresses without PAT, need $2^{32-x} \\ge 16000 \\Rightarrow 32 - x \\ge 14 \\Rightarrow x \\le 18$. Largest value is <b>18</b> ($2^{14} = 16384$).`
  },
  {
    id: 10486, displayId: "Q86", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `For the enterprise in Q84 (16,000 addresses), suppose that static NAT is used. Calculate the saving in (public) address space. ________`,
    answer: "0",
    solution: `Static NAT maps each private IP 1-to-1 to a public IP, so it requires all 16,000 public addresses: saving $= 16000 - 16000 = 0$.`
  },
  {
    id: 10487, displayId: "Q87", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 1,
    question: `For the enterprise in Q84 (16,000 addresses), suppose that dynamic NAT is used, with a pool of 1,000 public addresses. Calculate the saving in (public) address space. ________`,
    answer: "15000",
    solution: `Saving $= 16000 - 1000 = 15000$ public addresses.`
  },
  {
    id: 10488, displayId: "Q88", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Host A and B are behind different NATs. A's IP address is <code>192.168.1.11</code>, and B's IP is <code>10.1.1.12</code>. If A sends a packet to <code>10.1.1.12</code>, will B get the packet?`,
    options: [
      { key: "a", text: "Yes, router will forward the packet to B." },
      { key: "b", text: "No, because Host A has a private IP address." },
      { key: "c", text: "No, because they are in different private networks, and packet must have a public IP address to be forwarded on Internet." },
      { key: "d", text: "No, because they are in different public networks, and packet must have a private IP address to be forwarded on Internet." }
    ],
    answer: "c",
    solution: `Private IP addresses are not routable over the public Internet; a packet requires a valid public destination IP address to be forwarded across the Internet.`
  },
  {
    id: 10489, displayId: "Q89", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Network Address Translation (NAT) requires that all the machines in the internal network:`,
    options: [
      { key: "a", text: "Have private addresses that are not valid on the wide-area Internet." },
      { key: "b", text: "Share the same IP address." },
      { key: "c", text: "Contact a DHCP server to get an on-demand address assignment." },
      { key: "d", text: "Contact a NAT server to get an address assignment." }
    ],
    answer: "a",
    solution: `Internal hosts behind NAT use private (non-routable) IP addresses, which the NAT router translates to/from public IP(s) on the Internet side.`
  },
  {
    id: 10490, displayId: "Q90", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `<b>Data for Q90–Q91:</b> Consider a NAT router with WAN interface <code>200.5.4.3</code> and LAN interface <code>192.168.1.1</code>. Host 1 is <code>192.168.1.10</code> and Host 2 is <code>192.168.1.20</code>. The router starts assigning NAT table ports at <code>6000</code> and increments by 1 for each new entry.<br><br>Starting at an empty table, what would the NAT table look like if Host 1 sent a message using source port 3567 to 145.23.12.11 on port 80?`,
    options: [
      { key: "a", text: "WAN Side: 200.5.4.3:6000 | LAN Side: 192.168.1.10:3567" },
      { key: "b", text: "WAN Side: 200.5.4.3:3567 | LAN Side: 192.168.1.10:3567" },
      { key: "c", text: "WAN Side: 145.23.12.11:80 | LAN Side: 192.168.1.10:3567" },
      { key: "d", text: "WAN Side: 192.168.1.1:6000 | LAN Side: 192.168.1.10:3567" }
    ],
    answer: "a",
    solution: `The NAT router maps the LAN socket <code>192.168.1.10:3567</code> to its WAN IP with the first allocated port <code>200.5.4.3:6000</code>.`
  },
  {
    id: 10491, displayId: "Q91", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `After the update in Q90, what row will be inserted into the NAT table if Host 2 sends a message using source port 5000 to 49.2.1.3 on port 1433?`,
    options: [
      { key: "a", text: "WAN Side: 192.168.1.20:5000 | LAN Side: 200.5.4.3:6000" },
      { key: "b", text: "WAN Side: 200.5.4.3:6000 | LAN Side: 192.168.1.20:5000" },
      { key: "c", text: "WAN Side: 200.5.4.3:6001 | LAN Side: 192.168.1.20:5000" },
      { key: "d", text: "WAN Side: 49.2.1.3:1433 | LAN Side: 192.168.1.20:5000" }
    ],
    answer: "c",
    solution: `The next allocated port is <code>6001</code>, mapping WAN <code>200.5.4.3:6001</code> to LAN <code>192.168.1.20:5000</code>.`
  },
  {
    id: 10492, displayId: "Q92", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following is/are the purpose of ICMP messages?`,
    options: [
      { key: "a", text: "to inform routers about network topology changes" },
      { key: "b", text: "to ensure the delivery of an IP packet" },
      { key: "c", text: "to monitor the process of a domain name to IP address resolution" },
      { key: "d", text: "to provide feedback of IP packet transmissions" }
    ],
    answer: ["d"],
    solution: `ICMP provides error reporting and diagnostic feedback about IP packet transmissions (<b>d</b>). It does not guarantee delivery or handle routing/DNS.`
  },
  {
    id: 10493, displayId: "Q93", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `ICMP is a _________ layer protocol.`,
    options: [
      { key: "a", text: "data link" },
      { key: "b", text: "transport" },
      { key: "c", text: "network" },
      { key: "d", text: "Application" }
    ],
    answer: "c",
    solution: `ICMP is a <b>Network layer</b> helper protocol (carried directly inside IP datagrams).`
  },
  {
    id: 10494, displayId: "Q94", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `An ICMP message has _____ header and a variable-size data section.`,
    options: [
      { key: "a", text: "a 16-byte" },
      { key: "b", text: "a 32-byte" },
      { key: "c", text: "an 8-byte" },
      { key: "d", text: "a 64-byte" }
    ],
    answer: "c",
    solution: `Every ICMP message has an <b>8-byte</b> header (Type, Code, Checksum, and 4-byte message-specific field) followed by a variable-size data section.`
  },
  {
    id: 10495, displayId: "Q95", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which statement is/are true regarding ICMP packets?`,
    options: [
      { key: "a", text: "ICMP guarantees datagram delivery." },
      { key: "b", text: "ICMP can provide hosts with information about network problems." },
      { key: "c", text: "ICMP is encapsulated within IP datagrams." },
      { key: "d", text: "ICMP is encapsulated within UDP datagrams." }
    ],
    answer: ["b", "c"],
    solution: `ICMP reports network problems to hosts and is encapsulated directly inside IP datagrams (Protocol = 1). Thus <b>b and c</b>.`
  },
  {
    id: 10496, displayId: "Q96", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `Which device sends ICMP redirect messages?`,
    options: [
      { key: "a", text: "Source host." },
      { key: "b", text: "Default Gateway Router." },
      { key: "c", text: "Next hop router according to shortest path." },
      { key: "d", text: "Destination host" }
    ],
    answer: "b",
    solution: `When a host sends a packet to its <b>default gateway router</b> and a better next-hop router exists on the same LAN, the default gateway sends an ICMP Redirect.`
  },
  {
    id: 10497, displayId: "Q97", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following statements is/are true regarding ICMP messages?`,
    options: [
      { key: "a", text: "If a router receives a datagram and transmits it on the same LAN segment, it sends an ICMP redirect to the source host." },
      { key: "b", text: "ICMP messages can be used for dynamic routing." },
      { key: "c", text: "On a Linux host, the ping command to a given host sends out ICMP Echo request messages." },
      { key: "d", text: "Like RIP message, ICMP messages are also encapsulated as UDP datagram." }
    ],
    answer: ["a", "c"],
    solution: `Both <b>a</b> (ICMP Redirect when forwarding back onto the same LAN) and <b>c</b> (<code>ping</code> sends ICMP Echo Request) are true.`
  },
  {
    id: 10498, displayId: "Q98", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `ICMP destination unreachable messages are:`,
    options: [
      { key: "a", text: "Used to indicate the receiver is congested." },
      { key: "b", text: "Sent by routers, but never hosts." },
      { key: "c", text: "Sent by routers or hosts depending on the event that occurred." },
      { key: "d", text: "Non-existent. There is no such thing." }
    ],
    answer: "c",
    solution: `Routers send Destination Unreachable for network/host unreachable; hosts send it for protocol/port unreachable. Thus <b>c</b>.`
  },
  {
    id: 10499, displayId: "Q99", subject: "Computer Networks", topic: "Network Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following statements is/are true about ICMP messages?`,
    options: [
      { key: "a", text: "ICMP messages can record time, including the original time, packet receiving time, and packet sending time." },
      { key: "b", text: "ICMP messages are encapsulated in IP packets but not at the transport layer." },
      { key: "c", text: "ICMP messages include error messages, control messages, request/response messages, and update messages." },
      { key: "d", text: "ICMP does not support redirection" }
    ],
    answer: ["a", "b", "c"],
    solution: `ICMP supports Timestamp Request/Reply (a), is encapsulated directly in IP (b), and covers error/control/query messages (c). Redirection is supported, so d is false.`
  },
  {
    id: 10500, displayId: "Q100", subject: "Computer Networks", topic: "Network Layer", type: "NAT", marks: 2,
    question: `A host receives back an ICMP Timestamp Reply message with values (in decimal):<br>&bull; Originating Timestamp = 29,542,000<br>&bull; Received Timestamp = 29,550,000<br>&bull; Transmitted Timestamp = 29,542,040<br>The Timestamp Reply message is received by the host at a time which it records as 29,550,085. Let $x$ be the value of roundtrip time, then the value of $x$ is ________`,
    answer: "16045",
    solution: `$\\text{RTT} = (T_{\\text{return}} - T_{\\text{orig}}) - (T_{\\text{tx}} - T_{\\text{rx}}) = (29550085 - 29542000) - (29542040 - 29550000) = 8085 - (-7960) = 16045$.`
  },
  {
    id: 10501, displayId: "Q101", subject: "Computer Networks", topic: "Network Layer", type: "MCQ", marks: 1,
    question: `The Internet Control Message Protocol (ICMP) is likely to be used to:`,
    options: [
      { key: "a", text: "Get a unique IP address." },
      { key: "b", text: "Choose one of several available routes." },
      { key: "c", text: "Report that the time-to-live expired of an IP packet." },
      { key: "d", text: "Define a route for an IP datagram" }
    ],
    answer: "c",
    solution: `When a router decrements TTL to 0, it drops the packet and sends an <b>ICMP Time Exceeded</b> message back to the sender (<b>c</b>).`
  }
];
