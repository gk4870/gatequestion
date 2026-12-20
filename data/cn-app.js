window.CN_APP = [
  {
    id: 10701, displayId: "Q1", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which one of the following is not correct?`,
    options: [
      { key: "a", text: "Application layer protocols are used by both source and destination devices during a communication session" },
      { key: "b", text: "Application layer protocols implemented on the source and destination host must match" },
      { key: "c", text: "Both (a) and (b)" },
      { key: "d", text: "None of the mentioned" }
    ],
    answer: "c",
    solution: `Printed answer key gives <b>c</b>. <i>Note:</i> In standard networking, both (a) and (b) are actually true statements, so strictly (d) "None of the mentioned" would be the answer.`
  },
  {
    id: 10702, displayId: "Q2", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `When displaying a web page, the application layer uses the:`,
    options: [
      { key: "a", text: "HTTP protocol" },
      { key: "b", text: "FTP protocol" },
      { key: "c", text: "SMTP protocol" },
      { key: "d", text: "none of the mentioned" }
    ],
    answer: "a",
    solution: `Web pages are retrieved and displayed using <b>HTTP</b> (Hypertext Transfer Protocol).`
  },
  {
    id: 10703, displayId: "Q3", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which one of the following is/are not true?`,
    options: [
      { key: "a", text: "multiple hostnames may correspond to a single IP address" },
      { key: "b", text: "a single hostname may correspond to many IP addresses" },
      { key: "c", text: "a single hostname must correspond to a single IP address" },
      { key: "d", text: "none of the mentioned" }
    ],
    answer: ["c"],
    solution: `DNS allows both virtual hosting (many hostnames → 1 IP) and load balancing (1 hostname → many IPs). Thus <b>c</b> is NOT true.`
  },
  {
    id: 10704, displayId: "Q4", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Multiple objects can be sent over a TCP connection between client and server in:`,
    options: [
      { key: "a", text: "Persistent HTTP" },
      { key: "b", text: "Non persistent HTTP" },
      { key: "c", text: "Both (a) and (b)" },
      { key: "d", text: "None of the mentioned" }
    ],
    answer: "a",
    solution: `<b>Persistent HTTP</b> (HTTP/1.1 default) keeps the TCP connection open to transfer multiple objects.`
  },
  {
    id: 10705, displayId: "Q5", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `In HTTP pipelining:`,
    options: [
      { key: "a", text: "multiple HTTP requests are sent on a single TCP connection without waiting for the corresponding responses" },
      { key: "b", text: "multiple HTTP requests cannot be sent on a single TCP connection" },
      { key: "c", text: "multiple HTTP requests are sent in a queue on a single TCP connection" },
      { key: "d", text: "none of the mentioned" }
    ],
    answer: "a",
    solution: `HTTP pipelining allows back-to-back requests on a single persistent TCP connection without waiting for prior responses.`
  },
  {
    id: 10706, displayId: "Q6", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `HTTP is referred to as a stateless protocol because _____________.`,
    options: [
      { key: "a", text: "Clients do not maintain historic information about transactions with servers" },
      { key: "b", text: "Servers and clients do not maintain open connections" },
      { key: "c", text: "Server maintains no information about past client requests" },
      { key: "d", text: "All of the above responses are correct" }
    ],
    answer: "d",
    solution: `Printed answer key gives <b>d (All of the above)</b>. <i>Note:</i> Strictly, HTTP is stateless primarily because the server retains no information about past client requests (<b>c</b>).`
  },
  {
    id: 10707, displayId: "Q7", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following statements regarding HTTP protocol is FALSE?`,
    options: [
      { key: "a", text: "HTTP sends its control information in-band." },
      { key: "b", text: "More than one HTTP connection may be used to download a web page and web objects referenced by the web page." },
      { key: "c", text: "HTTP/1.1 maintains persistent connections by default while HTTP/1.0 does not." },
      { key: "d", text: "HTTP/1.1 maintains user states while HTTP/1.0 is a stateless protocol." }
    ],
    answer: "d",
    solution: `Both HTTP/1.0 and HTTP/1.1 are stateless protocols; HTTP/1.1 does not maintain user state by itself (cookies are used on top).`
  },
  {
    id: 10708, displayId: "Q8", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 2,
    question: `[MSQ] Consider the following statements about HTTP:<br>1. A user requests a Web page that contains some text and three images. For this page, the client will send one request message and receive four response messages.<br>2. Two distinct Web pages (for example, www.gateatzeal.com/research.html and www.gateatzeal.com/students.html) can be sent over the same persistent connection.<br>3. With non-persistent connections between browser and origin server, it is possible for a single TCP segment to carry two distinct HTTP request messages.<br>4. HTTP response messages never have an empty message body.<br>Which of the above statements is/are true?`,
    options: [
      { key: "a", text: "Statement 1" },
      { key: "b", text: "Statement 2" },
      { key: "c", text: "Statement 3" },
      { key: "d", text: "Statement 4" }
    ],
    answer: ["b"],
    solution: `Only statement <b>2</b> is true: distinct pages from the same host can share a persistent connection. (1 needs 4 requests; 3 needs separate TCP connections; 4 is false for responses like <code>304 Not Modified</code> or <code>HEAD</code>.)`
  },
  {
    id: 10709, displayId: "Q9", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `The “persistent connection” feature of HTTP:`,
    options: [
      { key: "a", text: "Allows multiple Web objects from the same Web server to be downloaded over the same TCP connection." },
      { key: "b", text: "Maintains TCP connection state records with all Web servers that you have visited since you initially launched your browser" },
      { key: "c", text: "Remembers the IP address of every Web server that you have visited since you initially launched your browser" },
      { key: "d", text: "All of the above" }
    ],
    answer: "a",
    solution: `Persistent connections reuse a single TCP connection to download multiple objects from the same server.`
  },
  {
    id: 10710, displayId: "Q10", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which application layer protocol uses message types such as GET, PUT and POST?`,
    options: [
      { key: "a", text: "DNS" },
      { key: "b", text: "SMTP" },
      { key: "c", text: "HTTP" },
      { key: "d", text: "POP3" }
    ],
    answer: "c",
    solution: `<b>HTTP</b> defines request methods including <code>GET</code>, <code>PUT</code>, <code>POST</code>, <code>DELETE</code>, and <code>HEAD</code>.`
  },
  {
    id: 10711, displayId: "Q11", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following application protocols does not always use TCP as transport layer protocol?`,
    options: [
      { key: "a", text: "SMTP" },
      { key: "b", text: "DNS" },
      { key: "c", text: "HTTP" },
      { key: "d", text: "FTP" }
    ],
    answer: "c",
    solution: `Printed answer key gives <b>c (HTTP)</b>. <i>Note:</i> In standard networking, <b>DNS</b> (<b>b</b>) primarily uses UDP (port 53) and falls back to TCP for zone transfers or large responses, whereas SMTP, HTTP/1.x–2, and FTP use TCP.`
  },
  {
    id: 10712, displayId: "Q12", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `What is the number of HTTP request messages generated by an HTTP client to a web server to download a page with three embedded images? ________`,
    answer: "4",
    solution: `1 request for the base HTML page + 3 requests for the embedded images $= 4$.`
  },
  {
    id: 10713, displayId: "Q13", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `If neither persistence nor pipelining is used, how many different TCP connections are required between a client and a server to download a web page containing three image objects? ________`,
    answer: "4",
    solution: `Non-persistent HTTP opens one TCP connection per object: $1 + 3 = 4$ connections.`
  },
  {
    id: 10714, displayId: "Q14", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `If persistence as well as pipelining is used by both the server and the client, how many different TCP connections are required between the client and the server to download a web page containing three image objects? ________`,
    answer: "1",
    solution: `With persistent HTTP, all objects are transferred over a single (<b>1</b>) TCP connection.`
  },
  {
    id: 10715, displayId: "Q15", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `Suppose a user wants to load a simple static HTML page into his/her browser. Also assume RTT is 5 seconds and the total needed time for the page to be transferred is 4 seconds. How much time (in sec) does it take from the initial request to the server until the user receives the file completely? ________`,
    answer: "14",
    solution: `1 RTT for TCP handshake + 1 RTT for HTTP request/response + transmission time $= 2(5) + 4 = 14\\text{ s}$.`
  },
  {
    id: 10716, displayId: "Q16", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `<b>Data for Q16–Q19:</b> Assume that you have a base HTML file with 30 embedded images; images and base file are small enough to fit in one TCP segment. Assume RTT dominates all other time. How many RTTs are required to retrieve base file and images under the following condition:<br><br>Non-persistent HTTP with no parallel TCP connections? ________`,
    answer: "62",
    solution: `Each object takes 2 RTTs (1 for TCP handshake + 1 for HTTP). Total $= 2 \\times (1 + 30) = 62\\text{ RTTs}$.`
  },
  {
    id: 10717, displayId: "Q17", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `Using the same setup as Q16 (base HTML + 30 images), how many RTTs for non-persistent HTTP with 10 parallel TCP connections? ________`,
    answer: "8",
    solution: `Base file: 2 RTTs. 30 images in batches of 10 = 3 batches $\\times 2 = 6$ RTTs. Total $= 2 + 6 = 8\\text{ RTTs}$.`
  },
  {
    id: 10718, displayId: "Q18", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `Using the same setup as Q16 (base HTML + 30 images), how many RTTs for persistent HTTP without pipelining? ________`,
    answer: "32",
    solution: `1 RTT (handshake) + 1 RTT (base HTML) + 30 RTTs (1 per image sequentially) $= 32\\text{ RTTs}$.`
  },
  {
    id: 10719, displayId: "Q19", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `Using the same setup as Q16 (base HTML + 30 images), how many RTTs for persistent HTTP with pipelining? ________`,
    answer: "3",
    solution: `1 RTT (handshake) + 1 RTT (base HTML) + 1 RTT (all 30 images pipelined) $= 3\\text{ RTTs}$.`
  },
  {
    id: 10720, displayId: "Q20", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `DNS is not used to:`,
    options: [
      { key: "a", text: "Define alias hostnames" },
      { key: "b", text: "Balance server loads" },
      { key: "c", text: "Indicate mail servers of domains" },
      { key: "d", text: "Associate given IP addresses with their users' names" }
    ],
    answer: "d",
    solution: `DNS handles hostnames/aliases (CNAME), load balancing (multiple A records), and mail servers (MX), not user names.`
  },
  {
    id: 10721, displayId: "Q21", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following best describes DNS (Domain Name System)?`,
    options: [
      { key: "a", text: "Maps a domain name to an IP address" },
      { key: "b", text: "Maps a network adapter's MAC address to an IP address" },
      { key: "c", text: "Translates a host's private IP address to a public IP address" },
      { key: "d", text: "Translates a host's IPv6 address to an IPv4 address" }
    ],
    answer: "a",
    solution: `DNS translates human-readable domain names into IP addresses.`
  },
  {
    id: 10722, displayId: "Q22", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `The __________ translates internet domain and host names to IP address.`,
    options: [
      { key: "a", text: "Domain name system" },
      { key: "b", text: "Routing information protocol" },
      { key: "c", text: "Network time protocol" },
      { key: "d", text: "Internet relay chat" }
    ],
    answer: "a",
    solution: `The <b>Domain Name System (DNS)</b> resolves domain names to IP addresses.`
  },
  {
    id: 10723, displayId: "Q23", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `What part of the URL, <code>http://www.cisco.com/index.html</code>, represents the top-level DNS domain?`,
    options: [
      { key: "a", text: ".com" },
      { key: "b", text: "www" },
      { key: "c", text: "http" },
      { key: "d", text: "index.html" }
    ],
    answer: "a",
    solution: `<code>.com</code> is the Top-Level Domain (TLD).`
  },
  {
    id: 10724, displayId: "Q24", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following tasks can be performed by a local DNS server?<br>1. Providing IP addresses to local hosts<br>2. Allowing data transfer between two network devices<br>3. Mapping name-to-IP addresses for internal hosts<br>4. Forwarding name resolution requests between servers`,
    options: [
      { key: "a", text: "1 and 2 only" },
      { key: "b", text: "2 and 3 only" },
      { key: "c", text: "3 and 4 only" },
      { key: "d", text: "1 and 3 only" }
    ],
    answer: ["c"],
    solution: `A local DNS server maps internal hostnames to IPs (3) and forwards unresolved queries to other DNS servers (4). <i>Note:</i> In the PDF, option (c) was misprinted as <code>(d) 3 and 4 only</code>, and the key lists <b>D</b>.`
  },
  {
    id: 10725, displayId: "Q25", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Given that the requested information is not available at local DNS server, a purely iterative DNS query from a requesting host would follow the path:`,
    options: [
      { key: "a", text: "Root server, Authoritative server, TLD server." },
      { key: "b", text: "Root server, TLD server, Authoritative server." },
      { key: "c", text: "Root server, Local server, TLD server, Local server, Authoritative server." },
      { key: "d", text: "Root server, Local server, Authoritative server, Local server, TLD server." }
    ],
    answer: "c",
    solution: `In iterative resolution, each server replies back to the Local DNS server with a referral, so the path alternates back through the Local server: <b>Root → Local → TLD → Local → Authoritative</b>.`
  },
  {
    id: 10726, displayId: "Q26", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Given that the requested information is not available at local DNS server, a purely recursive DNS query from a requesting host would follow the path:`,
    options: [
      { key: "a", text: "Root server, Authoritative server, TLD server." },
      { key: "b", text: "Root server, TLD server, Authoritative server." },
      { key: "c", text: "Root server, Local server, TLD server, Local server, Authoritative server." },
      { key: "d", text: "Root server, Local server, Authoritative server, Local server, TLD server." }
    ],
    answer: "b",
    solution: `In recursive resolution, each server forwards the query directly on behalf of the requester: <b>Root → TLD → Authoritative</b>.`
  },
  {
    id: 10727, displayId: "Q27", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Local DNS name servers:`,
    options: [
      { key: "a", text: "Cache resource records, but discard them after a period of time that is on the order of a few days" },
      { key: "b", text: "Cache resource records and never discard them" },
      { key: "c", text: "Obtain resource records from Web caches" },
      { key: "d", text: "Never cache resource records" }
    ],
    answer: "a",
    solution: `Local DNS servers cache resource records and expire them when their TTL elapses (typically hours to a couple of days).`
  },
  {
    id: 10728, displayId: "Q28", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Consider an HTTP client that wants to retrieve a WWW document at a given URL. The IP address of the HTTP server is initially unknown. The WWW object at the URL has one embedded GIF image that resides at the same server as the original object. What transport and application layer protocols besides HTTP are needed in this scenario?`,
    options: [
      { key: "a", text: "DNS for determining IP address of the server, TCP is used to carry the HTTP request and UDP is used to transport the DNS messages." },
      { key: "b", text: "DNS for determining IP address of the server, UDP is used to carry the HTTP request and UDP is used to transport the DNS messages." },
      { key: "c", text: "DNS for determining IP address of the server, UDP is used to carry the HTTP request and TCP is used to transport the DNS messages." },
      { key: "d", text: "None of the mentioned is correct" }
    ],
    answer: "a",
    solution: `DNS resolves the server hostname over <b>UDP</b>, and HTTP runs over <b>TCP</b>.`
  },
  {
    id: 10729, displayId: "Q29", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `DNS responses have a TTL field. Why is this necessary?`,
    options: [
      { key: "a", text: "The TTL field is decremented at each DNS server that the response passes through on its way to the client, and servers drop responses with a TTL of 0, so the TTL field prevents responses from looping indefinitely." },
      { key: "b", text: "The TTL field allows DNS servers to prevent cache poisoning." },
      { key: "c", text: "The TTL field is necessary for scalability: if DNS servers could never time out entries, over time they would accumulate infinite state." },
      { key: "d", text: "The TTL field causes DNS servers to delete entries after some time, so that if the host moves and the underlying address changes, the server will eventually get the correct address." }
    ],
    answer: "d",
    solution: `DNS TTL specifies how long a record may be cached before expiring so that stale IP mappings are eventually refreshed.`
  },
  {
    id: 10730, displayId: "Q30", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 1,
    question: `<b>Data for Q30–Q32:</b> One-way propagation delays between DNS entities are:<br>Requesting Host ↔ Local DNS: 10 ms; Local ↔ Root: 100 ms; Root ↔ TLD: 60 ms; Local ↔ TLD: 40 ms; TLD ↔ Authoritative: 40 ms; Local ↔ Authoritative: 20 ms; Authoritative ↔ Target Host: 10 ms.<br>Ignore transmission delays.<br><br>In case the DNS query is cached in the local DNS server, how long (in ms) does it take to receive the DNS reply? ________`,
    answer: "20",
    solution: `Round trip between Requesting Host and Local DNS $= 2 \\times 10 = 20\\text{ ms}$.`
  },
  {
    id: 10731, displayId: "Q31", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 2,
    question: `Using the same DNS topology as Q30, how long (in ms) does it take if the DNS query is iterative? ________`,
    answer: "340",
    solution: `Host↔Local ($20$) + Local↔Root ($200$) + Local↔TLD ($80$) + Local↔Authoritative ($40$) $= 340\\text{ ms}$.`
  },
  {
    id: 10732, displayId: "Q32", subject: "Computer Networks", topic: "Application Layer", type: "NAT", marks: 2,
    question: `Using the same DNS topology as Q30, how long (in ms) does it take if the DNS query is recursive? ________`,
    answer: "420",
    solution: `Host↔Local ($20$) + Local↔Root ($200$) + Root↔TLD ($120$) + TLD↔Authoritative ($80$) $= 420\\text{ ms}$.`
  },
  {
    id: 10733, displayId: "Q33", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which statement is/are true about FTP?`,
    options: [
      { key: "a", text: "The client can choose if FTP establishes one or two connections with the server." },
      { key: "b", text: "The client can download data from or upload data to the server" },
      { key: "c", text: "FTP is peer-to-peer application." },
      { key: "d", text: "FTP does not provide reliability during data transmission." }
    ],
    answer: ["b"],
    solution: `FTP is a client-server protocol over TCP (reliable) using two separate connections (control + data). Only <b>b</b> is true.`
  },
  {
    id: 10734, displayId: "Q34", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following statement(s) about DHCP is/are true?`,
    options: [
      { key: "a", text: "DHCP is a network layer protocol." },
      { key: "b", text: "DHCP is an application layer protocol." },
      { key: "c", text: "DHCP server always assigns each client a private IP address." },
      { key: "d", text: "DHCP server always assigns each client a public IP address" }
    ],
    answer: ["b"],
    solution: `DHCP is an <b>application layer</b> protocol (running over UDP ports 67/68).`
  },
  {
    id: 10735, displayId: "Q35", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] A host PC has just booted and is attempting to lease an address through DHCP. Which of the following messages will the server typically send to the client?`,
    options: [
      { key: "a", text: "DHCP REQUEST" },
      { key: "b", text: "DHCP OFFER" },
      { key: "c", text: "DHCP DISCOVER" },
      { key: "d", text: "DHCP ACK/NAK" }
    ],
    answer: ["b", "d"],
    solution: `In the DORA handshake, the server sends <b>DHCP OFFER</b> and <b>DHCP ACK/NAK</b> (<b>b, d</b>).`
  },
  {
    id: 10736, displayId: "Q36", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `A host PC has just booted and is attempting to lease an address through DHCP. Which of the following messages will the client typically send to the server?`,
    options: [
      { key: "a", text: "DHCP REQUEST" },
      { key: "b", text: "DHCP OFFER" },
      { key: "c", text: "DHCP DISCOVER" },
      { key: "d", text: "DHCP ACK/NAK" }
    ],
    answer: ["a", "c"],
    solution: `In the DORA handshake, the client sends <b>DHCP DISCOVER</b> and <b>DHCP REQUEST</b> (<b>a, c</b>).`
  },
  {
    id: 10737, displayId: "Q37", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Arrange the following four types of messages between the client and DHCP server communication:<br>1. DHCP REQUEST<br>2. DHCP OFFER<br>3. DHCP DISCOVER<br>4. DHCP ACK/NAK`,
    options: [
      { key: "a", text: "1→2→3→4" },
      { key: "b", text: "2→3→1→4" },
      { key: "c", text: "3→2→1→4" },
      { key: "d", text: "1→4→2→3" }
    ],
    answer: "c",
    solution: `DORA order: <b>Discover (3) → Offer (2) → Request (1) → Ack (4)</b>.`
  },
  {
    id: 10738, displayId: "Q38", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Suppose a system broadcasts a DHCP discover message. What information should the system expect to receive in the DHCP offer in response?<br>1. DNS Server &nbsp;&nbsp; 3. Network Mask &nbsp;&nbsp; 5. Gateway Router<br>2. Source Port &nbsp;&nbsp; 4. Lease time &nbsp;&nbsp; 6. IP Address`,
    options: [
      { key: "a", text: "3, 4 and 6 only" },
      { key: "b", text: "1, 3, 4 and 6 only" },
      { key: "c", text: "1, 3, 4, 5 and 6 only" },
      { key: "d", text: "All the above" }
    ],
    answer: "c",
    solution: `A DHCP offer provides IP address, subnet mask, lease time, default gateway, and DNS server — everything except Source Port (2).`
  },
  {
    id: 10739, displayId: "Q39", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `What are the destination IP and MAC address in the discover request sent by the DHCP client?`,
    options: [
      { key: "a", text: "IP = 0.0.0.0; MAC: FF:FF:FF:FF:FF:FF" },
      { key: "b", text: "IP = 255.255.255.255; MAC: FF:FF:FF:FF:FF:FF" },
      { key: "c", text: "IP = IP address of DHCP server; MAC: MAC address of DHCP server" },
      { key: "d", text: "IP = 255.255.255.255; MAC: MAC address of DHCP server" }
    ],
    answer: "b",
    solution: `DHCP DISCOVER is broadcast at both Layer 3 (<code>255.255.255.255</code>) and Layer 2 (<code>FF:FF:FF:FF:FF:FF</code>).`
  },
  {
    id: 10740, displayId: "Q40", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `What is the source IP address in the discover request sent by the DHCP client?`,
    options: [
      { key: "a", text: "0.0.0.0" },
      { key: "b", text: "255.255.255.255" },
      { key: "c", text: "1.1.1.1" },
      { key: "d", text: "127.0.0.0" }
    ],
    answer: "a",
    solution: `The client does not yet have an IP address, so it uses <code>0.0.0.0</code> as the source IP.`
  },
  {
    id: 10741, displayId: "Q41", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `What are destination and source IP addresses in a DHCP offer message sent by DHCP server?`,
    options: [
      { key: "a", text: "destination: 255.255.255.255; source: actual DHCP server IP address" },
      { key: "b", text: "destination: 0.0.0.0; source: actual DHCP server IP address" },
      { key: "c", text: "destination: 0.0.0.0; source: 255.255.255.255" },
      { key: "d", text: "destination: 255.255.255.255; source: 0.0.0.0" }
    ],
    answer: "a",
    solution: `The DHCP server replies with its own IP as source and broadcasts to <code>255.255.255.255</code>.`
  },
  {
    id: 10742, displayId: "Q42", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `A system configures its IP address from a DHCP server. If the system is removed from the network, then what happens to the IP address configuration?`,
    options: [
      { key: "a", text: "The IP address is permanent and nothing will happen." },
      { key: "b", text: "The address lease is automatically renewed when system is added to the network." },
      { key: "c", text: "The address is returned to the pool for reuse when the lease expires." },
      { key: "d", text: "The configuration is reissued by DHCP server when the PC is added to the network" }
    ],
    answer: "c",
    solution: `DHCP leases are temporary; once the lease expires without renewal, the IP address returns to the pool for reuse.`
  },
  {
    id: 10743, displayId: "Q43", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `How does a DHCP server dynamically assign an IP address to a host?`,
    options: [
      { key: "a", text: "Addresses are allocated after a negotiation between the server and the host to determine the length of the agreement." },
      { key: "b", text: "Addresses are assigned for a fixed period of time. At the end of period, a new request for an address must be made, and another address is then assigned." },
      { key: "c", text: "Addresses are leased to host. A host will usually keep the same address by periodically contacting the DHCP server to renew the lease." },
      { key: "d", text: "Addresses are permanently assigned so that the host uses the same address at all times." }
    ],
    answer: "c",
    solution: `DHCP leases IP addresses for a limited duration; hosts periodically renew the lease to keep the same address.`
  },
  {
    id: 10744, displayId: "Q44", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following is/are TRUE about dynamic DHCP server?`,
    options: [
      { key: "a", text: "The IP address assigned by a DHCP server to a device is for a limited time." },
      { key: "b", text: "The IP address assigned by a DHCP Server to a device can be issued to another device, if the IP address is not renewed by the original device." },
      { key: "c", text: "The IP address assigned by a DHCP server to a device can be renewed." },
      { key: "d", text: "None of the above." }
    ],
    answer: ["a", "b", "c"],
    solution: `All three statements <b>a, b, and c</b> accurately describe dynamic DHCP leasing.`
  },
  {
    id: 10745, displayId: "Q45", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `In DHCP, for the DHCP offer message the DHCP server communicates back to the client requesting an IP address for the first time via a(n):`,
    options: [
      { key: "a", text: "UDP unicast message to the client DHCP process." },
      { key: "b", text: "UDP broadcast message to all machines on the LAN" },
      { key: "c", text: "TCP message to the client DHCP process." },
      { key: "d", text: "ICMP message to the client machine" }
    ],
    answer: "b",
    solution: `Because the client does not yet have an IP address, the DHCP Offer is sent as a <b>UDP broadcast</b> to the LAN.`
  },
  {
    id: 10746, displayId: "Q46", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which application layer protocol correctly matches the given function?`,
    options: [
      { key: "a", text: "DNS dynamically allocates IP addresses to hosts" },
      { key: "b", text: "POP delivers email from the client to the email server" },
      { key: "c", text: "SMTP supports file sharing" },
      { key: "d", text: "Telnet provides a virtual connection for remote access" }
    ],
    answer: "d",
    solution: `<b>Telnet</b> provides a virtual terminal connection for remote login (port 23). (DHCP allocates IPs; POP retrieves mail; SMTP sends mail.)`
  },
  {
    id: 10747, displayId: "Q47", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following is/are true?<br>1. SMTP is used to download mail from a mail server to a local host.<br>2. UDP provides a guarantee of delivery.<br>3. One DNS record might appear in multiple DNS servers.<br>4. Losing a segment does not cause the timeout value to change in TCP.`,
    options: [
      { key: "a", text: "Statement 1" },
      { key: "b", text: "Statement 2" },
      { key: "c", text: "Statement 3" },
      { key: "d", text: "Statement 4" }
    ],
    answer: ["c", "d"],
    solution: `Printed answer key gives <b>3 and 4</b> (<code>c, d</code>). DNS records are replicated/cached across multiple servers (3). <i>Note:</i> In TCP, Karn's algorithm skips RTT sampling on retransmitted segments and doubles RTO on timeout.`
  },
  {
    id: 10748, displayId: "Q48", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following is/are true of IMAP?<br>i. It uses port 143 to listen.<br>ii. It sends and receives email<br>iii. It can only be used to send email<br>iv. IMAP is used only to retrieve email<br>v. IMAP is used to manipulate emails and folders on the server`,
    options: [
      { key: "a", text: "i" },
      { key: "b", text: "ii" },
      { key: "c", text: "iii" },
      { key: "d", text: "iv" },
      { key: "e", text: "v" }
    ],
    answer: ["a", "d", "e"],
    solution: `IMAP listens on TCP port 143 (i), is used only to retrieve (not send) email (iv), and allows manipulating emails and folders on the server (v).`
  },
  {
    id: 10749, displayId: "Q49", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following protocol(s) can be used to download mail from a mail server?<br>1. SMTP &nbsp;&nbsp; 2. POP &nbsp;&nbsp; 3. IMAP &nbsp;&nbsp; 4. HTTP`,
    options: [
      { key: "a", text: "1 only" },
      { key: "b", text: "2 only" },
      { key: "c", text: "2 and 3 only" },
      { key: "d", text: "2, 3 and 4 only" }
    ],
    answer: "d",
    solution: `<b>POP, IMAP, and HTTP</b> (webmail) can all retrieve email from a mail server; SMTP is only for sending/pushing.`
  },
  {
    id: 10750, displayId: "Q50", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Consider the following two statements:<br>I. A mail client uses SMTP to read emails from the email server.<br>II. Each DNS reply can only bring the answer to one query.`,
    options: [
      { key: "a", text: "Both statements are correct." },
      { key: "b", text: "Statement I is correct, but statement II is incorrect." },
      { key: "c", text: "Statement II is correct, but statement I is incorrect." },
      { key: "d", text: "Both statements are incorrect" }
    ],
    answer: "c",
    solution: `Statement I is false (clients use POP3/IMAP/HTTP to read mail, not SMTP). Statement II is treated as true in the printed key (<b>c</b>).`
  },
  {
    id: 10751, displayId: "Q51", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following statements is/are correct?<br>I. A stateful protocol requires keeping of the internal state on the server.<br>II. A stateless protocol treats each request as an independent transaction that is unrelated to any previous request.<br>III. FTP is stateful protocol and HTTP is stateless protocol.`,
    options: [
      { key: "a", text: "Statement I" },
      { key: "b", text: "Statement II" },
      { key: "c", text: "Statement III" }
    ],
    answer: ["a", "b", "c"],
    solution: `All three statements <b>I, II, and III</b> are correct.`
  },
  {
    id: 10752, displayId: "Q52", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following statements is (are) true about SMTP?<br>X: SMTP is used to define the format of message headers.<br>Y: SMTP is used to transfer messages from a mail server to a user agent.<br>Z: SMTP is used to transfer messages from one mail server to another.`,
    options: [
      { key: "a", text: "Y and Z only." },
      { key: "b", text: "X and Y only." },
      { key: "c", text: "Z only." },
      { key: "d", text: "All of X, Y, and Z." }
    ],
    answer: "c",
    solution: `Only <b>Z</b> is true: SMTP transfers mail between mail servers (and from user agent to mail server). RFC 822/5322 defines header format, and POP3/IMAP fetch mail to user agents.`
  },
  {
    id: 10753, displayId: "Q53", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following statements is (are) true about FTP?<br>X: FTP sends its control information in-band.<br>Y: FTP commands and replies are sent in 7-bit ASCII format.<br>Z: Throughout an FTP session, the FTP server maintains state about the client (user).`,
    options: [
      { key: "a", text: "Y and Z only." },
      { key: "b", text: "X and Y only." },
      { key: "c", text: "Y only." },
      { key: "d", text: "All of X, Y, and Z." }
    ],
    answer: ["a"],
    solution: `FTP sends control info <i>out-of-band</i> (separate TCP connection), so X is false. Y and Z are both true, giving <b>a (Y and Z only)</b>.`
  },
  {
    id: 10754, displayId: "Q54", subject: "Computer Networks", topic: "Application Layer", type: "MSQ", marks: 1,
    question: `[MSQ] Which of the following is/are example(s) of stateful application layer protocols?<br>1. SMTP &nbsp;&nbsp; 2. IMAP4 &nbsp;&nbsp; 3. POP3 &nbsp;&nbsp; 4. HTTP &nbsp;&nbsp; 5. FTP &nbsp;&nbsp; 6. DNS`,
    options: [
      { key: "a", text: "1, 4 and 6 only" },
      { key: "b", text: "2, 3 and 5 only" },
      { key: "c", text: "2, 3 and 6 only" },
      { key: "d", text: "4 only" }
    ],
    answer: ["b"],
    solution: `<b>IMAP4, POP3, and FTP</b> (2, 3, and 5) maintain session state on the server.`
  },
  {
    id: 10755, displayId: "Q55", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following is/are example(s) of stateless application layer protocols?<br>1. SMTP &nbsp;&nbsp; 2. IMAP4 &nbsp;&nbsp; 3. POP3 &nbsp;&nbsp; 4. HTTP &nbsp;&nbsp; 5. FTP &nbsp;&nbsp; 6. DNS`,
    options: [
      { key: "a", text: "1, 4 and 6 only" },
      { key: "b", text: "2, 3 and 5 only" },
      { key: "c", text: "2, 3 and 6 only" },
      { key: "d", text: "4 only" }
    ],
    answer: "a",
    solution: `<b>SMTP, HTTP, and DNS</b> (1, 4, and 6) are classified as stateless in the printed key.`
  },
  {
    id: 10756, displayId: "Q56", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following application layer protocol(s) is/are push protocol?<br>1. SMTP &nbsp;&nbsp; 2. IMAP &nbsp;&nbsp; 3. POP3 &nbsp;&nbsp; 4. HTTP`,
    options: [
      { key: "a", text: "2 and 3 only" },
      { key: "b", text: "2, 3 and 4 only" },
      { key: "c", text: "all except 1" },
      { key: "d", text: "1 only" }
    ],
    answer: "d",
    solution: `<b>SMTP</b> (1) is a push protocol; IMAP, POP3, and HTTP are pull protocols.`
  },
  {
    id: 10757, displayId: "Q57", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following application layer protocol(s) is/are pull protocol?<br>1. SMTP &nbsp;&nbsp; 2. IMAP &nbsp;&nbsp; 3. POP3 &nbsp;&nbsp; 4. HTTP`,
    options: [
      { key: "a", text: "2 and 3 only" },
      { key: "b", text: "2, 3 and 4 only" },
      { key: "c", text: "all except 1" },
      { key: "d", text: "1 only" }
    ],
    answer: "c",
    solution: `<b>IMAP, POP3, and HTTP</b> (all except SMTP) are pull protocols.`
  },
  {
    id: 10758, displayId: "Q58", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which of the following application layer protocols is both push/pull protocol?`,
    options: [
      { key: "a", text: "DNS" },
      { key: "b", text: "SMTP" },
      { key: "c", text: "HTTP" },
      { key: "d", text: "FTP" }
    ],
    answer: "d",
    solution: `<b>FTP</b> supports both uploading (push) and downloading (pull) files.`
  },
  {
    id: 10759, displayId: "Q59", subject: "Computer Networks", topic: "Application Layer", type: "MCQ", marks: 1,
    question: `Which one of the following statements is/are correct?<br>I. A stateful protocol requires keeping of the internal state on the server.<br>II. A stateless protocol treats each request as an independent transaction that is unrelated to any previous request.<br>III. Stateful protocol example: FTP; Stateless protocol example: HTTP`,
    options: [
      { key: "a", text: "Only I" },
      { key: "b", text: "Only II" },
      { key: "c", text: "Only III" },
      { key: "d", text: "All of the above" }
    ],
    answer: "d",
    solution: `All three statements <b>I, II, and III</b> are correct.`
  }
];
