const screenMap = {
  screen333sin: ["333sin!.png", 350, 525],
  screenOll: ["oll!.png", 350, 300],
  screen333beg: ["333beg!.png", 350, 450],
  screen333pllrec: ["333pllrec!.png", 331, 259],
  screen333coll: ["333coll!.png", 331, 259],
  screen333ell: ["333ell!.png", 331, 259],
  "screen333bli-m2op": ["333bli-m2op!.png", 350, 300],
  screen333bli: ["333bli-2!.png", 331, 259],
  screen222: ["222!.png", 261, 333],
  screen222cll: ["222cll!.png", 350, 300],
  screen222eg1: ["222eg1!.png", 331, 259],
  screen222fl: ["222fl!.png", 331, 259],
  screen222bld: ["222bld!.png", 261, 333],
  screenprocubeskills: ["cubeskills.png", 350, 450],
  screenpromegajuan: ["mega-juan.png", 261, 333],
  screenprodrew: ["pyraminx-drew.png", 350, 450],
  screen333meph: ["333sin!.png", 350, 525],
  screen222cyocll: ["222cyocll.png", 331, 259],
  screen333colphil: ["333colphil!.png", 331, 259],
  screen333ohwest: ["333ohwest!.png", 331, 259],
  screenMegaOdd: ["megaodd.png", 261, 333],
  screen444: ["444!.png", 350, 450],
  screenk4: ["k4!.png", 331, 259],
  screen555: ["555!.png", 350, 450],
  screenMega: ["mega!.png", 350, 450],
  screenSquare1: ["square1!.png", 331, 259],
  screenSkewb: ["skewb!.png", 261, 333],
  screenPyraminx: ["pyraminx!.png", 261, 333],
  screenMasterMorphix: ["mastermorphix!.png", 261, 333],
  screen333petrus: ["333petrus!.png", 261, 333],
  "screen333cn": ["333cn-f2l!.png", 331, 259],
};

function href(path) {
  if (path.startsWith("http") || path.startsWith("#")) return path;
  return `/${path}`;
}

function Link({ to, children, strong = false }) {
  return (
    <a
      href={href(to)}
      className={[
        "px-0.5 py-0.5 text-[#2337d4] transition-all duration-300 visited:text-[#2337d4]",
        "hover:bg-[rgba(255,127,0,0.8)] hover:text-white hover:no-underline focus:bg-[rgba(255,127,0,0.8)] focus:text-white",
        strong ? "font-bold" : "",
      ].join(" ")}
    >
      {children}
    </a>
  );
}

const sections = {
  333: [
    {
      id: "333speedcubing",
      screen: "screen333sin",
      pdf: "guides/andy-klise-3x3x3-speedcubing-guide-v4.pdf",
      title: "3x3x3 Speedcubing Guide",
      subtitle: "Single Page Three Look Last Layer",
      bullets: [
        "Contains optimal algorithms for the full F2L, the 2 look OLL and all of the PLL algorithms",
        "The F2L algorithms highlight where the corner and edge piece finally pair up with a bold letter",
        "Contains the algorithms used by Dan Harris and Erik Akkersdijk",
        "Contains a basic notation guide",
        "Please Note - all algorithms are contained on a single line. Thus if there are two lines of algorithm then that means they are two different algorithms that do the same thing",
        <>
          <i>
            <Link to="guides/andy-klise-3x3x3-oll-v3.pdf">Click Here</Link>{" "}
            if you want the rest of the OLLs for a 2 look last layer
          </i>
        </>,
        <>
          <i>
            <Link to="guides/andy-klise-3x3x3-speedcubing-guide-v4-lefty.pdf">
              Click Here
            </Link>{" "}
            for a lefty version of this guide!
          </i>
        </>,
      ],
    },
    {
      id: "333oll",
      screen: "screenOll",
      pdf: "guides/andy-klise-3x3x3-oll-v3.pdf",
      title: "3x3x3 Speedcubing OLL",
      subtitle: "Single Page OLL Addition",
      bullets: [
        "Contains optimal algorithms for the full OLL so you can transition to a 2 look last layer",
        "Contains the algorithms used by Dan Harris and Erik Akkersdijk",
        "Common finger tricks are highlighted in color",
      ],
    },
    {
      id: "333beginners",
      screen: "screen333beg",
      pdf: "guides/andy-klise-3x3x3-beginners-guide.pdf",
      extraCaptions: [
        [
          "Click here",
          "guides/andy-klise-3x3x3-beginners-guide-2-page.pdf",
          " for a version that prints out two guides per page",
        ],
      ],
      title: "3x3x3 Beginner's Guide",
      subtitle: "A 9 algorithm beginner's guide",
      bullets: [
        "I really like this guide because it provides the tools necessary to solve the cube but doesn't tell you exactly how to use them and thus preserves the puzzle of the cube.",
        "Contains a full notation guide and thus if you give a newbie a cube and this guide they should be able to figure out how to do solve it.",
        "Please Note - all algorithms are contained on a single line. Thus if there are two lines of algorithms, that means they are two different algorithms that do the same thing.",
      ],
    },
    {
      id: "333pllrec",
      screen: "screen333pllrec",
      pdf: "guides/andy-klise-pll-recognition.pdf",
      title: "Andy Klise's 2-Sided PLL Recognition",
      subtitle: "This guide is awesome but is so complex that it is a puzzle in itself",
      bullets: [
        "This guide is meant to let you study the sticker patterns on each of the PLL cases",
        "Distinguishing characteristics are highlighted, but you will have to study it hard to figure out the method behind the madness",
        "I left the explations light because I think it is more rewarding to figure some of this stuff out on your own",
      ],
    },
    {
      id: "333coll",
      screen: "screen333coll",
      pdf: "guides/coll.pdf",
      title: "COLL Algorithms",
      subtitle: "Orienting and permuting the corners in one step",
      bullets: [
        "These algs will let you orient and permute in a single step",
        "The sticker colors on the U face were placed so they highlight a distinguishing characteristic of the case",
      ],
    },
    {
      id: "333ell",
      screen: "screen333ell",
      pdf: "guides/ell.pdf",
      title: "ELL Algorithms",
      subtitle: "Orienting and permuting the edges in one step",
      bullets: [
        "These algs will let you orient and permute in a single step",
        "The cases are arranged in groups based on characteristics of the case",
      ],
    },
    {
      id: "333blindfold-m2op",
      screen: "screen333bli-m2op",
      pdf: "guides/andy-klise-m2-oldpoch.pdf",
      title: "3x3x3 Blindfolded",
      subtitle: "M2/Old Pochmann",
      bullets: [
        <>
          For a study guide that contains setup moves, algorithms and practice
          solves for M2/Old Pochmann{" "}
          <Link to="guides/andy-klise-m2-oldpoch.pdf">Click Here</Link>
        </>,
        "Please Note this is a draft and thus may contain errors or may not be optimal (at most it should only contain a few errors).",
        <>
          This guide is meant to help you learn the basic memorization,
          algorithms and setup moves required for M2/Old Pochmann. It is{" "}
          <b>NOT</b> meant for people that do not already know how to solve the
          Rubik's cube blindfolded or are not familiar with the basic concepts
          of the method.
        </>,
      ],
    },
    {
      id: "333blindfold",
      screen: "screen333bli",
      pdf: "guides/andy-klise-3op-m2-algs.pdf",
      captions: [
        ["Click here", "guides/andy-klise-3op-m2-algs.pdf", " or on the image to download algorithm sheet."],
      ],
      extraCaptions: [
        [
          "Don't forget to click here",
          "guides/andy-klise-3op-m2-practice-solves.pdf",
          " to download practice solves!",
          true,
        ],
      ],
      title: "3x3x3 Blindfolded",
      subtitle: "M2/3OP",
      bullets: [
        <>
          For a study guide that contains setup moves for M2 and algorithms for
          3OP <Link to="guides/andy-klise-3op-m2-algs.pdf">Click Here</Link>
        </>,
        <>
          <Link to="guides/andy-klise-3op-m2-practice-solves.pdf" strong>
            Don't forget to click here
          </Link>{" "}
          to download the practice solves!
        </>,
      ],
    },
  ],
  222: [
    {
      id: "2x2x2",
      screen: "screen222",
      pdf: "guides/andy-klise-2x2x2-speedcubing-guide.pdf",
      title: "2x2x2 Speedcubing Guide",
      subtitle: "Contains the Ortega and Guimond Method",
      bullets: [
        <>
          This contains the orient last layer algorithms for the Ortega and
          Guimond method along with the permute both layer algorithms which are
          common to both methods. It is intended that you use either the Ortega
          or Guimond method for each solve
          <Link to="guides/brooks-klise-2x2x2-fl.pdf">.</Link>
        </>,
        "Distinguishing characteristics of the permute both layer (XLL) cases are highlighted in blue and thus should help speed up your recognition times",
        "Contains the algorithms used by Erik Akkersdijk and Yu Nakajima",
        <>
          See{" "}
          <Link to="guides/andy-klise-2x2x2-speedcubing-guide-extended.pdf">
            Extended Version
          </Link>{" "}
          for full notation guide
        </>,
        "Please Note - all algorithms are contained on a single line. Thus if there are two lines of algorithms, that means they are two different algorithms that do the same thing",
        <>
          <Link to="guides/andy-klise-2x2x2-speedcubing-guide-cll.pdf">
            Combined with CLL Guide
          </Link>
        </>,
      ],
    },
    {
      id: "2x2x2cll",
      screen: "screen222cll",
      pdf: "guides/andy-klise-2x2x2-cll.pdf",
      title: "2x2x2 CLL",
      subtitle: "2x2x2 CLL in Full Color",
      bullets: [
        "Distinguishing characteristics of the CLL cases are highlighted and each case should be easier to recognize",
        "Contains the algorithms used by Rowe Hessler, David Woner and others",
        "Inspired by David Woner's old website",
        "Please Note - all algorithms are contained on a single line. Thus if there are two lines of algorithms, that means they are two different algorithms that do the same thing",
        <>
          <Link to="guides/andy-klise-2x2x2-speedcubing-guide-cll.pdf">
            Combined with normal 2x2x2 guide
          </Link>
        </>,
      ],
    },
    {
      id: "222eg1",
      screen: "screen222eg1",
      pdf: "guides/2x2x2-eg1.pdf",
      title: "EG1",
      subtitle: "EG1 algs from David Woner and Anthony Brooks' Websites",
      bullets: [
        "Distinguishing characteristics of the EG cases are coded into the U layer colors",
        "Contains the algorithms used by David Woner, Anthony Brooks, Justin Jaffray and Rowan Kinneavy",
        <>
          Algs taken from David Woner and Anthony Brooks' websites,{" "}
          <Link to="http://dtwoner.110mb.com">dtwoner.110mb.com</Link> and{" "}
          <Link to="http://www.speedcubing101.com/">speedcubing101.com</Link>.
          Both pages have a lot of cool stuff so you should check them out.
        </>,
        <>
          For the advanced, <Link to="guides/2x2x2-eg2.pdf">here</Link> is an
          EG2 alg sheet
        </>,
      ],
    },
    {
      id: "222fl",
      screen: "screen222fl",
      pdf: "guides/brooks-klise-2x2x2-fl.pdf",
      title: "2x2x2 First Layer (BETA)",
      subtitle: "Examples of ways to complete the first layer. Most algs are by Anthony Brooks",
      bullets: [
        "These are just examples of how to complete the first layer after you already have a pair. Don't memorize these, the first layer should be solved intuitively",
        <>
          Algs provided by{" "}
          <Link to="http://www.speedcubing101.com/">
            Anthony Brooks from speedcubing101.com
          </Link>
          . Check out his webpage!
        </>,
        "This is a draft and thus may contain errors or may not be optimal (at most it should only contain a few errors).",
      ],
    },
    {
      id: "222bld",
      screen: "screen222bld",
      pdf: "guides/andy-klise-2x2x2-bld-practice.pdf",
      title: "2x2x2 Blindfolded Guide",
      subtitle: "A Beginner's Guide",
      bullets: [
        "This is meant to be a practice sheet for those want to use the Old Pochmann method for 2x2x2.",
        "There is an attempt to describe the method behind the madness on the second page, but there are likely much better explanations of Old Pochmann on YouTube.",
      ],
    },
  ],
  pro: [
    {
      id: "procubeskills",
      screen: "screenprocubeskills",
      pdf: "guides/the-cubeskills-beginners-method-for-solving-the-rubiks-cube.pdf",
      title: "Feliks Zemdegs' Beginner's Guide",
      subtitle: <>From <Link to="http://www.cubeskills.com">Cubeskills.com</Link></>,
      bullets: [
        "Contains the beginner's method used by Feliks Zemdegs",
        <>
          You can an accompanying video tutorial at his CubeSkills website,{" "}
          <Link to="https://www.cubeskills.com/tutorials">just click here</Link>{" "}
          then find "The Beginner's Method for Solving the Rubik's Cube" link
        </>,
        "Contains easy to remember algorithms",
        "Contains a basic notation guide",
      ],
    },
    {
      id: "promegajuan",
      screen: "screenpromegajuan",
      pdf: "guides/juan-pablo-huanqui-megaminx.pdf",
      title: "Juan Pablo Huanqui's Megaminx Guide",
      subtitle: "The first person to get sub 30 in competition",
      bullets: [
        "Contains all the algorithms used by Juan Pablo Huanqui",
        <>
          If you like these algorithms, make sure to check out his{" "}
          <Link to="https://www.youtube.com/channel/UCyTPMDyIinZ6qB9XVMOLOjg">
            youtube channel
          </Link>{" "}
          or his{" "}
          <Link to="https://www.youtube.com/watch?v=8Z4bXKS5tpY">
            27 second solve
          </Link>
        </>,
      ],
    },
    {
      id: "prodrew",
      screen: "screenprodrew",
      pdf: "guides/drew-brads-pyraminx.pdf",
      title: "Pyraminx Algs of Drew Brads",
      subtitle: "The best algs from multiple methods",
      bullets: [
        "Contains the best Pyraminx algorithms for the Keyhole, Oka, 1-flip, WO and Nutella methods",
        <>
          If you like these algorithms, make sure to check out his{" "}
          <Link to="https://www.youtube.com/user/XTownCuber">youtube channel</Link>
        </>,
      ],
    },
    {
      id: "promeph",
      screen: "screen333meph",
      pdf: "guides/badmephistos-speedcubing-method-v2.pdf",
      title: "badmephisto's 3x3x3 Speedcubing",
      subtitle: "All of badmephisto's algorithms",
      bullets: [
        <>
          Contains the algorithms used by badmephisto from{" "}
          <Link to="http://www.badmephisto.com">badmephisto.com</Link>
        </>,
        <>
          You can find this same guide at badmephisto's website,{" "}
          <Link to="http://badmephisto.com/f2l.php">just click here</Link> then
          find the "Printable Page" link
        </>,
        <>
          For those of you who don't know, badmephisto is the king of video
          tutorials, you have to check them out{" "}
          <Link to="http://www.youtube.com/user/badmephisto">here</Link>
        </>,
        "Contains easy to remember algorithms for the full F2L, OLL and PLL",
        "The F2L algorithms highlight where the corner and edge piece finally pair up with a bold letter",
        "Contains a basic notation guide",
      ],
    },
    {
      id: "procyocll",
      screen: "screen222cyocll",
      pdf: "guides/cyotheking-2x2x2.pdf",
      title: "Christopher Olson's 2x2x2 CLL",
      subtitle: "cyotheking's 2x2x2 CLL Algs in Full Color",
      bullets: [
        "Distinguishing characteristics of the CLL cases are highlighted and each case should be easier to recognize",
        <>
          Contains the algorithms used by{" "}
          <Link to="https://www.worldcubeassociation.org/results/p.php?i=2009olso01">
            Christopher Olson
          </Link>
          , the 3 time 2x2x2 World Record Holder. In 2013 he{" "}
          <Link to="http://youtu.be/DQcqDMcD8Ds">
            beat the World Record by 0.25 seconds
          </Link>{" "}
          (which basically means he crushed it)
        </>,
        <>
          If you like these algorithms, make sure to check out his{" "}
          <Link to="http://cyotheking.squarespace.com">website</Link> or{" "}
          <Link to="http://www.youtube.com/user/cyotheking">youtube channel</Link>{" "}
          for the most updated information as well as his EG1 and EG2 algs
        </>,
      ],
    },
    {
      id: "procolphil",
      screen: "screen333colphil",
      pdf: "guides/phillip-espinoza-col.pdf",
      title: "Phillip Espinoza's COL Guide",
      subtitle: "How to solve F2L on the side!",
      bullets: [
        <>
          David Woner started a COL tips and tricks thread on speedsolving.com{" "}
          <Link to="http://www.speedsolving.com/forum/showthread.php?23640">
            here
          </Link>{" "}
          and added a bunch of F2L COL algs. I updated Phillip's guide to
          include those{" "}
          <Link to="guides/phillip-espinoza-&-friends-col.pdf">here</Link>.
        </>,
      ],
    },
    {
      id: "proohwest",
      screen: "screen333ohwest",
      pdf: "guides/weston-3x3x3-oh.pdf",
      title: "Weston's OH Last Layer",
      subtitle: "Some nice left handed OH algs",
      bullets: [
        "Weston Mizumoto is quite good at OH and has found some great RU optimized last layer algs",
        <>
          He's got a{" "}
          <Link to="http://www.youtube.com/user/theWestonian">Youtube Channel</Link>{" "}
          with some really great tutorials on it
        </>,
        <>
          He also made two videos explaining his OH tricks, check the out{" "}
          <Link to="http://www.youtube.com/watch?v=4ezGCA0U_WQ">here</Link> and{" "}
          <Link to="http://www.youtube.com/watch?v=GZvzjGBS13Y">here</Link>
        </>,
      ],
    },
    {
      id: "promegaodd",
      screen: "screenMegaOdd",
      pdf: "guides/odder-megaminx.pdf",
      title: "Odder's Megaminx Last Layer Guide",
      subtitle: "Oscar Roth Andersen has long been one of best Megaminxers, this is his guide",
      bullets: [
        "This guide contains all of the last layer algorithms that Odder uses to get times 50 seconds and below",
        <>
          Make sure to check out his{" "}
          <Link to="http://www.youtube.com/user/Minxer2011">Youtube Channel</Link>
        </>,
      ],
    },
  ],
  bigcubes: [
    {
      id: "4x4x4",
      screen: "screen444",
      pdf: "guides/andy-klise-4x4x4-guide-v2.pdf",
      title: "4x4x4 Guide",
      subtitle: "Contains 2 Pair Edge cases and all Parity Cases",
      bullets: [
        "The first page contains the essential algorithms for parity cases",
        "The second page contains intuitive algorithms for each of the Last Two Centers and examples of optimal solves for each vertical 2 Pair case",
        "The second page also has a walk through of 2-3-3-3-2 dedge pairing",
        <Link to="guides/andy-klise-4x4x4-guide.pdf">Old Version</Link>,
        "Please Note - all algorithms are contained on a single line. Thus if there are two lines of algorithms, that means they are two different algorithms that do the same thing",
      ],
    },
    {
      id: "5x5x5",
      screen: "screen555",
      pdf: "guides/andy-klise-5x5x5-guide-v3.pdf",
      title: "5x5x5 Guide",
      subtitle: "Contains all last two edges cases with and w/o parity",
      bullets: [
        "This is a basic guide that provides algorithms for each of the last two edges cases",
        "This guide assumes that you know the 2 Pair method to make your edges as described in the 4x4x4 guide",
        "Contains a full notation guide",
        "Please Note - all algorithms are contained on a single line. Thus if there are two lines of algorithms, that means they are two different algorithms that do the same thing",
      ],
    },
  ],
  mega: [
    {
      id: "megaminx",
      screen: "screenMega",
      pdf: "guides/andy-klise-megaminx.pdf",
      title: "Megaminx Last Layer Guides",
      subtitle: "3 Different Last Layer Guides",
      bullets: [
        "I now I have three different guides for the Megaminx Last Layer as it has become my most popular guide",
        <>
          The best is{" "}
          <b>
            <Link to="guides/odder-megaminx.pdf">
              Odder's (Oscar Roth Andersen) Guide
            </Link>
          </b>
          . He is one of the best Megaminxers out there so you should{" "}
          <Link to="#promegaodd">check it out</Link>
        </>,
        <>
          There is the{" "}
          <Link to="guides/andy-klise-megaminx-simple.pdf">
            beginner's guide
          </Link>{" "}
          with just 10 algorithms. This is a good start and a good explanation
          to commutators
        </>,
        <>
          There is the{" "}
          <Link to="guides/andy-klise-megaminx-old.pdf">original</Link>, which I
          think is now badly outdated, it contains the 20 algorithm last layer
          solution. In my opinion, this guide shouldn't be used anymore, Odder's
          guide is much better
        </>,
        "Of course, you will have to figure out how to solve the rest of the cube. My recommendation is to learn 3x3x3 full F2L and then figure out how to solve the first layers of the megaminx by yourself, you will be glad you did",
      ],
    },
    {
      id: "square1",
      screen: "screenSquare1",
      pdf: "guides/andy-klise-square-1.pdf",
      title: "Square-1 Tutorial",
      subtitle: "A beginner's and an advanced guide",
      bullets: [
        "A 14 algorithm beginner's guide and a 31 algorithm advanced guide to the Square-1",
        "Contains full notation guide as well as a guide to help get the puzzle in a cube shape",
      ],
    },
    {
      id: "skewb",
      screen: "screenSkewb",
      pdf: "guides/andy-klise-skewb-beginner.pdf",
      title: "Skewb Tutorial",
      subtitle: "A beginner's guide",
      bullets: [
        "A 14 algorithm beginner's guide to the Skewb based on just 2 four move algs",
        <>
          Based on{" "}
          <Link to="http://sa967st.webs.com/myskewbmethod.htm">sa967st's</Link>{" "}
          (Sarah Strong's) guide
        </>,
        "Contains full notation guide",
      ],
    },
    {
      id: "pyraminx",
      screen: "screenPyraminx",
      pdf: "guides/andy-klise-pyraminx-keyhole.pdf",
      title: "Pyraminx Keyhole Method",
      subtitle: "A beginner's guide",
      bullets: [
        "A 17 algorithm beginner's guide to the Pyraminx based on just 2 four move algs",
        <>
          Based on <Link to="http://youtu.be/z_CvrT5NFWY">Erik Akkersdijk's</Link>{" "}
          video
        </>,
        "Contains full notation guide",
      ],
    },
    {
      id: "mastermorphix",
      screen: "screenMasterMorphix",
      pdf: "guides/andy-klise-mastermorphix.pdf",
      title: "Mastermorphix Guide",
      subtitle: "A beginner's guide",
      bullets: [
        <Link to="guides/andy-klise-mastermorphix.pdf">Click Here</Link>,
        "A simple set of algorithms for solving the last layer of the single color and 4-color mastermorphix",
      ],
    },
  ],
  bonusstuff: [
    {
      id: "bonus",
      title: "Bonus Material",
      subtitle: "Random Extra Stuff",
      bullets: [
        <b>QWERTY to Heise Keyboard Remapper (For Windows)</b>,
        <Link to="z-creations/qwerty-to-heise.zip">Click Here</Link>,
        "You can probably guess how this program works, but basically you just type an alg as if you were solving the cube on Ryan Heise's cubesim and the proper notation comes out. It even turns something like R R into R2 and adds spaces between each turn. You may wonder how your survived without it.",
        <b>Mental Date Calculation</b>,
        <Link to="z-creations/mentalcalculationofdate.pdf">Click Here</Link>,
        "A tutorial that allows you to quickly calculate the day of the week based on a given date",
        <b>Easier Pi Memorization</b>,
        <Link to="z-creations/pi.pdf">Click Here</Link>,
        "A printable copy of pi that has the numbers displayed in different ways to make memorization easier.",
        <b>How to Read Hanguel</b>,
        <Link to="z-creations/how-to-read-hangeul.pdf">Click Here</Link>,
        "A brief guide pronunciation guide for all the vowels and consonants in Hanguel (the language spoken in South Korea and probably the most ingenious and beautiful language out there)",
        <b>My Publications</b>,
        "A scientific journal article with me as the second author",
        <>
          The PDF file -{" "}
          <Link to="http://www.biostat.wisc.edu/~kbroman/publications/sinha_nuc1.pdf">
            Click Here
          </Link>
        </>,
        <>
          The Official Pubmed page -{" "}
          <Link to="http://www.ncbi.nlm.nih.gov/pubmed/17931883">
            Click Here
          </Link>
        </>,
        <b>About Me</b>,
        "I am a physician practicing in the US",
        <b>See below for some really random guides</b>,
      ],
      noScreen: true,
    },
    {
      id: "color-neutral-f2l",
      screen: "screen333cn",
      pdf: "guides/color-neutral-f2l.pdf",
      title: "All Color Neutral F2L Images",
      subtitle: "This guide is completely ridiculous",
      bullets: [
        "I wanted to see what all the F2L pairs looked like in every color combination and so I made this",
        "It is completely ridiculous and not all that useful, but maybe, just maybe it will help you become a little color neutral like Faz.",
      ],
    },
  ],
};

function TutorialScreen({ tutorial }) {
  if (tutorial.noScreen) return null;

  const [image, width, height] = screenMap[tutorial.screen];
  const imageUrl = `/images/screens/${image}`;
  const captions = tutorial.captions ?? [
    ["Click here", tutorial.pdf, " or on the image to download"],
  ];

  return (
    <div className="clear-none float-none mx-auto mb-6 w-full max-w-[370px] pt-[15px] md:float-left md:mr-[5px]">
      <a
        href={href(tutorial.pdf)}
        className="block bg-transparent hover:bg-transparent focus:bg-transparent"
      >
        <div
          className="mx-auto border-2 border-transparent bg-right-top bg-no-repeat text-center hover:border-[#2337d4]"
          style={{
            backgroundImage: `url("${imageUrl}")`,
            width,
            height,
            maxWidth: "100%",
          }}
        />
      </a>
      {captions.map(([label, to, rest, bold]) => (
        <p
          key={`${label}-${to}`}
          className="clear-both m-0 p-0 text-center text-[0.9em] italic text-[#444444]"
        >
          <Link to={to} strong={bold}>
            {label}
          </Link>
          {rest}
        </p>
      ))}
      {tutorial.extraCaptions?.map(([label, to, rest, bold]) => (
        <p
          key={`${label}-${to}`}
          className="clear-both m-0 p-0 text-center text-[0.9em] italic text-[#444444]"
        >
          <Link to={to} strong={bold}>
            {label}
          </Link>
          {rest}
        </p>
      ))}
    </div>
  );
}

function Tutorial({ tutorial, first }) {
  return (
    <article
      id={tutorial.id}
      className={[
        "relative clear-both block border-b border-[#dddddd] pb-5 pt-[15px]",
        first ? "pt-0" : "",
      ].join(" ")}
    >
      <TutorialScreen tutorial={tutorial} />
      <div className="min-h-[260px]">
        <h3 className="mb-[10px] mt-[15px] font-serif text-[32px] font-normal leading-[1.2em] text-[#117207] [text-shadow:0_1px_1px_#f0f0f0]">
          {tutorial.title}
        </h3>
        <h4 className="mb-[15px] mt-0 p-0 text-[1em] font-bold uppercase text-[#111111]">
          {tutorial.subtitle}
        </h4>
        <ul className="list-disc pl-10">
          {tutorial.bullets.map((item, index) => (
            <li key={index} className="mb-1">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <p className="clear-both m-0 p-0 text-center text-[0.9em] italic text-[#444444]">
        <Link to="#home">Back to home</Link>
      </p>
    </article>
  );
}

export default function GuideTabs({ activeTab }) {
  const tutorials = sections[activeTab] ?? sections.home ?? [];

  return (
    <section>
      {tutorials.map((tutorial, index) => (
        <Tutorial key={tutorial.id} tutorial={tutorial} first={index === 0} />
      ))}
    </section>
  );
}
