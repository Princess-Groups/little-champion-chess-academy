import bg1 from "@/assets/bg-chess-kings.jpg";
import bg2 from "@/assets/bg-chess-smoke.jpg";
import bg3 from "@/assets/bg-chess-king.jpg";
import bg4 from "@/assets/bg-chess-medal.jpg";
import bg5 from "@/assets/bg-chess-gukesh.jpg";
import bg6 from "@/assets/bg-chess-pragg.jpg";
import bg7 from "@/assets/bg-chess-magnus.jpg";

type FloatItem = {
  src: string;
  top: string;
  left?: string;
  right?: string;
  size: string;
  delay: string;
  duration: string;
  rotate: string;
};

const items: FloatItem[] = [
  { src: bg5, top: "8%", left: "2%", size: "w-32 h-32 md:w-44 md:h-44", delay: "0s", duration: "9s", rotate: "-6deg" },
  { src: bg6, top: "20%", right: "3%", size: "w-28 h-28 md:w-40 md:h-40", delay: "1.2s", duration: "11s", rotate: "5deg" },
  { src: bg7, top: "55%", left: "4%", size: "w-28 h-28 md:w-36 md:h-36", delay: "0.6s", duration: "10s", rotate: "8deg" },
  { src: bg1, top: "70%", right: "5%", size: "w-32 h-32 md:w-44 md:h-44", delay: "1.8s", duration: "12s", rotate: "-4deg" },
  { src: bg2, top: "38%", left: "45%", size: "w-24 h-24 md:w-32 md:h-32", delay: "0.9s", duration: "13s", rotate: "10deg" },
  { src: bg3, top: "85%", left: "35%", size: "w-24 h-24 md:w-32 md:h-32", delay: "2.4s", duration: "10s", rotate: "-9deg" },
  { src: bg4, top: "5%", left: "55%", size: "w-24 h-24 md:w-32 md:h-32", delay: "1.5s", duration: "11s", rotate: "6deg" },
];

const ChessBackdrop = () => {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {items.map((it, i) => (
        <div
          key={i}
          className={`absolute ${it.size} animate-float`}
          style={{
            top: it.top,
            left: it.left,
            right: it.right,
            animationDelay: it.delay,
            animationDuration: it.duration,
          }}
        >
          <img
            src={it.src}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover rounded-2xl shadow-2xl ring-1 ring-primary/30"
            style={{ transform: `rotate(${it.rotate})`, opacity: 0.55, filter: "blur(4px)" }}
          />
        </div>
      ))}
    </div>
  );
};

export default ChessBackdrop;
