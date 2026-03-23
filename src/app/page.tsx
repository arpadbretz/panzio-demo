"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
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

/* ───── animation helpers ───── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.15,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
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
    image:
      "https://images.unsplash.com/photo-1698927100805-2a32718a7e05?w=800&q=80",
  },
  {
    name: "Tölgyfa Apartman",
    desc: "Tágas apartman külön hálószobával, nappalival és kis konyhával. Családok kedvence.",
    price: "28 000",
    size: "45 m²",
    guests: "4 fő",
    image:
      "https://images.unsplash.com/photo-1535312800630-1c173409799a?w=800&q=80",
  },
  {
    name: "Napsugár Szoba",
    desc: "Világos, déli fekvésű szoba francia ággyal és panorámás fürdőszobával.",
    price: "22 000",
    size: "32 m²",
    guests: "2 fő",
    image:
      "https://images.unsplash.com/photo-1771466883546-a988d001f5ba?w=800&q=80",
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
  {
    label: "Kert",
    image: "https://images.unsplash.com/photo-1758994994988-95f45bfda6a2?w=800&q=80",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    label: "Szoba",
    image: "https://images.unsplash.com/photo-1766431014990-39bb54f64f50?w=600&q=80",
    span: "",
  },
  {
    label: "Reggeli",
    image: "https://images.unsplash.com/photo-1702748580634-29a3969e9274?w=600&q=80",
    span: "",
  },
  {
    label: "Terasz",
    image: "https://images.unsplash.com/photo-1759866614095-d867221143f7?w=800&q=80",
    span: "md:col-span-2",
  },
  {
    label: "Balaton",
    image: "https://images.unsplash.com/photo-1699638681974-b82308adfe2c?w=600&q=80",
    span: "",
  },
  {
    label: "Környék",
    image: "https://images.unsplash.com/photo-1760265848451-da2a551df239?w=600&q=80",
    span: "",
  },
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
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ═══ NAVBAR ═══ */}
      <nav className="fixed top-0 inset-x-0 z-50 warm-glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            className="font-serif text-2xl font-semibold text-walnut-dark tracking-wide"
          >
            Tölgyfa <span className="text-gold">Panzió</span>
          </a>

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

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-walnut-dark"
            aria-label="Menü"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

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
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* background image */}
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1662944726441-a4ca20f6f3fe?w=1920&q=80"
            alt="Panzió kert és épület"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-cream" />
        </motion.div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-sm uppercase tracking-[0.3em] text-cream/80 font-medium mb-6"
          >
            Balatonszemes &mdash; Déli part
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-serif text-6xl md:text-8xl font-semibold text-cream leading-[1.1] mb-6 drop-shadow-lg"
          >
            Tölgyfa
            <br />
            <span className="italic font-light text-gold-light">Panzió</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-lg md:text-xl text-cream/90 max-w-xl mx-auto mb-10 text-balance"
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
              className="px-8 py-4 rounded-full bg-cream text-walnut-dark font-semibold text-base hover:bg-white transition-colors shadow-lg"
            >
              Szobáink megtekintése
            </a>
            <a
              href="#rolunk"
              className="px-8 py-4 rounded-full border-2 border-cream/60 text-cream font-semibold text-base hover:bg-cream/10 transition-colors"
            >
              Tudjon meg többet
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream/70 z-10"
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
            <motion.div
              variants={fadeUp}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1719817846808-d6245ef5cb15?w=800&q=80"
                alt="A Tölgyfa Panzió épülete"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-cream/90 backdrop-blur-sm text-sm font-medium text-walnut-dark shadow-md">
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
              <motion.p
                variants={fadeUp}
                className="text-walnut-light leading-relaxed mb-6"
              >
                A Tölgyfa Panzió 2008 óta várja vendégeit a festői
                Balatonszemesen. Családi vállalkozásként indultunk, és azóta is
                ugyanazzal a szeretettel és odafigyeléssel fogadjuk minden
                vendégünket.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-walnut-light leading-relaxed mb-8"
              >
                Panziónk egy gyönyörű, fákkal övezett telken helyezkedik el,
                mindössze 300 méterre a Balatontól. A csendes, nyugodt környezet
                ideális a kikapcsolódáshoz, miközben a strand és a település
                központja is könnyen elérhető.
              </motion.p>
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-8"
              >
                <div>
                  <p className="font-serif text-3xl font-semibold text-walnut-dark">
                    15+
                  </p>
                  <p className="text-sm text-walnut-light">Év tapasztalat</p>
                </div>
                <div className="w-px h-12 bg-wheat" />
                <div>
                  <p className="font-serif text-3xl font-semibold text-walnut-dark">
                    2000+
                  </p>
                  <p className="text-sm text-walnut-light">Elégedett vendég</p>
                </div>
                <div className="w-px h-12 bg-wheat" />
                <div>
                  <p className="font-serif text-3xl font-semibold text-walnut-dark">
                    4.9
                  </p>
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
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-cream/90 backdrop-blur-sm text-sm font-semibold text-walnut-dark shadow-md">
                    {room.price} Ft / éj
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-walnut-dark mb-2">
                    {room.name}
                  </h3>
                  <p className="text-walnut-light text-sm leading-relaxed mb-4">
                    {room.desc}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-stone">
                    <span className="px-3 py-1 rounded-full bg-linen">
                      {room.size}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-linen">
                      {room.guests}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-linen">
                      Légkondicionált
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ FULL-WIDTH IMAGE BREAK ═══ */}
      <section className="relative h-[50vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1565025683005-85601fdf01a4?w=1920&q=80"
          alt="Balaton naplemente"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl md:text-5xl text-cream text-center italic font-light drop-shadow-lg px-6"
          >
            &ldquo;A Balaton varázsa minden napfelkeltével újjászületik&rdquo;
          </motion.p>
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
            className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]"
          >
            {gallery.map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                custom={i}
                className={`group relative rounded-xl overflow-hidden cursor-pointer ${item.span}`}
              >
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500 flex items-center justify-center">
                  <p className="font-serif text-xl text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500 drop-shadow-lg">
                    {item.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ AMENITIES ═══ */}
      <section
        id="szolgaltatasok"
        className="py-24 md:py-32 px-6 relative overflow-hidden"
      >
        {/* background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1737270811103-4cdfca9c67e7?w=1920&q=80"
            alt="Természet"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-walnut-dark/90" />
        </div>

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
            <motion.p
              variants={fadeUp}
              className="text-stone-light max-w-2xl mx-auto text-balance"
            >
              Mindenre gondoltunk, hogy az Ön pihenése zavartalan és kényelmes
              legyen.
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
                className="group p-6 rounded-xl border border-cream/10 hover:border-gold/30 bg-cream/5 hover:bg-cream/10 backdrop-blur-sm transition-all duration-300"
              >
                <a.icon
                  size={28}
                  className="text-gold mb-4 group-hover:text-gold-light transition-colors"
                />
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
                    <p className="font-semibold text-walnut-dark text-sm">
                      {r.name}
                    </p>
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
              <motion.div
                variants={fadeUp}
                className="section-divider !mx-0 mb-8"
              />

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
                    <p className="text-walnut-light text-sm">
                      info@tolgyfa-panzio.hu
                    </p>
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

            {/* map embed */}
            <motion.div
              variants={fadeUp}
              className="aspect-square rounded-2xl overflow-hidden border border-wheat/30 shadow-lg"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11073.45!2d17.77!3d46.83!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47690e4c5b6f5a9d%3A0x400c4290c1e1280!2sBalatonszemes!5e0!3m2!1shu!2shu!4v1700000000000!5m2!1shu!2shu"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tölgyfa Panzió helye a térképen"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ CONTACT / CTA ═══ */}
      <section
        id="kapcsolat"
        className="py-24 md:py-32 px-6 relative overflow-hidden"
      >
        {/* background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1741665845499-aad6f2480052?w=1920&q=80"
            alt="Hotel este"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/85" />
        </div>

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
            <motion.p
              variants={fadeUp}
              className="text-stone-light max-w-xl mx-auto text-balance"
            >
              Kérdése van vagy szeretne szobát foglalni? Írjon nekünk, és 24
              órán belül válaszolunk!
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
              <label className="block text-sm font-medium text-stone-light mb-2">
                Név
              </label>
              <input
                type="text"
                placeholder="Az Ön neve"
                className="w-full px-4 py-3 rounded-xl bg-cream/10 border border-cream/20 text-cream placeholder-stone focus:outline-none focus:border-gold/60 backdrop-blur-sm transition-colors"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <label className="block text-sm font-medium text-stone-light mb-2">
                E-mail
              </label>
              <input
                type="email"
                placeholder="pelda@email.hu"
                className="w-full px-4 py-3 rounded-xl bg-cream/10 border border-cream/20 text-cream placeholder-stone focus:outline-none focus:border-gold/60 backdrop-blur-sm transition-colors"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <label className="block text-sm font-medium text-stone-light mb-2">
                Telefon
              </label>
              <input
                type="tel"
                placeholder="+36 ..."
                className="w-full px-4 py-3 rounded-xl bg-cream/10 border border-cream/20 text-cream placeholder-stone focus:outline-none focus:border-gold/60 backdrop-blur-sm transition-colors"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <label className="block text-sm font-medium text-stone-light mb-2">
                Érkezés dátuma
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 rounded-xl bg-cream/10 border border-cream/20 text-cream focus:outline-none focus:border-gold/60 backdrop-blur-sm transition-colors"
              />
            </motion.div>
            <motion.div variants={fadeUp} className="md:col-span-2">
              <label className="block text-sm font-medium text-stone-light mb-2">
                Üzenet
              </label>
              <textarea
                rows={4}
                placeholder="Írja le kérését vagy kérdését..."
                className="w-full px-4 py-3 rounded-xl bg-cream/10 border border-cream/20 text-cream placeholder-stone focus:outline-none focus:border-gold/60 backdrop-blur-sm transition-colors resize-none"
              />
            </motion.div>
            <motion.div variants={fadeUp} className="md:col-span-2 text-center">
              <button
                type="submit"
                className="px-10 py-4 rounded-full bg-gold text-walnut-dark font-semibold text-base hover:bg-gold-light transition-colors shadow-lg"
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
              <h4 className="font-semibold text-cream mb-4">
                Kövessen minket
              </h4>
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
              Készítette{" "}
              <Heart size={12} className="text-terracotta" /> Prometheus
              Digital
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
