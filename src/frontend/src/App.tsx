import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Gem, Heart, Loader2, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { useAddWish, useGetAllWishes } from "./hooks/useQueries";

// ─── Confetti ─────────────────────────────────────────────────────────────────
const CONFETTI_COLORS = [
  "#C8A24A",
  "#D9B867",
  "#D9A8A6",
  "#F6E9E6",
  "#B58B34",
  "#E8C5C2",
  "#D4AF37",
  "#F0D080",
  "#C9956A",
  "#E6B8A2",
];

function ConfettiPiece({ index }: { index: number }) {
  const left = `${(index * 4.7 + Math.sin(index) * 15 + 50) % 100}%`;
  const delay = `${(index * 0.37) % 6}s`;
  const duration = `${5 + (index % 5)}s`;
  const size = `${6 + (index % 8)}px`;
  const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
  const isCircle = index % 3 === 0;
  const swayDuration = `${2.5 + (index % 3)}s`;

  return (
    <div
      className="confetti-piece"
      style={{
        left,
        animationDuration: `${duration}, ${swayDuration}`,
        animationDelay: `${delay}, ${delay}`,
        width: size,
        height: isCircle ? size : `${Number.parseInt(size) * 0.4}px`,
        backgroundColor: color,
        borderRadius: isCircle ? "50%" : "2px",
        transform: `rotate(${index * 37}deg)`,
      }}
    />
  );
}

const CONFETTI_KEYS = [
  "c00",
  "c01",
  "c02",
  "c03",
  "c04",
  "c05",
  "c06",
  "c07",
  "c08",
  "c09",
  "c10",
  "c11",
  "c12",
  "c13",
  "c14",
  "c15",
  "c16",
  "c17",
  "c18",
  "c19",
  "c20",
  "c21",
  "c22",
  "c23",
  "c24",
  "c25",
  "c26",
  "c27",
  "c28",
  "c29",
];

function Confetti() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {CONFETTI_KEYS.map((key, i) => (
        <ConfettiPiece key={key} index={i} />
      ))}
    </div>
  );
}

// ─── Balloon ──────────────────────────────────────────────────────────────────
function Balloon({
  color,
  delay,
  left,
  size = 60,
}: {
  color: string;
  delay: string;
  left: string;
  size?: number;
}) {
  return (
    <div
      className="balloon absolute bottom-8 pointer-events-none select-none"
      style={{ left, animationDelay: delay }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size * 1.3}
        viewBox="0 0 60 78"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="30" cy="30" rx="22" ry="28" fill={color} opacity="0.9" />
        <ellipse cx="23" cy="20" rx="6" ry="8" fill="white" opacity="0.25" />
        <path
          d="M30 58 C28 62 32 66 30 70 C28 74 32 78 30 78"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
        />
        <polygon points="28,58 32,58 30,62" fill={color} opacity="0.7" />
      </svg>
    </div>
  );
}

// ─── Birthday Celebration ─────────────────────────────────────────────────────
const SPARKLE_ITEMS = [
  { id: "sp-blossom-left", emoji: "🌸", delay: 0 },
  { id: "sp-sparkle-left", emoji: "✨", delay: 0.3 },
  { id: "sp-heart-center", emoji: "💛", delay: 0.6 },
  { id: "sp-sparkle-right", emoji: "✨", delay: 0.9 },
  { id: "sp-blossom-right", emoji: "🌸", delay: 1.2 },
];

function BirthdayCelebration() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center gap-4"
    >
      <div className="celebration-text">
        <span className="text-4xl">🎉🎂🎊</span>
      </div>
      <div
        className="text-center px-8 py-5 rounded-3xl border-2"
        style={{
          background: "rgba(200, 162, 74, 0.15)",
          borderColor: "rgba(200, 162, 74, 0.5)",
          backdropFilter: "blur(8px)",
        }}
      >
        <p
          className="font-serif text-2xl font-bold"
          style={{ color: "#C8A24A" }}
        >
          IT&apos;S YOUR DAY! 🎉
        </p>
        <p
          className="font-sans text-sm mt-1"
          style={{ color: "#fff", opacity: 0.9 }}
        >
          Today is March 29th — the most magical day of the year!
        </p>
      </div>
      <div className="flex gap-3">
        {SPARKLE_ITEMS.map((item) => (
          <span
            key={item.id}
            className="text-2xl sparkle-icon"
            style={{ animationDelay: `${item.delay}s` }}
          >
            {item.emoji}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Home", id: "hero" },
  { label: "Memories", id: "memories" },
  { label: "Message", id: "message" },
  { label: "Wishes", id: "wishes" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "header-scrolled" : ""
      }`}
      style={{
        background: scrolled ? undefined : "rgba(243, 230, 218, 0.85)",
        backdropFilter: scrolled ? undefined : "blur(6px)",
      }}
    >
      <div className="max-w-[1100px] mx-auto px-6 py-4 flex items-center justify-between">
        <div
          className="font-serif font-bold text-xl"
          style={{ color: "#C8A24A" }}
        >
          Birthday Bliss ✨
        </div>

        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="font-sans text-sm font-medium transition-colors hover:text-gold"
              style={{ color: "#444" }}
              data-ocid={`nav.${item.id}.link`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => scrollTo("wishes")}
          className="btn-gold px-5 py-2.5 rounded-full text-sm font-semibold hidden md:block"
          data-ocid="header.leave_wish.button"
        >
          Leave a Wish 💌
        </button>

        <button
          type="button"
          onClick={() => scrollTo("wishes")}
          className="md:hidden btn-gold px-4 py-2 rounded-full text-xs font-semibold"
          data-ocid="header.mobile.leave_wish.button"
        >
          💌 Wish
        </button>
      </div>
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  const scrollToWishes = () => {
    document.getElementById("wishes")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url('/assets/generated/hero-bg.dim_1400x800.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(30, 15, 10, 0.45)" }}
      />
      <Confetti />

      <div className="absolute left-0 bottom-0 h-full flex flex-col justify-end gap-4 pb-8 pl-4 pointer-events-none hidden lg:flex">
        <Balloon color="#D9A8A6" delay="0s" left="2%" size={70} />
        <Balloon color="#C8A24A" delay="0.8s" left="6%" size={55} />
        <Balloon color="#F0C8C0" delay="1.6s" left="10%" size={65} />
      </div>
      <div className="absolute right-0 bottom-0 h-full flex flex-col justify-end gap-4 pb-8 pr-4 pointer-events-none hidden lg:flex">
        <Balloon color="#D9B867" delay="0.4s" left="88%" size={65} />
        <Balloon color="#D9A8A6" delay="1.2s" left="92%" size={75} />
        <Balloon color="#C8A24A" delay="2s" left="86%" size={50} />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p
            className="font-sans text-sm uppercase tracking-[0.25em] mb-4"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            A Special Day for a Special Soul
          </p>
          <h1
            className="font-serif font-bold uppercase tracking-widest mb-6 gold-shimmer-text"
            style={{ fontSize: "clamp(2.2rem, 6vw, 3.5rem)", lineHeight: 1.15 }}
          >
            Happy Birthday,
            <br />
            Hemali Parmar!
          </h1>
          <p
            className="font-sans text-lg"
            style={{
              color: "rgba(255,255,255,0.88)",
              maxWidth: "520px",
              margin: "0 auto 2.5rem",
            }}
          >
            Wishing the most incredible woman the most magical day 🎂
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-10"
        >
          <BirthdayCelebration />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <button
            type="button"
            onClick={scrollToWishes}
            className="btn-gold px-8 py-4 rounded-full text-base font-bold"
            data-ocid="hero.send_wish.button"
          >
            Send Her a Wish 💌
          </button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        aria-hidden="true"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-white/60" />
        </div>
      </motion.div>
    </section>
  );
}

// ─── Memories Section ─────────────────────────────────────────────────────────
const MEMORIES = [
  {
    id: "mem-bff",
    emoji: "💝",
    title: "Best Friends Forever",
    caption: "Through every season, we only grow closer",
  },
  {
    id: "mem-laugh",
    emoji: "😂",
    title: "Always Laughing",
    caption: "The kind of laughter that heals the soul",
  },
  {
    id: "mem-adventure",
    emoji: "🌍",
    title: "Adventures Together",
    caption: "Every road trip, every new horizon",
  },
  {
    id: "mem-gold",
    emoji: "✨",
    title: "Heart of Gold",
    caption: "A heart so pure, it lights up every room",
  },
  {
    id: "mem-sunshine",
    emoji: "☀️",
    title: "Sunshine & Smiles",
    caption: "You make every ordinary day extraordinary",
  },
  {
    id: "mem-queen",
    emoji: "👑",
    title: "Queen of the Day",
    caption: "Today and every day, you wear the crown",
  },
];

function MemoriesSection() {
  return (
    <section
      id="memories"
      className="py-20 px-6"
      style={{ background: "#FBF6F3" }}
    >
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p
            className="font-sans text-sm uppercase tracking-[0.2em] mb-3"
            style={{ color: "#C8A24A" }}
          >
            A Lifetime of Joy
          </p>
          <h2
            className="font-serif text-4xl font-bold"
            style={{ color: "#1F1F1F" }}
          >
            Our Golden Memories
          </h2>
          <div
            className="w-16 h-0.5 mx-auto mt-4"
            style={{ background: "linear-gradient(90deg, #B58B34, #D9B867)" }}
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MEMORIES.map((mem, i) => (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-hover rounded-2xl p-7 border text-center"
              style={{
                background: i % 2 === 0 ? "#FFFFFF" : "#FDF0EC",
                borderColor: "#E7D5D0",
                boxShadow: "0 2px 12px rgba(217, 168, 166, 0.15)",
              }}
              data-ocid={`memories.item.${i + 1}`}
            >
              <div
                className="text-5xl mb-4 sparkle-icon"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {mem.emoji}
              </div>
              <h3
                className="font-serif text-lg font-semibold mb-2"
                style={{ color: "#1F1F1F" }}
              >
                {mem.title}
              </h3>
              <p
                className="font-sans text-sm leading-relaxed"
                style={{ color: "#666" }}
              >
                {mem.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Message Section ──────────────────────────────────────────────────────────
function MessageSection() {
  return (
    <section
      id="message"
      className="py-20 px-6"
      style={{ background: "#F6E9E6" }}
    >
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="font-sans text-sm uppercase tracking-[0.2em] mb-3"
              style={{ color: "#C8A24A" }}
            >
              With All My Heart
            </p>
            <h2
              className="font-serif text-3xl lg:text-4xl font-bold mb-6"
              style={{ color: "#1F1F1F" }}
            >
              For My Dearest
              <br />
              <span style={{ color: "#C8A24A" }}>Hemali Parmar</span>
            </h2>
            <div
              className="space-y-4 font-sans text-base leading-relaxed"
              style={{ color: "#555" }}
            >
              <p>
                Hemali, words could never fully capture how extraordinary you
                are. From the moment you walk into a room, you bring with you a
                warmth and radiance that simply cannot be described — only felt.
              </p>
              <p>
                Your laughter is one of the most beautiful sounds in the world.
                It is genuine, infectious, and full of light. Your heart —
                endlessly generous, fiercely loyal — is a rare treasure that I
                am so grateful to call a part of my life.
              </p>
              <p>
                You have been my constant, my confidante, my partner in every
                adventure and every quiet moment. You make life richer just by
                being in it. On this special day, I want you to know: you are
                seen, you are cherished, and you are deeply, endlessly loved. 💛
              </p>
              <p
                className="font-serif italic text-lg"
                style={{ color: "#C8A24A" }}
              >
                &ldquo;May this year bring you everything your beautiful heart
                desires.&rdquo;
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{
                border: "4px solid #C8A24A",
                boxShadow:
                  "0 8px 50px rgba(217, 168, 166, 0.5), 0 0 0 8px rgba(200, 162, 74, 0.12)",
                maxWidth: "400px",
                width: "100%",
              }}
            >
              <img
                src="/assets/generated/hemali-portrait.dim_500x600.jpg"
                alt="Hemali Parmar — Portrait"
                className="w-full object-cover"
                style={{ aspectRatio: "5/6", display: "block" }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 py-4 text-center font-serif text-sm"
                style={{
                  background:
                    "linear-gradient(180deg, transparent, rgba(181, 139, 52, 0.85))",
                  color: "#fff",
                  letterSpacing: "0.08em",
                }}
              >
                ✨ The Birthday Queen ✨
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Feature Cards ────────────────────────────────────────────────────────────
const FEATURES = [
  {
    id: "radiant-heart",
    icon: Heart,
    title: "Radiant Heart",
    desc: "Hemali's warmth and compassion illuminate every corner of the world she touches. Her love is a lantern that never dims.",
  },
  {
    id: "joyful-spirit",
    icon: Sun,
    title: "Joyful Spirit",
    desc: "Her laughter is the kind that echoes long after she's left the room — a joy so genuine, it becomes contagious.",
  },
  {
    id: "timeless-bond",
    icon: Gem,
    title: "Timeless Bond",
    desc: "A friendship forged in golden moments and quiet understandings. Some connections transcend time — ours is one.",
  },
];

function FeatureCardsSection() {
  return (
    <section className="py-20 px-6" style={{ background: "#FBF6F3" }}>
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            className="font-serif text-4xl font-bold"
            style={{ color: "#1F1F1F" }}
          >
            Beautiful Soul
          </h2>
          <div
            className="w-16 h-0.5 mx-auto mt-4"
            style={{ background: "linear-gradient(90deg, #B58B34, #D9B867)" }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="card-hover rounded-2xl p-8 text-center border"
                style={{
                  background: "#FDF0EC",
                  borderColor: "#E7D5D0",
                  boxShadow: "0 2px 12px rgba(217, 168, 166, 0.15)",
                }}
                data-ocid={`features.item.${i + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{
                    background: "linear-gradient(135deg, #B58B34, #D9B867)",
                  }}
                >
                  <Icon size={24} color="white" strokeWidth={1.5} />
                </div>
                <h3
                  className="font-serif text-xl font-bold mb-3"
                  style={{ color: "#1F1F1F" }}
                >
                  {feat.title}
                </h3>
                <p
                  className="font-sans text-sm leading-relaxed"
                  style={{ color: "#666" }}
                >
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Wishes Section ───────────────────────────────────────────────────────────
function WishesSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { data: wishes, isLoading } = useGetAllWishes();
  const addWish = useAddWish();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    try {
      await addWish.mutateAsync({ name: name.trim(), message: message.trim() });
      toast.success("Your wish has been sent to Hemali! 🎉");
      setName("");
      setMessage("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const formatDate = (timestamp: bigint) => {
    const ms = Number(timestamp) / 1_000_000;
    return new Date(ms).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section
      id="wishes"
      className="py-20 px-6"
      style={{ background: "#F6E9E6" }}
    >
      <div className="max-w-[800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p
            className="font-sans text-sm uppercase tracking-[0.2em] mb-3"
            style={{ color: "#C8A24A" }}
          >
            Make Her Day
          </p>
          <h2
            className="font-serif text-4xl font-bold mb-4"
            style={{ color: "#1F1F1F" }}
          >
            Send Hemali Your Wishes 💛
          </h2>
          <p className="font-sans text-base" style={{ color: "#666" }}>
            Leave a heartfelt message for the birthday queen
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-8 border mb-12"
          style={{
            background: "#FFFFFF",
            borderColor: "#E7D5D0",
            boxShadow: "0 4px 24px rgba(200, 162, 74, 0.12)",
          }}
          data-ocid="wishes.form"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="wish-name"
                className="font-sans text-sm font-medium block mb-2"
                style={{ color: "#555" }}
              >
                Your Name
              </label>
              <Input
                id="wish-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                required
                style={{ fontFamily: "Figtree, sans-serif" }}
                data-ocid="wishes.name.input"
              />
            </div>
            <div>
              <label
                htmlFor="wish-message"
                className="font-sans text-sm font-medium block mb-2"
                style={{ color: "#555" }}
              >
                Your Birthday Message
              </label>
              <Textarea
                id="wish-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your heartfelt wish for Hemali..."
                required
                rows={4}
                className="resize-none"
                style={{ fontFamily: "Figtree, sans-serif" }}
                data-ocid="wishes.message.textarea"
              />
            </div>
            <button
              type="submit"
              disabled={addWish.isPending}
              className="btn-gold w-full py-3.5 rounded-xl text-base font-semibold flex items-center justify-center gap-2"
              data-ocid="wishes.submit.button"
            >
              {addWish.isPending ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Sending...
                </>
              ) : (
                <>Send Your Wish 💌</>
              )}
            </button>
          </div>
        </motion.form>

        {isLoading ? (
          <div className="text-center py-8" data-ocid="wishes.loading_state">
            <Loader2
              className="animate-spin mx-auto mb-3"
              style={{ color: "#C8A24A" }}
              size={32}
            />
            <p className="font-sans text-sm" style={{ color: "#888" }}>
              Loading wishes...
            </p>
          </div>
        ) : wishes && wishes.length > 0 ? (
          <div className="space-y-4" data-ocid="wishes.list">
            <h3
              className="font-serif text-2xl font-bold text-center mb-6"
              style={{ color: "#1F1F1F" }}
            >
              Wishes from the Heart ✨
            </h3>
            <AnimatePresence>
              {wishes.map((wish, i) => (
                <motion.div
                  key={`wish-${wish.name}-${String(wish.timestamp)}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-xl p-6 border"
                  style={{
                    background: i % 2 === 0 ? "#FFFFFF" : "#FDF0EC",
                    borderColor: "#E7D5D0",
                    boxShadow: "0 2px 8px rgba(200, 162, 74, 0.08)",
                  }}
                  data-ocid={`wishes.item.${i + 1}`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-serif font-bold text-white text-sm"
                      style={{
                        background: "linear-gradient(135deg, #B58B34, #D9B867)",
                      }}
                    >
                      {wish.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <p
                          className="font-serif font-semibold"
                          style={{ color: "#1F1F1F" }}
                        >
                          {wish.name}
                        </p>
                        <p
                          className="font-sans text-xs"
                          style={{ color: "#aaa" }}
                        >
                          {formatDate(wish.timestamp)}
                        </p>
                      </div>
                      <p
                        className="font-sans text-sm leading-relaxed"
                        style={{ color: "#555" }}
                      >
                        {wish.message}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-10" data-ocid="wishes.empty_state">
            <p className="text-4xl mb-3">💌</p>
            <p className="font-serif text-lg" style={{ color: "#888" }}>
              Be the first to leave a wish!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
const FOOTER_SECTIONS = ["Home", "Memories", "Message", "Wishes"];

function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);
  return (
    <footer style={{ background: "#F3E6DA", borderTop: "1px solid #E7D5D0" }}>
      <div className="max-w-[1100px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <h3
              className="font-serif text-xl font-bold mb-3"
              style={{ color: "#C8A24A" }}
            >
              Birthday Bliss ✨
            </h3>
            <p
              className="font-sans text-sm leading-relaxed"
              style={{ color: "#777" }}
            >
              A premium birthday celebration crafted with love and gold-dusted
              wishes for the most wonderful Hemali Parmar.
            </p>
          </div>
          <div className="md:text-center">
            <h4
              className="font-serif font-semibold mb-3"
              style={{ color: "#1F1F1F" }}
            >
              Sections
            </h4>
            <ul
              className="space-y-2 font-sans text-sm"
              style={{ color: "#777" }}
            >
              {FOOTER_SECTIONS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById(item.toLowerCase())
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="hover:text-gold transition-colors"
                    style={{ color: "#777" }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <h4
              className="font-serif font-semibold mb-3"
              style={{ color: "#1F1F1F" }}
            >
              Today&apos;s Wish
            </h4>
            <p
              className="font-serif italic text-sm leading-relaxed"
              style={{ color: "#888" }}
            >
              &ldquo;May every dream you hold in your heart bloom beautifully
              this year and always.&rdquo;
            </p>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 font-sans text-xs"
          style={{ borderTop: "1px solid #E7D5D0", color: "#aaa" }}
        >
          <p>Made with 💛 for Hemali Parmar — Birthday {year}</p>
          <p>
            © {year}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline transition-colors"
              style={{ color: "#C8A24A" }}
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Toaster position="top-center" richColors />
      <Header />
      <main>
        <HeroSection />
        <MemoriesSection />
        <MessageSection />
        <FeatureCardsSection />
        <WishesSection />
      </main>
      <Footer />
    </>
  );
}
