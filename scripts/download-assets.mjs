import { mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { spawn } from "node:child_process";

const root = "https://www.kungfoomanchu.com/";

const assets = [
  "favicon.ico",
  "images/222.png",
  "images/333.png",
  "images/444.png",
  "images/bg.gif",
  "images/buyer.jpg",
  "images/header2k10.jpg",
  "images/mega32.png",
  "images/shadow_content.png",
  "images/star.jpg",
  "images/imgheader-doodle-img/1.png",
  "images/imgheader-doodle-img/2.png",
  "images/imgheader-doodle-img/3.png",
  "images/imgheader-doodle-img/4.png",
  "images/imgheader-doodle-img/5.png",
  "images/imgheader-doodle-img/6.png",
  "images/imgheader-doodle-img/7.png",
  "images/imgheader-doodle-img/8.png",
  "images/imgheader-doodle-img/9.png",
  "images/imgheader-doodle-img/10.png",
  "images/imgheader-doodle-img/11.png",
  "images/screens/222!.png",
  "images/screens/222bld!.png",
  "images/screens/222cll!.png",
  "images/screens/222cyocll.png",
  "images/screens/222eg1!.png",
  "images/screens/222fl!.png",
  "images/screens/333beg!.png",
  "images/screens/333bli-2!.png",
  "images/screens/333bli-m2op!.png",
  "images/screens/333cn-f2l!.png",
  "images/screens/333coll!.png",
  "images/screens/333colphil!.png",
  "images/screens/333ell!.png",
  "images/screens/333ohwest!.png",
  "images/screens/333petrus!.png",
  "images/screens/333pllrec!.png",
  "images/screens/333sin!.png",
  "images/screens/444!.png",
  "images/screens/555!.png",
  "images/screens/cubeskills.png",
  "images/screens/gqTimer-graph!.png",
  "images/screens/gqTimer-login!.png",
  "images/screens/gqTimer-new2!.png",
  "images/screens/k4!.png",
  "images/screens/mastermorphix!.png",
  "images/screens/mega!.png",
  "images/screens/mega-juan.png",
  "images/screens/megaodd.png",
  "images/screens/oll!.png",
  "images/screens/pyraminx!.png",
  "images/screens/pyraminx-drew.png",
  "images/screens/skewb!.png",
  "images/screens/square1!.png",
  "guides/2x2x2-eg1.pdf",
  "guides/2x2x2-eg2.pdf",
  "guides/andy-klise-2x2x2-bld-practice.pdf",
  "guides/andy-klise-2x2x2-cll.pdf",
  "guides/andy-klise-2x2x2-speedcubing-guide-cll.pdf",
  "guides/andy-klise-2x2x2-speedcubing-guide-extended.pdf",
  "guides/andy-klise-2x2x2-speedcubing-guide.pdf",
  "guides/andy-klise-3op-m2-algs.pdf",
  "guides/andy-klise-3op-m2-practice-solves.pdf",
  "guides/andy-klise-3x3x3-beginners-guide-2-page.pdf",
  "guides/andy-klise-3x3x3-beginners-guide.pdf",
  "guides/andy-klise-3x3x3-oll-new.pdf",
  "guides/andy-klise-3x3x3-oll-v3.pdf",
  "guides/andy-klise-3x3x3-speedcubing-guide-v4-lefty.pdf",
  "guides/andy-klise-3x3x3-speedcubing-guide-v4.pdf",
  "guides/andy-klise-4x4x4-guide-v2.pdf",
  "guides/andy-klise-4x4x4-guide.pdf",
  "guides/andy-klise-5x5x5-guide-v3.pdf",
  "guides/andy-klise-m2-oldpoch.pdf",
  "guides/andy-klise-mastermorphix.pdf",
  "guides/andy-klise-megaminx-old.pdf",
  "guides/andy-klise-megaminx-simple.pdf",
  "guides/andy-klise-megaminx.pdf",
  "guides/andy-klise-pll-recognition.pdf",
  "guides/andy-klise-pyraminx-keyhole.pdf",
  "guides/andy-klise-skewb-beginner.pdf",
  "guides/andy-klise-square-1.pdf",
  "guides/badmephistos-speedcubing-method-v2.pdf",
  "guides/brooks-klise-2x2x2-fl.pdf",
  "guides/coll.pdf",
  "guides/color-neutral-f2l.pdf",
  "guides/cyotheking-2x2x2.pdf",
  "guides/drew-brads-pyraminx.pdf",
  "guides/ell.pdf",
  "guides/juan-pablo-huanqui-megaminx.pdf",
  "guides/k4.pdf",
  "guides/odder-megaminx.pdf",
  "guides/petrus.pdf",
  "guides/phillip-espinoza-&-friends-col.pdf",
  "guides/phillip-espinoza-col.pdf",
  "guides/the-cubeskills-beginners-method-for-solving-the-rubiks-cube.pdf",
  "guides/weston-3x3x3-oh.pdf",
  "z-creations/heise-cheater.exe",
  "z-creations/how-to-read-hangeul.pdf",
  "z-creations/mentalcalculationofdate.pdf",
  "z-creations/pi.pdf",
  "z-creations/qwerty-to-heise.zip",
];

function curl(url, output) {
  return new Promise((resolve, reject) => {
    const child = spawn("curl", ["-fL", "--retry", "2", "--output", output, url], {
      stdio: "inherit",
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`curl failed for ${url} with exit code ${code}`));
    });
  });
}

const failures = [];

for (const asset of assets) {
  const output = join("public", asset);
  await mkdir(dirname(output), { recursive: true });
  try {
    await curl(new URL(asset, root).href, output);
  } catch (error) {
    failures.push(asset);
    console.warn(error.message);
  }
}

console.log(`Processed ${assets.length} assets into public/.`);
if (failures.length > 0) {
  console.warn(`Missing on source server: ${failures.join(", ")}`);
}
