import { useEffect, useRef, useState } from "react";

export default function TheGirlInBlue() { const [password, setPassword] = useState(""); const [unlocked, setUnlocked] = useState(false); const [intro, setIntro] = useState(true); const [opened, setOpened] = useState(false); const [typedText, setTypedText] = useState(""); const [images, setImages] = useState([]); const [secret, setSecret] = useState(false);

const fullText = `Eighteen years ago, God allowed the world to meet a girl wrapped in gentleness, laughter, and quiet beauty. And somehow, through all the ordinary days, you became someone unforgettable.

You are the kind of person who makes people feel safe, seen, and loved — even without trying.

Thank you for the memories, the laughter, the dramatic moments, the deep talks, and the friendship that feels like home.

Today is not just your birthday. It is the beginning of another beautiful season of becoming.`;

// password const handleUnlock = () => { if (password.toLowerCase() === "blue18") { setUnlocked(true); setTimeout(() => setIntro(false), 2000); } };

// typing animation useEffect(() => { if (!opened) return; let i = 0; const interval = setInterval(() => { setTypedText(fullText.slice(0, i)); i++; if (i > fullText.length) clearInterval(interval); }, 35); return () => clearInterval(interval); }, [opened]);

// touch sparkles useEffect(() => { const handleMove = (e) => { const sparkle = document.createElement("div"); sparkle.className = "fixed w-2 h-2 bg-sky-200 rounded-full pointer-events-none animate-ping"; sparkle.style.left = e.clientX + "px"; sparkle.style.top = e.clientY + "px"; document.body.appendChild(sparkle); setTimeout(() => sparkle.remove(), 800); }; window.addEventListener("mousemove", handleMove); window.addEventListener("touchmove", handleMove); return () => { window.removeEventListener("mousemove", handleMove); window.removeEventListener("touchmove", handleMove); }; }, []);

// image upload const handleUpload = (e) => { const files = Array.from(e.target.files); const urls = files.map((f) => URL.createObjectURL(f)); setImages(urls); };

return ( <div className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-sky-100 text-white overflow-hidden font-serif relative">

{/* 🎬 Intro cinematic */}
  {intro && !unlocked && (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      <h1 className="text-4xl italic">The Girl in Blue</h1>
      <p className="text-sky-200 mt-4">A cinematic letter awaits…</p>
      <input
        className="mt-6 p-2 text-black rounded"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={handleUnlock}
        className="mt-4 px-4 py-2 bg-sky-300 text-black rounded-full"
      >
        Enter
      </button>
    </div>
  )}

  {/* 🌊 Main */}
  {unlocked && (
    <div>

      {/* 🎵 Music */}
      <iframe
        title="music"
        width="0"
        height="0"
        src="https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&loop=1"
        allow="autoplay"
      />

      {/* 🌸 petals */}
      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-sky-300 animate-bounce opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${3 + Math.random() * 5}s`
            }}
          >🌸</div>
        ))}
      </div>

      {/* 💌 open letter */}
      {!opened && (
        <div className="min-h-screen flex items-center justify-center">
          <button
            onClick={() => setOpened(true)}
            className="px-6 py-3 bg-sky-200 text-black rounded-full"
          >
            Open Letter 💌
          </button>
        </div>
      )}

      {/* 📖 content */}
      {opened && (
        <div>

          {/* hero */}
          <section className="min-h-screen flex flex-col justify-center items-center text-center">
            <h1 className="text-6xl italic">The Girl in Blue</h1>
            <p className="text-sky-100 mt-4">poetic cinematic letter</p>
          </section>

          {/* letter */}
          <section className="px-6 py-20 max-w-3xl mx-auto">
            <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-xl">
              <h2 className="text-2xl italic mb-4">Dear Friend,</h2>
              <p className="whitespace-pre-line leading-7">
                {typedText}
              </p>
            </div>
          </section>

          {/* upload */}
          <section className="px-6 py-20 text-center">
            <h2 className="text-3xl mb-4 italic">Memories</h2>
            <input type="file" multiple onChange={handleUpload} />
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              {images.map((img, i) => (
                <img key={i} src={img} className="rounded-xl" />
              ))}
            </div>
          </section>

          {/* faith */}
          <section className="px-6 py-20 text-center">
            <p className="italic">“She is clothed with strength and dignity.”</p>
          </section>

          {/* secret */}
          <section className="px-6 py-20 text-center">
            <button
              onClick={() => setSecret(true)}
              className="text-sky-200"
            >
              Reveal hidden message
            </button>

            {secret && (
              <p className="mt-6 italic">
                You are deeply loved more than you know 💙
              </p>
            )}
          </section>

          {/* end */}
          <section className="min-h-screen flex items-center justify-center text-center">
            <h2 className="text-4xl italic">
              To The Girl Who Bloomed In Blue
            </h2>
          </section>

        </div>
      )}

    </div>
  )}

</div>

); }
