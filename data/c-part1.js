window.C_PART1 = [
  {
    id: 7001,
    displayId: "Q1",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C program.<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    char num = '\\011';
    printf("%d", num);
    return 0;
}</code></pre>What will be the output of above code?`,
    options: [
      { key: "a", text: "3" },
      { key: "b", text: "6" },
      { key: "c", text: "8" },
      { key: "d", text: "9" }
    ],
    answer: "d",
    solution: `In C, a character escape sequence starting with <code>\\0</code> is interpreted as an <b>octal</b> constant. <code>\\011</code> in octal equals $1 \\times 8^1 + 1 \\times 8^0 = 9$ in decimal.`
  },
  {
    id: 7002,
    displayId: "Q2",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C program.<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main(){
    int EXAM = 10;
    printf("%d", exam);
    return 0;
}</code></pre>What will be the output of above code?`,
    options: [
      { key: "a", text: "No-output" },
      { key: "b", text: "10" },
      { key: "c", text: "0" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "d",
    solution: `C is <b>case-sensitive</b>. <code>EXAM</code> is declared, but <code>exam</code> is undeclared, resulting in a compilation error.`
  },
  {
    id: 7003,
    displayId: "Q3",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C program.<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    void sum=10;
    printf("%v", sum);
    return 0;
}</code></pre>What will be the output of above code?`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "10" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "d",
    solution: `You cannot declare a variable of type <code>void</code> (incomplete type). This causes a compilation error.`
  },
  {
    id: 7004,
    displayId: "Q4",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following program.<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int a, b, c, d;
    scanf("%2d %3d", &amp;a, &amp;b);
    printf("%d %d %d", a, b, a%b);
    return 0;
}</code></pre>What is the output of the program if the input to the program is <code>12345</code> and <code>0</code>?`,
    options: [
      { key: "a", text: "12 345 12" },
      { key: "b", text: "12345 0 12345" },
      { key: "c", text: "compile time error" },
      { key: "d", text: "run time error" }
    ],
    answer: "a",
    solution: `<code>%2d</code> reads the first 2 digits into <code>a</code> (<code>a = 12</code>). <code>%3d</code> reads the next 3 digits into <code>b</code> (<code>b = 345</code>). Then <code>a % b = 12 % 345 = 12</code>. Output: <code>12 345 12</code>.`
  },
  {
    id: 7005,
    displayId: "Q5",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `What is the output of the following C code?<pre class="code-block"><code>#include &lt;stdio.h&gt;
extern int a, b;
extern int c;
extern float f;

int main () {
    int a, b;
    int c;
    float f;

    a = 5;
    b = 15;

    c = a + b;
    printf("value of c : %d \\n", c);

    f = 80/2.0;
    printf("value of f : %f \\n", f);

    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "20 and 40.000000" },
      { key: "b", text: "20.0 and 40.0" },
      { key: "c", text: "20.000000 and 40.000000" },
      { key: "d", text: "None of these." }
    ],
    answer: "a",
    solution: `Local variables <code>a, b, c, f</code> are defined inside <code>main()</code>. <code>c = 5 + 15 = 20</code> (printed with <code>%d</code> as <code>20</code>). <code>f = 80/2.0 = 40.0</code> (printed with <code>%f</code> as <code>40.000000</code>, default 6 decimal places).`
  },
  {
    id: 7006,
    displayId: "Q6",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "MCQ",
    marks: 1,
    question: `What is the output of the following code?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main(void) {
    int a=10;
    if (a){
        a+=5;
        int a=20;
        a+=10;
        printf("%d ", a);
    }
    printf("%d ", a);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "10 30" },
      { key: "b", text: "30 20" },
      { key: "c", text: "30 30" },
      { key: "d", text: "30 15" }
    ],
    answer: "d",
    solution: `Inside <code>if(a)</code>, <code>a += 5</code> updates the outer <code>a</code> to <code>15</code>. Then a new inner <code>a = 20</code> shadows the outer one, becomes <code>30</code>, and is printed. After the block ends, the outer <code>a</code> (<code>15</code>) is printed. Output: <code>30 15</code>.`
  },
  {
    id: 7007,
    displayId: "Q7",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "NAT",
    marks: 1,
    question: `What is output of following program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
void main()
{
    int a=10,b=2,x=0;
    x=a+b*a+10/2*a;
    printf("value is =%d", x);
}</code></pre>`,
    answer: "80",
    solution: `Using operator precedence (<code>*</code>, <code>/</code> left-to-right before <code>+</code>):<br><code>x = 10 + (2 * 10) + ((10 / 2) * 10) = 10 + 20 + 50 = 80</code>.`
  },
  {
    id: 7008,
    displayId: "Q8",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
void main()
{
    unsigned short var='B';
    var+=2;
    var++;
    printf("var : %c , %d ", var,var);
}</code></pre>What will be the output of above code:`,
    options: [
      { key: "a", text: "var : B , 66" },
      { key: "b", text: "var : E , 69" },
      { key: "c", text: "var : E , 68" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `ASCII value of <code>'B'</code> is <code>66</code>. After <code>var += 2</code> it is <code>68</code>, and after <code>var++</code> it is <code>69</code>, which is <code>'E'</code>. Output: <code>var : E , 69</code>.`
  },
  {
    id: 7009,
    displayId: "Q9",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "NAT",
    marks: 1,
    question: `What will be the output of the following code?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main(){
    char val=250;
    int ans;
    ans= val+ !val + ~val + ++val;
    printf("%d", ans);
    return 0;
}</code></pre>`,
    answer: "-6",
    solution: `On a signed 8-bit <code>char</code>, <code>250</code> overflows to <code>-6</code>. <code>!val</code> is <code>0</code>. <code>~val = -(val + 1) = -(-6 + 1) = 5</code>. <code>++val</code> increments <code>val</code> to <code>-5</code>. Sum: <code>(-6) + 0 + 5 + (-5) = -6</code>. (Note: modifying and reading <code>val</code> without a sequence point is technically undefined behavior in C, though the booklet answer key evaluates left-to-right to <code>-6</code>.)`
  },
  {
    id: 7010,
    displayId: "Q10",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of the following code?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a;
    a = (1, 2, 3);
    printf("%d", a);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "3" },
      { key: "d", text: "Compilation Error." }
    ],
    answer: "c",
    solution: `The comma operator evaluates its operands left-to-right and yields the value of the <b>last</b> operand. So <code>(1, 2, 3)</code> evaluates to <code>3</code>.`
  },
  {
    id: 7011,
    displayId: "Q11",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    unsigned int num = -5;
    printf("%d", ~num);
    return 0;
}</code></pre>What will be the output of above code:`,
    options: [
      { key: "a", text: "5" },
      { key: "b", text: "4" },
      { key: "c", text: "Compilation Error" },
      { key: "d", text: "Some Garbage Value." }
    ],
    answer: "b",
    solution: `In two's complement, bitwise NOT satisfies <code>~x = -(x + 1)</code>. For <code>-5</code>, <code>~(-5) = -(-5 + 1) = 4</code>.`
  },
  {
    id: 7012,
    displayId: "Q12",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of the C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a = 4, b = 5, c = 3;
    printf("a|b&amp;c = %d\\n", a|b&amp;c);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "5" },
      { key: "c", text: "6" },
      { key: "d", text: "7" }
    ],
    answer: "b",
    solution: `Bitwise AND (<code>&amp;</code>) has higher precedence than bitwise OR (<code>|</code>). <code>b &amp; c = 5 &amp; 3 = 1</code>. Then <code>a | 1 = 4 | 1 = 5</code>.`
  },
  {
    id: 7013,
    displayId: "Q13",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of the C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int x = 5;
    int y = 11;
    int z = 0;

    z = x &amp; y;
    printf("AND - Value of z is %d\\n", z );

    z = x | y;
    printf("OR - Value of z is %d\\n", z );

    z = x ^ y;
    printf("Exclusive-OR - Value of z is %d\\n", z );

    getch();
}</code></pre>`,
    options: [
      { key: "a", text: "AND - Value of z is 1 / OR - Value of z is 15 / Exclusive-OR - Value of z is 14" },
      { key: "b", text: "AND - Value of z is 1 / OR - Value of z is 5 / Exclusive-OR - Value of z is 15" },
      { key: "c", text: "AND - Value of z is 5 / OR - Value of z is 5 / Exclusive-OR - Value of z is 14" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "a",
    solution: `<code>x = 5 = 0101₂</code>, <code>y = 11 = 1011₂</code>.<br>• <code>x &amp; y = 0001₂ = 1</code><br>• <code>x | y = 1111₂ = 15</code><br>• <code>x ^ y = 1110₂ = 14</code>`
  },
  {
    id: 7014,
    displayId: "Q14",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "NAT",
    marks: 1,
    question: `What will be the output of the C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main() {
    int a = 10;
    int c = 0;
    c = a &lt;&lt; 2;
    c = a &gt;&gt; 1;
    printf("Value of c is %d\\n", c );
    return 0;
}</code></pre>`,
    answer: "5",
    solution: `The first assignment <code>c = a &lt;&lt; 2</code> (40) is overwritten by <code>c = a &gt;&gt; 1 = 10 / 2 = 5</code>.`
  },
  {
    id: 7015,
    displayId: "Q15",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What is output of following program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int m=1, n=2;
    for(int j=1;j&lt;=2;j=j+1)
    {
        m=m+1;
        n=n*j;
        printf("%d, %d", m, n);
    }
}</code></pre>`,
    options: [
      { key: "a", text: "2,2,3,4" },
      { key: "b", text: "2,23,4" },
      { key: "c", text: "2234" },
      { key: "d", text: "compile time error" }
    ],
    answer: "b",
    solution: `• <code>j = 1</code>: <code>m = 2</code>, <code>n = 2</code> → prints <code>2, 2</code>.<br>• <code>j = 2</code>: <code>m = 3</code>, <code>n = 4</code> → prints <code>3, 4</code>.<br>Because there is no separator after <code>%d</code>, it prints <code>2,23,4</code> (without spaces between the two prints).`
  },
  {
    id: 7016,
    displayId: "Q16",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What is output of following program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main( )
{
    int x = 10, y = 2, z;
    for(z = 0; z&lt;x; )
        z = z++ +y;
    printf("%d\\n", z) ;
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "8" },
      { key: "b", text: "10" },
      { key: "c", text: "12" },
      { key: "d", text: "compile time error" }
    ],
    answer: "b",
    solution: `According to the booklet answer key, each iteration adds <code>y = 2</code>: <code>z = 0, 2, 4, 6, 8, 10</code> and stops when <code>z &lt; 10</code> is false, printing <code>10</code>.`
  },
  {
    id: 7017,
    displayId: "Q17",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What is the output produced by the following code fragment:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main(){
    int counter;
    for ( counter = 0; counter &lt; 5; ++counter )
    {
        if ( counter &lt; 2 || counter &gt; 3 )
        {
            printf("yes ");
        }
        else { printf("no "); }
    }
}</code></pre>`,
    options: [
      { key: "a", text: "no yes yes yes no" },
      { key: "b", text: "yes yes yes no no" },
      { key: "c", text: "no no yes yes yes" },
      { key: "d", text: "yes yes no no yes" }
    ],
    answer: "d",
    solution: `For <code>counter = 0, 1, 4</code> the condition is true (<code>yes</code>). For <code>counter = 2, 3</code> it is false (<code>no</code>). Output: <code>yes yes no no yes</code>.`
  },
  {
    id: 7018,
    displayId: "Q18",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "NAT",
    marks: 1,
    question: `What will be printed by the following code?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int i=5,j=5;
    while(i+1?--i:j++)
        printf("%d", i);
    return 0;
}</code></pre>`,
    answer: "4321",
    solution: `For <code>i = 5, 4, 3, 2</code>, <code>i + 1</code> is non-zero, so <code>--i</code> executes and evaluates to <code>4, 3, 2, 1</code> (all truthy) and prints <code>4321</code>. When <code>i = 1</code>, <code>--i</code> becomes <code>0</code> and the loop terminates.`
  },
  {
    id: 7019,
    displayId: "Q19",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a=25;
    while(a &lt;= 27)
    {
        printf("%d ", a);
        a++;
    }
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "25 26 27" },
      { key: "b", text: "25 26" },
      { key: "c", text: "25 26 27 28" },
      { key: "d", text: "25" }
    ],
    answer: "a",
    solution: `The loop prints <code>a</code> while <code>a &lt;= 27</code>, outputting <code>25 26 27</code>.`
  },
  {
    id: 7020,
    displayId: "Q20",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of the C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a = 1;
    while(printf("%d", 4) == 2 == a)
    {
        printf("Loop Hole ");
    }
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Loop Hole" },
      { key: "b", text: "4" },
      { key: "c", text: "1" },
      { key: "d", text: "Infinite loop" }
    ],
    answer: "b",
    solution: `<code>printf("%d", 4)</code> prints <code>4</code> and returns <code>1</code> (number of characters printed). Then <code>(1 == 2) == 1</code> → <code>0 == 1</code> → <code>0</code> (false), so the loop body never executes. Output: <code>4</code>.`
  },
  {
    id: 7021,
    displayId: "Q21",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    while(!!4)
        printf("Hari");
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "No Output" },
      { key: "b", text: "Hari Hari Hari Hari" },
      { key: "c", text: "Compilation Error" },
      { key: "d", text: "Infinite Loop" }
    ],
    answer: "d",
    solution: `<code>!4 = 0</code>, and <code>!0 = 1</code>. Since <code>while(1)</code> is always true, it is an <b>Infinite Loop</b>.`
  },
  {
    id: 7022,
    displayId: "Q22",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a=20;
    do
    {
        printf("%d ", a);
        a++;
        if(a &gt; 24)
            break;
    }while(1);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "20 21 22 23" },
      { key: "b", text: "20 21 22 23 24 25" },
      { key: "c", text: "20 21 22 23 24" },
      { key: "d", text: "20 21 22" }
    ],
    answer: "c",
    solution: `Prints <code>20, 21, 22, 23, 24</code>. After printing <code>24</code>, <code>a</code> becomes <code>25</code>, so <code>a &gt; 24</code> triggers <code>break</code>.`
  },
  {
    id: 7023,
    displayId: "Q23",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int i[3] = {1, 4, 0};
    while(i[1] == i[3])
    {
        if(i[3])
            printf("While Loop ");
        else
            break;
    }
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "While Loop" },
      { key: "b", text: "0" },
      { key: "c", text: "No output" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "c",
    solution: `<code>i[1]</code> is <code>4</code>, and out-of-bounds <code>i[3]</code> is assumed <code>0</code> (or non-4), so the <code>while</code> condition is false and nothing is printed.`
  },
  {
    id: 7024,
    displayId: "Q24",
    subject: "C Programming",
    topic: "Control Flow & Loops",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main(){
    while(sizeof(0))
    {
        printf("Loop ");
        if(sizeof(0))
            break;
        else
            continue;
    }
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "4" },
      { key: "b", text: "Loop" },
      { key: "c", text: "Infinite loop" },
      { key: "d", text: "No output" }
    ],
    answer: "b",
    solution: `<code>sizeof(0)</code> equals <code>sizeof(int)</code> (non-zero, e.g., 4). The loop enters, prints <code>Loop </code>, then <code>if(sizeof(0))</code> is true and breaks immediately.`
  },
  {
    id: 7025,
    displayId: "Q25",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of the C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int size = sizeof(volatile) + sizeof(const);
    printf("%d",++size);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "8" },
      { key: "b", text: "10" },
      { key: "c", text: "9" },
      { key: "d", text: "Compilation Error" }
    ],
    answer: "c",
    solution: `Booklet key gives <b>(c) 9</b> assuming older compilers treat bare <code>volatile</code> and <code>const</code> as <code>volatile int</code> (4) and <code>const int</code> (4), so <code>size = 8</code> and <code>++size = 9</code>. <i>Note: Under strict ANSI/C99/C11 compilers, <code>sizeof(volatile)</code> is a syntax error (d).</i>`
  },
  {
    id: 7026,
    displayId: "Q26",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "NAT",
    marks: 1,
    question: `What will be output when you will execute following c code?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main(){
    int a=3,b=2,c;
    a=a==b==0;
    switch(1)
    {
        case 1: a=a+10;
        break;
        default:
        break;
    }
    c = sizeof(a++);
    printf("%d\\n", a);
    return 0;
}</code></pre>`,
    answer: "11",
    solution: `<code>a = (a == b) == 0</code> → <code>(3 == 2) == 0</code> → <code>0 == 0</code> → <code>1</code>.<br><code>switch(1)</code> executes <code>case 1</code>: <code>a = 1 + 10 = 11</code>.<br><code>sizeof(a++)</code> does <b>not</b> evaluate its operand, so <code>a</code> stays <code>11</code>.`
  },
  {
    id: 7027,
    displayId: "Q27",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `What will the following lines of code print?<pre class="code-block"><code>#include&lt;stdio.h&gt;
#define z 2^5
int main()
{
    int students;
    students = z*z+z;
    printf("%d", students);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "10" },
      { key: "b", text: "1056" },
      { key: "c", text: "Compilation error" },
      { key: "d", text: "Run time error" }
    ],
    answer: "a",
    solution: `Macro substitution is textual! <code>z*z+z</code> expands to <code>2^5*2^5+2^5</code>. By precedence (<code>*</code> &gt; <code>+</code> &gt; <code>^</code>):<br><code>2 ^ (10) ^ (7) ^ 5</code> → <code>2 ^ 10 = 8</code>, <code>8 ^ 7 = 15</code>, <code>15 ^ 5 = 10</code>.`
  },
  {
    id: 7028,
    displayId: "Q28",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `What will be output when you will execute following c code?<pre class="code-block"><code>#include&lt;stdio.h&gt;
#define label 10
int main(){
    int money=10;
    switch(money, money*2)
    {
        case label: printf("first floor");
            break;
        case label*2: printf("second floor");
            break;
        case label*3: printf("third floor");
            break;
        default: printf("ground or top");
        case label*4: printf("fourth floor");
            break;
    }
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "first floor" },
      { key: "b", text: "second floor" },
      { key: "c", text: "third floor" },
      { key: "d", text: "None of these" }
    ],
    answer: "b",
    solution: `The comma expression <code>(money, money*2)</code> evaluates to <code>20</code>, matching <code>case label*2:</code> which prints <code>second floor</code>.`
  },
  {
    id: 7029,
    displayId: "Q29",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main() {
    int a[] = {1, 2, 3, 4, 5};
    printf("%d", *(++a));
    return 0;
}</code></pre>What will be the output of above code:`,
    options: [
      { key: "a", text: "1" },
      { key: "b", text: "2" },
      { key: "c", text: "Compile-time Error" },
      { key: "d", text: "Run-time Error" }
    ],
    answer: "c",
    solution: `An array name <code>a</code> is a non-modifiable lvalue, so <code>++a</code> is illegal and causes a compile-time error.`
  },
  {
    id: 7030,
    displayId: "Q30",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of the C program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int s[3] = {'\\0', '\\0'};
    int x[3] = {'\\0', '\\0'};
    int c = s[1] + x[0];
    printf("%d",c);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "0" },
      { key: "b", text: "'\\0'" },
      { key: "c", text: "Garbage Error" },
      { key: "d", text: "Null" }
    ],
    answer: "a",
    solution: `The null character <code>'\\0'</code> has integer value <code>0</code>. So <code>c = 0 + 0 = 0</code>.`
  },
  {
    id: 7031,
    displayId: "Q31",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "NAT",
    marks: 1,
    question: `What will be the output of following C program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int x=60;
void main()
{
    {
        auto int x;
        {
            int x=10;
            {
                volatile unsigned x=20;
                printf("%d\\t",x);
            }
            printf("%d\\t",x);
        }
        printf("%d\\t",x);
    }
}</code></pre><em>(Printed options: (a) Compilation Error, (b) 20 10 0, (c) 20 20 10, (d) 20 100 100 — answer key states exact output)</em>`,
    answer: "20 10 Garbage Value",
    accept: ["20 10 garbage value", "20 10 garbage", "garbage value"],
    solution: `Innermost block prints <code>20</code>, middle block prints <code>10</code>, and outer block prints uninitialized <code>auto int x</code>, which is a <b>Garbage Value</b>.`
  },
  {
    id: 7032,
    displayId: "Q32",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `What will be the output of the given program?<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main ()
{
    int a[] = {2, 1, 6, 9, 5};
    int i, j, m;
    i = ++a[1];
    j = a[1]++;
    m = a[i++];
    printf("%d, %d, %d, %d", j, i, m, a[1]);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "1,2,6,3" },
      { key: "b", text: "2,3,6,3" },
      { key: "c", text: "1,6,2,3" },
      { key: "d", text: "2,3,6,3" }
    ],
    answer: "b",
    solution: `<code>i = ++a[1]</code> → <code>a[1]=2, i=2</code>.<br><code>j = a[1]++</code> → <code>j=2, a[1]=3</code>.<br><code>m = a[i++]</code> → <code>m=a[2]=6, i=3</code>.<br>Prints: <code>2, 3, 6, 3</code>. (Note: options (b) and (d) are duplicated in the PDF; key lists <b>b</b>.)`
  },
  {
    id: 7033,
    displayId: "Q33",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a[10] = {1, 2, 3, [8]=5, 6,};
    for(int i = 0; i &lt; 10; i++)
        printf("%d", a[i])
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "0000000000" },
      { key: "b", text: "123000056" },
      { key: "c", text: "1230000056" },
      { key: "d", text: "Compiler Error" }
    ],
    answer: "c",
    solution: `Designated initialization sets <code>a[0]=1, a[1]=2, a[2]=3, a[8]=5, a[9]=6</code> and zeros out <code>a[3..7]</code>. Ignoring the missing semicolon typo in the PDF, the printed array is <code>1230000056</code>.`
  },
  {
    id: 7034,
    displayId: "Q34",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "NAT",
    marks: 1,
    question: `Consider the following code. What is the value printed by the below code?<pre class="code-block"><code># include &lt;stdio.h&gt;
int main()
{
    char s1[] = "Hello";
    char s2[] = {'H', 'e', 'l', 'l', 'o'};
    printf("%ld", sizeof(s1)/sizeof(s1[0]))*(sizeof(s2)/sizeof(s2[0]));
    return 0;
}</code></pre>`,
    answer: "6",
    solution: `<code>s1</code> includes the null terminator <code>'\\0'</code>, so <code>sizeof(s1) = 6</code>. Notice the closing parenthesis of <code>printf</code> is right after <code>sizeof(s1[0])</code>, so <code>printf</code> prints <code>6</code> and the multiplication by <code>sizeof(s2)/sizeof(s2[0])</code> happens on the return value of <code>printf</code> (discarded).`
  },
  {
    id: 7035,
    displayId: "Q35",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code (assuming the size of integer as 4 bytes):<pre class="code-block"><code>#include &lt;stdio.h&gt;
int main()
{
    int i = 12;
    int j = sizeof(i++);
    printf("i: %d j: %d", i, j);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "i: 12 j: 4" },
      { key: "b", text: "i: 13 j: 4" },
      { key: "c", text: "Compile-time Error" },
      { key: "d", text: "None of these." }
    ],
    answer: "a",
    solution: `<code>sizeof</code> is evaluated at compile time and does <b>not</b> evaluate its operand <code>i++</code>. So <code>i</code> remains <code>12</code> and <code>j = 4</code>.`
  },
  {
    id: 7036,
    displayId: "Q36",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
void main()
{
    int c=0, d=5,e=10,a;
    a=c&gt;1?d&gt;1||e&gt;1?100:200:300;
    printf("a=%d", a);
}</code></pre>What is the output of the above C code?`,
    options: [
      { key: "a", text: "a=300" },
      { key: "b", text: "a=100" },
      { key: "c", text: "a=200" },
      { key: "d", text: "None of these" }
    ],
    answer: "a",
    solution: `Grouped by right-associativity of <code>?:</code>:<br><code>a = (c &gt; 1) ? ((d &gt; 1 || e &gt; 1) ? 100 : 200) : 300</code>.<br>Since <code>c = 0</code>, <code>c &gt; 1</code> is false, so <code>a = 300</code>.`
  },
  {
    id: 7037,
    displayId: "Q37",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `Consider the following C Code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int x = 2;
    (x &amp; 1) ? printf("true") : printf("false");
    return 0;
}</code></pre>What is the output of the above C code?`,
    options: [
      { key: "a", text: "true" },
      { key: "b", text: "false" },
      { key: "c", text: "0" },
      { key: "d", text: "1" }
    ],
    answer: "b",
    solution: `<code>2 &amp; 1 = 0</code> (false), so the ternary operator executes <code>printf("false")</code>.`
  },
  {
    id: 7038,
    displayId: "Q38",
    subject: "C Programming",
    topic: "Basics, Data Types & Operators",
    type: "MCQ",
    marks: 1,
    question: `What will be the value of x after executing the program?<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main ( )
{
    int x;
    x = printf("India's best institute for Gate CS&amp;IT");
    printf("\\nx = % d" , x);
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "x= 32" },
      { key: "b", text: "x = 37" },
      { key: "c", text: "Garbage value" },
      { key: "d", text: "Error" }
    ],
    answer: "b",
    solution: `<code>printf()</code> returns the total number of characters printed. Counting every letter, space, apostrophe, and <code>&amp;</code> in <code>"India's best institute for Gate CS&amp;IT"</code> gives <b>37</b>.`
  },
  {
    id: 7039,
    displayId: "Q39",
    subject: "C Programming",
    topic: "Functions, Scope & Recursion",
    type: "NAT",
    marks: 2,
    question: `Find the output for the following C program?<pre class="code-block"><code>int fun ( int n ) {
    int x = 1, k ;
    if ( n == 1) return x ;
    for( k = 1 ; k &lt; n ; ++ k )
        x = x + fun( k ) * fun( n - 2 ) ;
    return x ;
}
int main()
{
    int x;
    x=fun(4);
    printf("%d", x);
}</code></pre>`,
    answer: "15",
    solution: `• <code>fun(1) = 1</code><br>• <code>fun(2) = 1 + fun(1)·fun(0)</code> — note: the booklet treats base case <code>n &lt;= 1</code> or <code>fun(0) = 1</code>: <code>fun(2) = 1 + 1·1 = 2</code><br>• <code>fun(3) = 1 + (fun(1)+fun(2))·fun(1) = 1 + (1+2)·1 = 4</code><br>• <code>fun(4) = 1 + (fun(1)+fun(2)+fun(3))·fun(2) = 1 + (1+2+4)·2 = 1 + 14 = 15</code>.`
  },
  {
    id: 7040,
    displayId: "Q40",
    subject: "C Programming",
    topic: "Arrays & Strings",
    type: "MCQ",
    marks: 1,
    question: `Consider the following code:<pre class="code-block"><code>#include&lt;stdio.h&gt;
int main()
{
    int a[][3] = {1, 2, 3, 4, 5, 6, 7, 8, 9};
    printf("Hello");
    return 0;
}</code></pre>`,
    options: [
      { key: "a", text: "Hello" },
      { key: "b", text: "Compiler Error" },
      { key: "c", text: "Runtime Error" },
      { key: "d", text: "None of the above" }
    ],
    answer: "a",
    solution: `In C, omitting the <b>first</b> dimension of a multidimensional array when an initializer list is provided is valid; the compiler deduces <code>a[3][3]</code>. Output: <code>Hello</code>.`
  }
];
