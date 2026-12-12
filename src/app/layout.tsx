import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// Identidade FORJA: IBM Plex — tipografia de engenharia (IBM/Bauhaus),
// nada de fonte-default-de-template (Geist/Inter).
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = { themeColor: "#0a0e14" };

export const metadata: Metadata = {
  title: "AgentForge — Open-source AI agent platform",
  description:
    "Build your own Jarvis. Connect free APIs, talk by voice, use skills with /commands. Open source on GitHub.",
  keywords: ["Jarvis", "AI agent", "personal assistant", "OpenRouter", "Next.js", "open source"],
  authors: [{ name: "AgentForge" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "AgentForge — Open-source AI agent platform",
    description: "Build your own Jarvis. Open source, free, with skills and tools.",
    url: "https://agentforge-blue-zeta.vercel.app",
    siteName: "AgentForge",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${plexSans.variable} ${plexMono.variable} antialiased bg-background text-foreground`}
      >
        <script dangerouslySetInnerHTML={{ __html: '\n/* Entrance animations wait for the first painted frame (see layout script):\n   the initial state only exists when JS is running, and the choreography\n   starts after paint instead of finishing during load/hydration. */\n(function(){try{var d=document.documentElement;d.classList.add(\'anim-pending\');\n var go=function(){d.classList.add(\'anim-ready\')};\n requestAnimationFrame(function(){requestAnimationFrame(go)});setTimeout(go,1500);\n}catch(e){}})();\n\n/* Universal soft UI sounds (WebAudio, no files): pentatonic sine/triangle\n   notes with a gentle envelope + quiet echo. Silent until first interaction.\n   Toggle button bottom-right; preference in localStorage. */\n(function(){try{\n if(window.__lukeSound)return;window.__lukeSound=1;\n var HOVER=true,BOTTOM=16;\n var on=true;try{on=localStorage.getItem(\'luke-sound\')!==\'off\'}catch(e){}\n var ctx=null,master=null,lastHover=0,step=0;\n var SCALE=[523.25,587.33,659.25,783.99,880.00];\n function audio(){if(ctx)return ctx;var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;\n  ctx=new AC();var comp=ctx.createDynamicsCompressor();comp.threshold.value=-24;comp.ratio.value=6;comp.connect(ctx.destination);\n  master=ctx.createGain();master.gain.value=0.5;\n  var lp=ctx.createBiquadFilter();lp.type=\'lowpass\';lp.frequency.value=2600;lp.Q.value=0.4;\n  master.connect(lp);lp.connect(comp);\n  var delay=ctx.createDelay(1);delay.delayTime.value=0.19;var fb=ctx.createGain();fb.gain.value=0.22;\n  var wet=ctx.createGain();wet.gain.value=0.16;var dlp=ctx.createBiquadFilter();dlp.type=\'lowpass\';dlp.frequency.value=1800;\n  master.connect(delay);delay.connect(dlp);dlp.connect(fb);fb.connect(delay);dlp.connect(wet);wet.connect(comp);\n  return ctx}\n function note(freq,vol,dur,when,type){if(!on)return;var c=audio();if(!c)return;if(c.state===\'suspended\')c.resume();\n  var t=c.currentTime+(when||0);var o=c.createOscillator();o.type=type||\'sine\';o.frequency.value=freq;\n  var o2=c.createOscillator();o2.type=\'triangle\';o2.frequency.value=freq*2;\n  var g=c.createGain(),g2=c.createGain();g2.gain.value=0.18;\n  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.012);\n  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);\n  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(master);o.start(t);o2.start(t);o.stop(t+dur+0.05);o2.stop(t+dur+0.05)}\n function hoverNote(){var now=performance.now();if(now-lastHover<110)return;lastHover=now;\n  note(SCALE[step++%SCALE.length],0.028,0.32,0,\'sine\')}\n function clickNote(rich){if(rich){note(523.25,0.07,0.55,0);note(659.25,0.07,0.6,0.07);note(783.99,0.08,0.8,0.14)}\n  else note(SCALE[(step++)%SCALE.length],0.055,0.42,0)}\n var SEL=\'button,a,[role="button"],input[type="submit"],select,summary\';\n function target(e){return e.target&&e.target.closest?e.target.closest(SEL):null}\n if(HOVER&&window.matchMedia(\'(hover:hover) and (pointer:fine)\').matches){\n  document.addEventListener(\'pointerover\',function(e){if(target(e))hoverNote()},{passive:true})}\n document.addEventListener(\'pointerdown\',function(e){var el=target(e);if(!el||el.id===\'luke-sound-toggle\')return;\n  var rich=el.type===\'submit\'||/primary|cta|principal|glow/.test(el.className&&el.className.toString?el.className.toString():\'\');\n  clickNote(rich)},{passive:true});\n function mount(){if(document.getElementById(\'luke-sound-toggle\'))return;\n  var b=document.createElement(\'button\');b.id=\'luke-sound-toggle\';b.type=\'button\';\n  b.setAttribute(\'aria-label\',\'Ativar ou desativar sons da interface\');\n  b.title=\'Sons da interface\';\n  b.style.cssText=\'position:fixed;right:14px;bottom:\'+BOTTOM+\'px;z-index:9999;width:44px;height:44px;min-width:44px;aspect-ratio:1;flex:none;border-radius:999px;border:1px solid rgba(127,127,127,.45);background:rgba(20,24,32,.72);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(8px);box-shadow:0 6px 20px rgba(0,0,0,.28);padding:0\';\n  function draw(){b.setAttribute(\'aria-pressed\',on?\'true\':\'false\');\n   b.innerHTML=\'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;aspect-ratio:1" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/>\'+(on?\'<path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/>\':\'<path d="m16 9 6 6M22 9l-6 6"/>\')+\'</svg>\';\n   b.style.opacity=on?\'1\':\'0.65\'}\n  b.addEventListener(\'click\',function(){on=!on;try{localStorage.setItem(\'luke-sound\',on?\'on\':\'off\')}catch(e){}draw();if(on)clickNote(true)});\n  draw();document.body.appendChild(b)}\n if(document.body)mount();else document.addEventListener(\'DOMContentLoaded\',mount);\n}catch(e){}})();\n' }} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
