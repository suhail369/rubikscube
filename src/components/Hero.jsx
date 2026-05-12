import { useState } from "react";

const heroPieces = [
  {
    top: 100,
    left: 30,
    width: 60,
    height: 100,
    href: "/guides/andy-klise-3x3x3-speedcubing-guide-v4.pdf",
    src: "/images/imgheader-doodle-img/1.png",
    offsetTop: 50,
    offsetLeft: 10,
    fullWidth: 124,
    fullHeight: 182,
  },
  {
    top: 55,
    left: 107,
    width: 70,
    height: 115,
    href: "/guides/andy-klise-2x2x2-speedcubing-guide.pdf",
    src: "/images/imgheader-doodle-img/2.png",
    offsetTop: 30,
    offsetLeft: 46,
    fullWidth: 124,
    fullHeight: 182,
  },
  {
    top: 188,
    left: 115,
    width: 82,
    height: 69,
    href: "/guides/badmephistos-speedcubing-method-v2.pdf",
    src: "/images/imgheader-doodle-img/3.png",
    offsetTop: 10,
    offsetLeft: 36,
    fullWidth: 240,
    fullHeight: 110,
  },
  {
    top: 90,
    left: 198,
    width: 100,
    height: 62,
    href: "/guides/andy-klise-megaminx.pdf",
    src: "/images/imgheader-doodle-img/4.png",
    offsetTop: 43,
    offsetLeft: 73,
    fullWidth: 240,
    fullHeight: 110,
  },
  {
    top: 52,
    left: 315,
    width: 58,
    height: 90,
    href: "/guides/andy-klise-4x4x4-guide-v2.pdf",
    src: "/images/imgheader-doodle-img/5.png",
    offsetTop: 13,
    offsetLeft: 42,
    fullWidth: 189,
    fullHeight: 109,
  },
  {
    top: 167,
    left: 216,
    width: 90,
    height: 58,
    href: "/guides/andy-klise-3x3x3-oll-v3.pdf",
    src: "/images/imgheader-doodle-img/6.png",
    offsetTop: 0,
    offsetLeft: 13,
    fullWidth: 189,
    fullHeight: 109,
  },
  {
    top: 159,
    left: 325,
    width: 63,
    height: 93,
    href: "/guides/andy-klise-pll-recognition.pdf",
    src: "/images/imgheader-doodle-img/7.png",
    offsetTop: 37,
    offsetLeft: 9,
    fullWidth: 193,
    fullHeight: 130,
  },
  {
    top: 148,
    left: 406,
    width: 137,
    height: 74,
    href: "/guides/andy-klise-5x5x5-guide-v3.pdf",
    src: "/images/imgheader-doodle-img/8.png",
    offsetTop: 19,
    offsetLeft: 56,
    fullWidth: 193,
    fullHeight: 130,
  },
  {
    top: 69,
    left: 394,
    width: 75,
    height: 63,
    href: "/guides/andy-klise-2x2x2-cll.pdf",
    src: "/images/imgheader-doodle-img/9.png",
    offsetTop: 56,
    offsetLeft: 54,
    fullWidth: 173,
    fullHeight: 166,
  },
  {
    top: 30,
    left: 491,
    width: 62,
    height: 93,
    href: "/guides/andy-klise-square-1.pdf",
    src: "/images/imgheader-doodle-img/10.png",
    offsetTop: 30,
    offsetLeft: 37,
    fullWidth: 173,
    fullHeight: 166,
  },
  {
    top: 72,
    left: 576,
    width: 64,
    height: 107,
    href: "/guides/andy-klise-3x3x3-beginners-guide.pdf",
    src: "/images/imgheader-doodle-img/11.png",
    offsetTop: 40,
    offsetLeft: 50,
    fullWidth: 135,
    fullHeight: 170,
  },
];

export default function Hero() {
  const [active, setActive] = useState(null);

  return (
    <section className="mx-auto mb-20 h-[150px] w-[354px] max-w-full sm:h-[215px] sm:w-[510px] md:h-[280px] md:w-[680px]">
      <div className="relative h-[280px] w-[680px] origin-top-left scale-[0.52] sm:scale-75 md:scale-100">
        {heroPieces.map((piece, index) => {
          const open = active === index;
          const width = open ? piece.fullWidth : piece.width;
          const height = open ? piece.fullHeight : piece.height;

          return (
            <a
              key={piece.src}
              href={piece.href}
              aria-label="Download guide"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onBlur={() => setActive(null)}
              className="absolute overflow-hidden border border-[#2337d4] no-underline transition-all duration-150 hover:bg-transparent focus:bg-transparent"
              style={{
                top: piece.top,
                left: piece.left,
                width,
                height,
                marginTop: open ? -piece.offsetTop : 0,
                marginLeft: open ? -piece.offsetLeft : 0,
                zIndex: open ? 20 : 0,
              }}
            >
              <img
                src={piece.src}
                alt=""
                className="absolute border-0 transition-all duration-150"
                style={{
                  left: -piece.offsetLeft,
                  top: -piece.offsetTop,
                  marginLeft: open ? piece.offsetLeft : 0,
                  marginTop: open ? piece.offsetTop : 0,
                  width: piece.fullWidth,
                  height: piece.fullHeight,
                }}
              />
            </a>
          );
        })}
      </div>
    </section>
  );
}
