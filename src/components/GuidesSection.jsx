const guideGroups = [
  {
    icon: "/images/333.png",
    title: "3x3x3 Guides",
    href: "#333",
    links: [
      ["Speedcubing Guide - F2L, OLL and PLL", "#333speedcubing"],
      ["Speedcubing Full OLL Addition", "#333oll"],
      ["Beginner's Guide", "#333beginners"],
      ["2-Sided PLL Recognition", "#333pllrec"],
      ["COLL Algorithms", "#333coll"],
      ["ELL Algorithms", "#333ell"],
      ["3x3x3 Blindfolded - M2 Old Pochmann", "#333blindfold-m2op"],
      ["3x3x3 Blindfolded - M2/3OP", "#333blindfold"],
    ],
  },
  {
    icon: "/images/222.png",
    title: "2x2x2 Guides",
    href: "#222",
    links: [
      ["Speedcubing Guide - Ortega", "#2x2x2"],
      ["CLL Algorithms", "#2x2x2cll"],
      ["EG1 Algorithms", "#222eg1"],
      ["First Layer Examples", "#222fl"],
      ["2x2x2 Blindfolded Guide", "#222bld"],
    ],
  },
  {
    icon: "/images/333.png",
    title: "3x3x3 Guides Made With the Pros",
    href: "#pro",
    links: [
      ["Feliks Zemdegs' Beginner's Guide", "#procubeskills"],
      ["Juan Pablo Huanqui's Megaminx Guide", "#promegajuan"],
      ["Pyraminx Algs of Drew Brads", "#prodrew"],
      ["badmephisto's Speedcubing Guide", "#promeph"],
      ["Christopher Olson's CLL Guide", "#procyocll"],
      ["Phillip Espinoza's COL Guide", "#procolphil"],
      ["Weston's OH Last Layer", "#proohwest"],
      ["Odder's Megaminx Last Layer", "#promegaodd"],
    ],
  },
  {
    icon: "/images/444.png",
    title: "Big Cubes",
    href: "#bigcubes",
    links: [
      ["4x4x4 Guide", "#4x4x4"],
      ["5x5x5 Guide", "#5x5x5"],
    ],
  },
  {
    icon: "/images/mega32.png",
    title: "Funky Cubes",
    href: "#mega",
    links: [
      ["Megaminx Last Layer", "#megaminx"],
      ["Square-1", "#square1"],
      ["Skewb", "#skewb"],
      ["Pyraminx", "#pyraminx"],
      ["Mastermorphix Last Layer", "#mastermorphix"],
    ],
  },
  {
    icon: "/images/star.jpg",
    title: "Bonus Material",
    href: "#bonus",
    links: [],
  },
];

const features = [
  "Each guide is designed to contain every algorithm you need to solve the cube, but assumes that you know the basics of how to link them all together.",
  "Each guide can be printed out on a single sheet of paper, so they are really easy to carry around.",
  "Each guide is in full eye-popping color.",
  "I made them with the goal of making the algorithms easy to memorize. To do this, I grouped similar algorithms together and have chosen related algorithms whenever possible (e.g. for the J permutation, I chose algorithms that were related for the first algorithm in the list, though a potentially faster one is still listed).",
  "You don't need to read English to understand each guide because there are very few words and the words aren't really necessary anyway.",
];

function TextLink({ href, children, strong = false }) {
  return (
    <a
      href={href}
      className={[
        "px-0.5 py-0.5 text-[#2337d4] transition-all duration-300 visited:text-[#2337d4]",
        "hover:bg-[rgba(255,127,0,0.8)] hover:text-white hover:no-underline focus:bg-[rgba(255,127,0,0.8)] focus:text-white",
        strong ? "text-[130%] font-bold no-underline" : "",
      ].join(" ")}
    >
      {children}
    </a>
  );
}

export default function GuidesSection() {
  return (
    <>
      <section className="grid gap-8 md:grid-cols-[50%_49%] md:gap-0">
        <div className="m-0 block p-0">
          <h2 className="mb-4 text-center font-normal uppercase">The Guides</h2>
          <ul className="list-none pl-10">
            {guideGroups.map((group) => (
              <li key={group.title} className="relative mb-[5px]">
                <img
                  src={group.icon}
                  alt=""
                  className="absolute -left-[42px] top-0 block h-8 w-8"
                />
                <TextLink href={group.href} strong>
                  {group.title}
                </TextLink>
                {group.links.length > 0 && (
                  <ul className="mb-[5px] list-none pl-5">
                    {group.links.map(([label, href]) => (
                      <li key={label} className="mb-0 pb-0">
                        <TextLink href={href}>{label}</TextLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <p>See other tabs for screenshots and full descriptions.</p>
        </div>

        <div className="m-0 block p-0">
          <h2 className="mb-4 text-center font-normal uppercase">Features</h2>
          <ul className="list-disc pl-10">
            {features.map((feature) => (
              <li key={feature} className="mb-1">
                {feature}
              </li>
            ))}
          </ul>

          <div>
            <br />
            <p className="pl-10">
              <span className="float-left px-[3px] text-[70px] leading-[0.9]">
                I
              </span>
              n order to master the Rubik's cube you've got to memorize a lot
              of stuff. Currently, there are a ton of web and video tutorials
              out there on the web, but very few of them offer a{" "}
              <i>printable version</i> of their information. So I made it my
              mission to compile all the best information from various tutorials
              on easy to read PDF files so you can print them out, write on
              them, get them dirty, tear them to pieces in frustration, carry
              them around, and even laminate them (if you've never laminated
              something, I definitely suggest it... often an uncontrollable urge
              to laminate more things follows).
            </p>
          </div>
        </div>
      </section>

      <section className="clear-both block pt-[10px]">
        <p>
          If you would like to provide some feedback please visit{" "}
          <TextLink href="http://www.speedsolving.com/forum/showthread.php?t=11343">
            this
          </TextLink>{" "}
          forum thread on speedsolving.com.
        </p>
      </section>
    </>
  );
}
