"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Wifi,
  Car,
  UtensilsCrossed,
  TreePine,
  Sun,
  Waves,
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  ChevronDown,
  Menu,
  X,
  Instagram,
  Facebook,
  Heart,
  Bike,
  Baby,
  Dog,
} from "lucide-react";
import { useState } from "react";

/* ───── animation helpers ───── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ───── data ───── */
const rooms = [
  {
    name: "Levendula Szoba",
    desc: "Romantikus kétágyas szoba erkéllyel és kilátással a kertre. Ideális pároknak.",
    price: "18 000",
    size: "28 m²",
    guests: "2 fő",
    color: "from-sage/20 to-sage-light/10",
    accent: "bg-sage",
  },
  {
    name: "Tölgyfa Apartman",
    desc: "Tágas apartman külön hálószobával, nappalival és kis konyhával. Családok kedvence.",
    price: "28 000",
    size: "45 m²",
    guests: "4 fő",
    color: "from-walnut/10 to-wheat/20",
    accent: "bg-walnut",
  },
  {
    name: "Napsugár Szoba",
    desc: "Világos, déli fekvésű szoba francia ággyal és panorámás fürdőszobával.",
    price: "22 000",
    size: "32 m²",
    guests: "2 fő",
    color: "from-gold/15 to-gold-light/10",
    accent: "bg-gold",
  },
];

const amenities = [
  { icon: Wifi, label: "Ingyenes WiFi", desc: "Nagysebességű internet" },
  { icon: Car, label: "Ingyenes parkolás", desc: "Zárt udvarban" },
  { icon: UtensilsCrossed, label: "Házi reggeli", desc: "Friss, helyi alapanyagok" },
  { icon: TreePine, label: "Kert & Terasz", desc: "1200 m² zöld udvar" },
  { icon: Sun, label: "Napozóterasz", desc: "Nyugágyakkal" },
  { icon: Waves, label: "Balaton 300m", desc: "Gyalog a strandhoz" },
  { icon: Bike, label: "Kerékpárkölcsönzés", desc: "Túraútvonalak" },
  { icon: Baby, label: "Gyerekbarát", desc: "Játszótér a kertben" },
  { icon: Dog, label: "Kisállatbarát", desc: "Kutyák is jöhetnek" },
];

const reviews = [
  {
    name: "Kovács Judit",
    text: "Csodálatos hely! A reggeli fantasztikus volt, a házigazdák kedvesek és figyelmesek. Biztosan visszatérünk!",
    rating: 5,
    date: "2024. augusztus",
  },
  {
    name: "Nagy Péter",
    text: "Gyönyörű környezet, tiszta szobák, tökéletes pihenés. A kert egyszerűen mesés, a gyerekek imádták.",
    rating: 5,
    date: "2024. július",
  },
  {
    name: "Tóth Anna",
    text: "Harmadszor voltunk itt és mindig ugyanolyan szívélyes fogadtatás vár. A Balaton közelsége felbecsülhetetlen.",
    rating: 5,
    date: "2024. szeptember",
  },
];

const gallery = [
  { label: "Kert", color: "bg-sage/30" },
  { label: "Szoba", color: "bg-walnut/20" },
  { label: "Reggeli", color: "bg-gold/20" },
  { label: "Terasz", color: "bg-terracotta/15" },
  { label: "Balaton", color: "bg-sky-200/50" },
  { label: "Környék", color: "bg-forest/10" },
];

const navLinks = [
  { label: "Rólunk", href: "#rolunk" },
  { label: "Szobák", href: "#szobak" },
  { label: "Galéria", href: "#galeria" },
  { label: "Szolgáltatások", href: "#szolgaltatasok" },
  { label: "Vélemények", href: "#velemenyek" },
  { label: "Kapcsolat", href: "#kapcsolat" },
];

/* ───── component ───── */
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ═══ NAVBAR ═══ */}
      <nav className="fixed top-0 inset-x-0 z-50 warm-glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-serif text-2xl font-semibold text-walnut-dark tracking-wide">
            Tölgyfa <span className="text-gold">Panzió</span>
          </a>

          {/* desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-walnut-light hover:text-walnut-dark transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#kapcsolat"
              className="text-sm font-semibold px-5 py-2 rounded-full bg-walnut-dark text-cream hover:bg-walnut transition-colors"
            >
              Foglalás
            </a>
          </div>

          {/* mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-walnut-dark"
            aria-label="Menü"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* mobile menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream/95 backdrop-blur-lg border-t border-wheat/40 px-6 pb-6"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-walnut-light hover:text-walnut-dark font-medium border-b border-wheat/20 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#kapcsolat"
              onClick={() => setMenuOpen(false)}
              className="mt-4 block text-center font-semibold px-5 py-3 rounded-full bg-walnut-dark text-cream"
            >
              Foglalás
            </a>
          </motion.div>
        )}
      </nav>

      {/* ═══ HERO ═══ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay"
      >
        {/* background placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest/20 via-sage/15 to-gold/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_40%,var(--color-cream)_100%)]" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-sm uppercase tracking-[0.3em] text-walnut-light font-medium mb-6"
          >
            Balatonszemes &mdash; Déli part
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-serif text-6xl md:text-8xl font-semibold text-walnut-dark leading-[1.1] mb-6"
          >
            Tölgyfa
            <br />
            <span className="italic font-light text-gold">Panzió</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-lg md:text-xl text-walnut-light max-w-xl mx-auto mb-10 text-balance"
          >
            Nyugalom, természet és vendégszeretet a Balaton partján. Fedezze fel a
            déli part rejtett kincsét.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#szobak"
              className="px-8 py-4 rounded-full bg-walnut-dark text-cream font-semibold text-base hover:bg-walnut transition-colors"
            >
              Szobáink megtekintése
            </a>
            <a
              href="#rolunk"
              className="px-8 py-4 rounded-full border-2 border-walnut-dark text-walnut-dark font-semibold text-base hover:bg-walnut-dark hover:text-cream transition-colors"
            >
              Tudjon meg többet
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-walnut-light z-10"
        >
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section id="rolunk" className="py-24 md:py-32 px-6 bg-cream wood-texture">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            {/* image placeholder */}
            <motion.div
              variants={fadeUp}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-sage/20 via-wheat/30 to-gold/10 flex items-center justify-center"
            >
              <div className="text-center">
                <TreePine size={64} className="mx-auto text-sage mb-4" />
                <p className="text-walnut-light text-sm">Panzió fotó</p>
              </div>
              <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-cream/80 backdrop-blur-sm text-sm font-medium text-walnut-dark">
                Családi vállalkozás 2008 óta
              </div>
            </motion.div>

            <div>
              <motion.p
                variants={fadeUp}
                className="text-sm uppercase tracking-[0.25em] text-gold-muted font-semibold mb-4"
              >
                Történetünk
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-serif text-4xl md:text-5xl font-semibold text-walnut-dark mb-6 leading-tight"
              >
                Ahol a vendég
                <br />
                <span className="italic text-gold">családtag lesz</span>
              </motion.h2>
              <motion.div variants={fadeUp} className="section-divider !mx-0 mb-8" />
              <motion.p variants={fadeUp} className="text-walnut-light leading-relaxed mb-6">
                A Tölgyfa Panzió 2008 óta várja vendégeit a festői Balatonszemesen.
                Családi vállalkozásként indultunk, és azóta is ugyanazzal a szeretettel
                és odafigyeléssel fogadjuk minden vendégünket.
              </motion.p>
              <motion.p variants={fadeUp} className="text-walnut-light leading-relaxed mb-8">
                Panzónk egy gyönyörű, fákkal övezett telken helyezkedik el, mindössze
                300 méterre a Balatontól. A csendes, nyugodt környezet ideális a
                kikapcsolódáshoz, miközben a strand és a település központja is
                könnyen elérhető.
              </motion.p>
              <motion.div variants={fadeUp} className="flex items-center gap-8">
                <div>
                  <p className="font-serif text-3xl font-semibold text-walnut-dark">15+</p>
                  <p className="text-sm text-walnut-light">Év tapasztalat</p>
                </div>
                <div className="w-px h-12 bg-wheat" />
                <div>
                  <p className="font-serif text-3xl font-semibold text-walnut-dark">2000+</p>
                  <p className="text-sm text-walnut-light">Elégedett vendég</p>
                </div>
                <div className="w-px h-12 bg-wheat" />
                <div>
                  <p className="font-serif text-3xl font-semibold text-walnut-dark">4.9</p>
                  <p className="text-sm text-walnut-light">Google értékelés</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ ROOMS ═══ */}
      <section id="szobak" className="py-24 md:py-32 px-6 bg-cream-dark">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.25em] text-gold-muted font-semibold mb-4"
            >
              Szálláshelyek
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl font-semibold text-walnut-dark mb-4"
            >
              Szobáink & Apartmanjaink
            </motion.h2>
            <motion.div variants={fadeUp} className="section-divider mb-6" />
            <motion.p
              variants={fadeUp}
              className="text-walnut-light max-w-2xl mx-auto text-balance"
            >
              Minden szobánk egyedi hangulatú, kényelmes berendezéssel és modern
              felszereltséggel várja vendégeinket.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {rooms.map((room, i) => (
              <motion.div
                key={room.name}
                variants={fadeUp}
                custom={i}
                className="group rounded-2xl overflow-hidden bg-cream border border-wheat/30 hover-lift"
              >
                {/* image placeholder */}
                <div
                  className={`aspect-[4/3] bg-gradient-to-br ${room.color} flex items-center justify-center relative overflow-hidden`}
                >
                  <Sun size={48} className="text-walnut-light/40" />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-cream/80 backdrop-blur-sm text-sm font-semibold text-walnut-dark">
                    {room.price} Ft / éj
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-2 h-2 rounded-full ${room.accent}`} />
                    <h3 className="font-serif text-2xl font-semibold text-walnut-dark">
                      {room.name}
                    </h3>
                  </div>
                  <p className="text-walnut-light text-sm leading-relaxed mb-4">{room.desc}</p>
                  <div className="flex items-center gap-4 text-xs text-stone">
                    <span className="px-3 py-1 rounded-full bg-linen">{room.size}</span>
                    <span className="px-3 py-1 rounded-full bg-linen">{room.guests}</span>
                    <span className="px-3 py-1 rounded-full bg-linen">Légkondicionált</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ GALLERY ═══ */}
      <section id="galeria" className="py-24 md:py-32 px-6 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.25em] text-gold-muted font-semibold mb-4"
            >
              Képek
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl font-semibold text-walnut-dark mb-4"
            >
              Galéria
            </motion.h2>
            <motion.div variants={fadeUp} className="section-divider" />
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {gallery.map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                custom={i}
                className={`group relative aspect-square rounded-xl overflow-hidden ${item.color} flex items-center justify-center cursor-pointer`}
              >
                <div className="text-center">
                  <p className="font-serif text-2xl font-semibold text-walnut-dark/60 group-hover:text-walnut-dark transition-colors">
                    {item.label}
                  </p>
                  <p className="text-xs text-walnut-light/60 mt-1">Fotó helye</p>
                </div>
                <div className="absolute inset-0 bg-walnut-dark/0 group-hover:bg-walnut-dark/10 transition-colors duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ AMENITIES ═══ */}
      <section id="szolgaltatasok" className="py-24 md:py-32 px-6 bg-walnut-dark relative grain-overlay">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.25em] text-gold-light font-semibold mb-4"
            >
              Kényelem
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl font-semibold text-cream mb-4"
            >
              Szolgáltatásaink
            </motion.h2>
            <motion.div variants={fadeUp} className="section-divider mb-6" />
            <motion.p variants={fadeUp} className="text-stone-light max-w-2xl mx-auto text-balance">
              Mindenre gondoltunk, hogy az Ön pihenése zavartalan és kényelmes legyen.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6"
          >
            {amenities.map((a, i) => (
              <motion.div
                key={a.label}
                variants={fadeUp}
                custom={i}
                className="group p-6 rounded-xl border border-walnut/40 hover:border-gold/40 bg-walnut/20 hover:bg-walnut/30 transition-all duration-300"
              >
                <a.icon size={28} className="text-gold mb-4 group-hover:text-gold-light transition-colors" />
                <h3 className="font-semibold text-cream mb-1">{a.label}</h3>
                <p className="text-sm text-stone-light">{a.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ REVIEWS ═══ */}
      <section id="velemenyek" className="py-24 md:py-32 px-6 bg-cream-dark">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.25em] text-gold-muted font-semibold mb-4"
            >
              Vendégeink mondták
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl font-semibold text-walnut-dark mb-4"
            >
              Vélemények
            </motion.h2>
            <motion.div variants={fadeUp} className="section-divider" />
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {reviews.map((r, i) => (
              <motion.div
                key={r.name}
                variants={fadeUp}
                custom={i}
                className="p-8 rounded-2xl bg-cream border border-wheat/30 hover-lift"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-walnut-light leading-relaxed mb-6 italic">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage/30 to-gold/20 flex items-center justify-center text-walnut-dark font-semibold text-sm">
                    {r.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-walnut-dark text-sm">{r.name}</p>
                    <p className="text-xs text-stone">{r.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ LOCATION ═══ */}
      <section className="py-24 md:py-32 px-6 bg-cream">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div>
              <motion.p
                variants={fadeUp}
                className="text-sm uppercase tracking-[0.25em] text-gold-muted font-semibold mb-4"
              >
                Helyszín
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-serif text-4xl md:text-5xl font-semibold text-walnut-dark mb-6 leading-tight"
              >
                Hogyan talál
                <br />
                <span className="italic text-gold">meg minket?</span>
              </motion.h2>
              <motion.div variants={fadeUp} className="section-divider !mx-0 mb-8" />

              <motion.div variants={fadeUp} className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-linen flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-walnut" />
                  </div>
                  <div>
                    <p className="font-semibold text-walnut-dark">Cím</p>
                    <p className="text-walnut-light text-sm">
                      8636 Balatonszemes, Tölgyfa utca 12.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-linen flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-walnut" />
                  </div>
                  <div>
                    <p className="font-semibold text-walnut-dark">Telefon</p>
                    <p className="text-walnut-light text-sm">+36 30 123 4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-linen flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-walnut" />
                  </div>
                  <div>
                    <p className="font-semibold text-walnut-dark">E-mail</p>
                    <p className="text-walnut-light text-sm">info@tolgyfa-panzio.hu</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-linen flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-walnut" />
                  </div>
                  <div>
                    <p className="font-semibold text-walnut-dark">Recepció</p>
                    <p className="text-walnut-light text-sm">
                      Bejelentkezés: 14:00 &mdash; Kijelentkezés: 10:00
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* map placeholder */}
            <motion.div
              variants={fadeUp}
              className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-sage/10 via-linen to-wheat/20 flex items-center justify-center border border-wheat/30"
            >
              <div className="text-center">
                <MapPin size={48} className="mx-auto text-walnut-light/50 mb-3" />
                <p className="text-walnut-light text-sm">Térkép helye</p>
                <p className="text-xs text-stone mt-1">Google Maps beágyazás</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ CONTACT / CTA ═══ */}
      <section
        id="kapcsolat"
        className="py-24 md:py-32 px-6 bg-gradient-to-br from-walnut-dark via-charcoal to-walnut-dark relative grain-overlay"
      >
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm uppercase tracking-[0.25em] text-gold-light font-semibold mb-4"
            >
              Foglaljon most
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-serif text-4xl md:text-5xl font-semibold text-cream mb-4"
            >
              Lépjen kapcsolatba velünk
            </motion.h2>
            <motion.div variants={fadeUp} className="section-divider mb-6" />
            <motion.p variants={fadeUp} className="text-stone-light max-w-xl mx-auto text-balance">
              Kérdése van vagy szeretne szobát foglalni? Írjon nekünk, és 24 órán
              belül válaszolunk!
            </motion.p>
          </motion.div>

          <motion.form
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 gap-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <motion.div variants={fadeUp}>
              <label className="block text-sm font-medium text-stone-light mb-2">Név</label>
              <input
                type="text"
                placeholder="Az Ön neve"
                className="w-full px-4 py-3 rounded-xl bg-walnut/30 border border-walnut/40 text-cream placeholder-stone focus:outline-none focus:border-gold/60 transition-colors"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <label className="block text-sm font-medium text-stone-light mb-2">E-mail</label>
              <input
                type="email"
                placeholder="pelda@email.hu"
                className="w-full px-4 py-3 rounded-xl bg-walnut/30 border border-walnut/40 text-cream placeholder-stone focus:outline-none focus:border-gold/60 transition-colors"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <label className="block text-sm font-medium text-stone-light mb-2">Telefon</label>
              <input
                type="tel"
                placeholder="+36 ..."
                className="w-full px-4 py-3 rounded-xl bg-walnut/30 border border-walnut/40 text-cream placeholder-stone focus:outline-none focus:border-gold/60 transition-colors"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <label className="block text-sm font-medium text-stone-light mb-2">
                Érkezés dátuma
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 rounded-xl bg-walnut/30 border border-walnut/40 text-cream focus:outline-none focus:border-gold/60 transition-colors"
              />
            </motion.div>
            <motion.div variants={fadeUp} className="md:col-span-2">
              <label className="block text-sm font-medium text-stone-light mb-2">Üzenet</label>
              <textarea
                rows={4}
                placeholder="Írja le kérését vagy kérdését..."
                className="w-full px-4 py-3 rounded-xl bg-walnut/30 border border-walnut/40 text-cream placeholder-stone focus:outline-none focus:border-gold/60 transition-colors resize-none"
              />
            </motion.div>
            <motion.div variants={fadeUp} className="md:col-span-2 text-center">
              <button
                type="submit"
                className="px-10 py-4 rounded-full bg-gold text-walnut-dark font-semibold text-base hover:bg-gold-light transition-colors"
              >
                Üzenet küldése
              </button>
            </motion.div>
          </motion.form>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="py-16 px-6 bg-charcoal">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <p className="font-serif text-2xl font-semibold text-cream mb-4">
                Tölgyfa <span className="text-gold">Panzió</span>
              </p>
              <p className="text-stone-light text-sm leading-relaxed">
                Családias panzió a Balaton déli partján. Nyugalom, természet és
                vendégszeretet vár Önre Balatonszemesen.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cream mb-4">Gyors linkek</h4>
              <div className="space-y-2">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="block text-sm text-stone-light hover:text-gold transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-cream mb-4">Kövessen minket</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-walnut-dark flex items-center justify-center text-stone-light hover:text-gold hover:bg-walnut transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-walnut-dark flex items-center justify-center text-stone-light hover:text-gold hover:bg-walnut transition-colors"
                >
                  <Instagram size={18} />
                </a>
              </div>
              <div className="mt-6 text-sm text-stone-light">
                <p>+36 30 123 4567</p>
                <p>info@tolgyfa-panzio.hu</p>
              </div>
            </div>
          </div>
          <div className="border-t border-walnut-dark pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-stone">
              &copy; 2024 Tölgyfa Panzió. Minden jog fenntartva.
            </p>
            <p className="text-xs text-stone flex items-center gap-1">
              Készítette <Heart size={12} className="text-terracotta" /> Prometheus Digital
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
