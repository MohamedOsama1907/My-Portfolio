import { useState, useRef, useEffect, type FormEvent } from "react";
import { Terminal, Trash2, Sparkles, CornerDownLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

type HistoryItem = {
  command: string;
  output: string | React.ReactNode;
  time: string;
};

export default function DeveloperTerminal() {
  const { i18n } = useTranslation();
  const isArabic = i18n.resolvedLanguage === "ar";

  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>(() => [
    {
      command: "welcome",
      output: isArabic
        ? "أهلاً بك في الطرفية التفاعلية لمحمد أسامة. اكتب 'help' أو انقر على الأوامر السريعة أدناه."
        : "Welcome to Mohamed Osama's interactive terminal. Type 'help' or click quick commands below to explore.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTo({
        top: terminalBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    if (cmd === "clear" || cmd === "cls") {
      setHistory([]);
      setInputVal("");
      return;
    }

    let output: React.ReactNode;

    switch (cmd) {
      case "whoami":
        output = (
          <div className="space-y-1.5 text-xs sm:text-sm">
            <p className="font-semibold text-emerald-600 dark:text-emerald-400">
              {isArabic ? "محمد أسامة" : "Mohamed Osama"}
            </p>
            <p className="text-neutral-700 dark:text-neutral-300">
              {isArabic
                ? "مطور واجهات أمامية ومهندس برمجيات متخصص في React.js و Next.js و TypeScript. مقيم في القاهرة، مصر. خريج هندسة النظم والحاسبات بجامعة الأزهر."
                : "Front-End Developer & Software Engineer specializing in React.js, Next.js, and TypeScript. Based in Cairo, Egypt. Systems & Computer Engineering student at Al-Azhar University."}
            </p>
            <p className="text-neutral-500 dark:text-neutral-400">
              {isArabic ? "الحالة: متاح للعمل الحر والفرص الوظيفية." : "Status: Available for work & freelance projects."}
            </p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-2 text-xs sm:text-sm">
            <p className="font-semibold text-amber-600 dark:text-amber-400">
              {isArabic ? "المهارات والتقنيات الأساسية:" : "Core Technical Stack:"}
            </p>
            <div className="grid grid-cols-2 gap-2 text-neutral-700 dark:text-neutral-300 sm:grid-cols-3">
              <div>
                <span className="text-neutral-500">• Core:</span> React 19, Next.js 15, TypeScript, JavaScript (ES6+)
              </div>
              <div>
                <span className="text-neutral-500">• Styling:</span> Tailwind CSS, CSS3, Bootstrap, Sass
              </div>
              <div>
                <span className="text-neutral-500">• State/Data:</span> Redux Toolkit, TanStack Query, Axios, Zod
              </div>
              <div>
                <span className="text-neutral-500">• Animation:</span> GSAP, ScrollTrigger, Embla
              </div>
              <div>
                <span className="text-neutral-500">• Tools:</span> Git, GitHub, Vite, Postman
              </div>
            </div>
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-2 text-xs sm:text-sm">
            <p className="font-semibold text-sky-600 dark:text-sky-400">
              {isArabic ? "أبرز المشاريع المطورة:" : "Featured Live Projects:"}
            </p>
            <ul className="space-y-1.5 text-neutral-700 dark:text-neutral-300">
              <li>
                <span className="font-semibold text-neutral-900 dark:text-white">FreshCart:</span> Next.js e-commerce application with full cart, wishlist, and cash checkout.{" "}
                <a
                  href="https://fresh-cart-e-commerce-rho.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-600 dark:text-sky-400 underline hover:text-sky-700 dark:hover:text-sky-300"
                >
                  [Demo]
                </a>
              </li>
              <li>
                <span className="font-semibold text-neutral-900 dark:text-white">CineVerse:</span> Interactive movie and streaming hub with REST API integration.{" "}
                <a
                  href="https://shaheed-app.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-600 dark:text-sky-400 underline hover:text-sky-700 dark:hover:text-sky-300"
                >
                  [Demo]
                </a>
              </li>
              <li>
                <span className="font-semibold text-neutral-900 dark:text-white">VoiceGuard AI:</span> Modern web interface for AI voice protection.{" "}
                <a
                  href="https://voiceguardal.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-600 dark:text-sky-400 underline hover:text-sky-700 dark:hover:text-sky-300"
                >
                  [Demo]
                </a>
              </li>
              <li>
                <span className="font-semibold text-neutral-900 dark:text-white">Social App:</span> Real-time social interaction web platform.{" "}
                <a
                  href="https://social-media-space.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-600 dark:text-sky-400 underline hover:text-sky-700 dark:hover:text-sky-300"
                >
                  [Demo]
                </a>
              </li>
            </ul>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="space-y-1.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
            <p className="font-semibold text-emerald-600 dark:text-emerald-400">
              {isArabic ? "طرق التواصل المباشر:" : "Direct Contact Channels:"}
            </p>
            <p>
              • Email:{" "}
              <a href="mailto:mohamedosama0110054@gmail.com" className="text-sky-600 dark:text-sky-400 underline">
                mohamedosama0110054@gmail.com
              </a>
            </p>
            <p>
              • WhatsApp:{" "}
              <a href="https://wa.me/201113203572" target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 underline">
                +20 111 320 3572
              </a>
            </p>
            <p>
              • GitHub:{" "}
              <a href="https://github.com/MohamedOsama1907" target="_blank" rel="noreferrer" className="text-neutral-900 dark:text-white underline font-semibold">
                github.com/MohamedOsama1907
              </a>
            </p>
          </div>
        );
        break;

      case "help":
        output = (
          <div className="space-y-1 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
            <p className="font-semibold text-amber-600 dark:text-amber-400">{isArabic ? "الأوامر المتاحة:" : "Available commands:"}</p>
            <p><span className="text-neutral-900 dark:text-white font-mono font-semibold">whoami</span> — {isArabic ? "نبذة عن محمد أسامة" : "Professional bio & background"}</p>
            <p><span className="text-neutral-900 dark:text-white font-mono font-semibold">skills</span> — {isArabic ? "قائمة المهارات والتقنيات" : "Core tech stack & competencies"}</p>
            <p><span className="text-neutral-900 dark:text-white font-mono font-semibold">projects</span> — {isArabic ? "أبرز المشاريع وروابط المعاينة" : "Featured projects with live demos"}</p>
            <p><span className="text-neutral-900 dark:text-white font-mono font-semibold">contact</span> — {isArabic ? "معلومات التواصل والشبكات" : "Email, WhatsApp, and social profiles"}</p>
            <p><span className="text-neutral-900 dark:text-white font-mono font-semibold">clear</span> — {isArabic ? "مسح شاشة الطرفية" : "Clear the terminal window"}</p>
          </div>
        );
        break;

      default:
        output = (
          <p className="text-xs sm:text-sm text-rose-600 dark:text-rose-400">
            {isArabic
              ? `أمر غير معروف: '${cmd}'. اكتب 'help' لعرض الأوامر المتاحة.`
              : `Command not found: '${cmd}'. Type 'help' to see available commands.`}
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: rawCmd, output, time }]);
    setInputVal("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  const quickCommands = ["whoami", "skills", "projects", "contact", "clear"];

  return (
    <div
      data-lenis-prevent
      className="w-full rounded-[22px] border border-neutral-200 dark:border-neutral-800 bg-[#f8f9fa] dark:bg-[#0f0f11] text-neutral-800 dark:text-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)] overflow-hidden transition-all duration-300"
    >
      {/* Terminal Title Bar */}
      <div
        dir="ltr"
        className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 bg-[#eceef0] dark:bg-[#161618] px-4 py-3"
      >
        <div className="flex items-center gap-2">
          <div className="size-3 rounded-full bg-[#ff5f56]" />
          <div className="size-3 rounded-full bg-[#ffbd2e]" />
          <div className="size-3 rounded-full bg-[#27c93f]" />
        </div>

        <div className="flex items-center gap-2 font-geist-mono text-xs text-neutral-600 dark:text-neutral-400">
          <Terminal className="size-3.5 text-neutral-500 dark:text-neutral-400" />
          <span>mohamed@portfolio: ~</span>
        </div>

        <button
          type="button"
          onClick={() => setHistory([])}
          aria-label={isArabic ? "مسح الطرفية" : "Clear terminal"}
          className="rounded p-1 text-neutral-400 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-white transition-colors"
        >
          <Trash2 className="size-3.5" />
        </button>
      </div>

      {/* Terminal Body */}
      <div
        ref={terminalBodyRef}
        data-lenis-prevent
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        className="max-h-[340px] min-h-[220px] overflow-y-auto p-4 sm:p-5 font-geist-mono text-xs sm:text-sm custom-scrollbar bg-[#f8f9fa] dark:bg-[#0f0f11]"
      >
        {history.map((item, idx) => (
          <div key={idx} className="mb-3 space-y-1">
            <div dir="ltr" className="flex items-center gap-2 text-neutral-500 dark:text-neutral-400">
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">➜</span>
              <span className="text-sky-600 dark:text-sky-300">~</span>
              <span className="text-neutral-900 dark:text-white font-semibold">{item.command}</span>
              <span className="ms-auto text-[10px] text-neutral-400 dark:text-neutral-600">{item.time}</span>
            </div>
            <div className={`ps-4 pt-0.5 text-neutral-800 dark:text-neutral-300 ${isArabic ? "text-right" : "text-left"}`}>{item.output}</div>
          </div>
        ))}
      </div>

      {/* Quick Command Suggestion Chips */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-neutral-200 dark:border-neutral-800/80 bg-[#f1f3f5] dark:bg-[#141416] px-4 py-2.5">
        <span className="text-[11px] font-geist-mono text-neutral-500 dark:text-neutral-400 flex items-center gap-1 me-1">
          <Sparkles className="size-3 text-amber-500 dark:text-amber-400" />
          {isArabic ? "أوامر سريعة:" : "Quick actions:"}
        </span>
        {quickCommands.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="rounded-lg border border-neutral-300 bg-white px-2.5 py-1 font-geist-mono text-xs text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-700/60 dark:bg-[#1c1c20] dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:bg-[#25252b] dark:hover:text-white transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Input Form */}
      <form
        onSubmit={handleSubmit}
        dir="ltr"
        className="flex items-center gap-2.5 border-t border-neutral-200 dark:border-neutral-800 bg-[#eaedf0] dark:bg-[#121214] px-4 py-3"
      >
        <span className="text-emerald-600 dark:text-emerald-400 font-bold font-geist-mono">➜</span>
        <span className="text-sky-600 dark:text-sky-300 font-geist-mono">~</span>
        <div className="relative flex-1 flex items-center">
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={isArabic ? "اكتب أمراً هنا (whoami, skills, projects, contact)..." : "Type a command (whoami, skills, projects, contact)..."}
            dir={isArabic && !inputVal ? "rtl" : "ltr"}
            className="w-full rounded-lg border border-neutral-300/90 bg-white px-3 py-1.5 font-geist-mono text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-400/20 dark:border-neutral-700/80 dark:bg-[#18181c] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-neutral-500 dark:focus:ring-white/20 transition-all"
          />
        </div>
        <button
          type="submit"
          aria-label={isArabic ? "إرسال الأمر" : "Run command"}
          className="flex items-center gap-1 rounded-lg border border-neutral-300/80 bg-white px-2.5 py-1.5 text-xs text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 dark:border-transparent dark:bg-white/10 dark:text-white dark:hover:bg-white/20 transition-colors"
        >
          <CornerDownLeft className="size-3.5" />
        </button>
      </form>
    </div>
  );
}
