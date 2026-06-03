"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Play,
  Globe,
  ShoppingBag,
  BarChart3,
  X,
  BarChart,
  PieChart,
  AreaChart,
} from "lucide-react";
import heroAnimation from "@/public/animations/cust.json";
import website from "@/public/animations/BUCK.json";
import AssistantChat from "@/components/AssistantChat";
import facebookAnimation from "@/public/animations/facebook.json";
import instagramAnimation from "@/public/animations/twich.json";
import whatsappAnimation from "@/public/animations/telegram.json";
import gmailAnimation from "@/public/animations/google.json";
import contactAnimation from "@/public/animations/man.json";
import assistantAnimation from "@/public/animations/android.json";
import SUPPORT from "@/public/animations/infinity-loop.json";
import welcomeAnimation from "@/public/animations/SALES2.json";
const Lottie = dynamic(() => import("lottie-react"), {
  ssr: false,
});

export default function Home() {
  const stories = [
    {
      image: "/one.avif",
      name: "Ramesh Kumar",
      role: "Wellness Entrepreneur",
      title: "LifeAim Ayurvedic Partner",
      subtitle: "Helping Families Live Healthier",
      review:
        "LifeAim Ayurvedic products helped my customers improve their daily wellness naturally. The trust and repeat orders increased rapidly within a few months.",
      visitors: "12,840",
      revenue: "₹4.8L",
      roi: "91%",
      cardColor: "bg-[#e7f8ec]",
    },

    {
      image: "/two.avif",
      name: "Priya Sharma",
      role: "Health & Wellness Coach",
      title: "Ayurvedic Business Leader",
      subtitle: "Natural Products, Real Results",
      review:
        "Clients are genuinely happy with the herbal and Ayurvedic product range. The business opportunity and product quality together created amazing growth.",
      visitors: "18,320",
      revenue: "₹6.4L",
      roi: "95%",
      cardColor: "bg-[#fff1d8]",
    },

    {
      image: "/three.avif",
      name: "Arjun Reddy",
      role: "Network Growth Mentor",
      title: "Building Healthy Communities",
      subtitle: "Transforming Wellness Naturally",
      review:
        "The response from customers has been incredible. People appreciate the authentic Ayurvedic solutions and our network expanded faster than expected.",
      visitors: "21,560",
      revenue: "₹7.2L",
      roi: "97%",
      cardColor: "bg-[#e7edff]",
    },

    {
      image: "/four.avif",
      name: "Sneha Patel",
      role: "Ayurvedic Product Consultant",
      title: "Empowering Wellness Journeys",
      subtitle: "Trusted by Thousands",
      review:
        "LifeAim products created a positive impact among customers looking for natural wellness alternatives. The satisfaction rate and referrals grew continuously.",
      visitors: "15,940",
      revenue: "₹5.6L",
      roi: "93%",
      cardColor: "bg-[#ffe7e7]",
    },
  ];
  const [showWelcomeDialog, setShowWelcomeDialog] = useState(false);
  const [showCookie, setShowCookie] = useState(true);
  const [openAssistant, setOpenAssistant] = useState(false);
  const [current, setCurrent] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [direction, setDirection] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showAssistantPopup, setShowAssistantPopup] = useState(true);
  const [displayText, setDisplayText] = useState("F");
  const text = "Future Income";
  const handleMessage = () => {
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const nextStory = () => {
    setDirection(1);

    setCurrent((prev) => (prev === stories.length - 1 ? 0 : prev + 1));
  };

  const prevStory = () => {
    setDirection(-1);

    setCurrent((prev) => (prev === 0 ? stories.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (loading) return;

    let index = 0;

    let deleting = false;

    const type = () => {
      if (!deleting) {
        setDisplayText(text.slice(0, index + 1));

        index++;

        if (index === text.length) {
          deleting = true;

          setTimeout(type, 2000);

          return;
        }
      } else {
        setDisplayText(text.slice(0, index - 1));

        index--;

        if (index === 0) {
          deleting = false;
        }
      }

      setTimeout(type, deleting ? 120 : 220);
    };

    type();
  }, [loading]);

  useEffect(() => {
    if (!loading) {
      setTimeout(() => {
        setShowWelcomeDialog(true);

        const playSound = () => {
          const audio = new Audio("/notification1.wav");

          audio.volume = 1;

          audio.play().catch(() => {});

          window.removeEventListener("click", playSound);
          window.removeEventListener("mousemove", playSound);
        };

        window.addEventListener("click", playSound);

        window.addEventListener("mousemove", playSound, {
          once: true,
        });
      }, 800);
    }
  }, [loading]);
  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-[9999] bg-white flex items-center justify-center overflow-hidden"
          >
            <div className="absolute w-[500px] h-[500px] bg-orange-200/40 blur-3xl rounded-full" />
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px]" />
            <div className="relative flex flex-col items-center">
              <div className="w-[280px] h-[280px]">
                <Lottie animationData={SUPPORT} loop={true} />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center -mt-6"
              >
                <h2 className="text-[44px] tracking-[-2px] font-bold text-[#111111]">
                  LifeAim
                </h2>

                <p className="text-[15px] text-gray-500 mt-3">
                  Analyzing your data please wait ...
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-white overflow-hidden">
          <nav className="w-full flex justify-center pt-6 px-4 fixed top-0 left-0 right-0 z-50">
            <div className="w-full max-w-7xl px-8 py-4 flex items-center justify-between  bg-white/90 backdrop-blur-md rounded-2xl border border-black shadow-sm">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="LifeAim Logo"
                  className="w-12 h-12 object-contain"
                />
                <div className="text-3xl font-extrabold text-black tracking-tight">
                  LifeAim
                </div>
              </div>

              <div className="hidden lg:flex items-center gap-8 text-base font-semibold text-gray-700">
                <Link href="#products" className="hover:text-black transition">
                  Products
                </Link>

                <Link href="#income" className="hover:text-black transition">
                  Income Plans
                </Link>

                <Link href="#rewards" className="hover:text-black transition">
                  Rewards
                </Link>

                <Link href="#contact" className="hover:text-black transition">
                  Contact
                </Link>
              </div>

              <div className="flex items-center gap-4">
                <Link href="/auth/signin">
                  <button className="group cursor-pointer h-13 px-8 rounded-[24px] border border-black text-[14px] font-semibold text-[#111827] transition-all duration-300 overflow-hidden">
                    <span className="flex items-center gap-[4px]">
                      <span className="transition-all duration-500 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        L
                      </span>
                      <span className="transition-all duration-500 delay-100 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        o
                      </span>
                      <span className="transition-all duration-500 delay-200 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        g
                      </span>
                      <span className="transition-all duration-500 delay-300 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        i
                      </span>
                      <span className="transition-all duration-500 delay-300 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        n
                      </span>
                    </span>
                  </button>
                </Link>

                <Link href="/auth/signup">
                  <Button className="cursor-pointer rounded-full bg-black hover:bg-black/90 px-10 py-7 text-base font-semibold">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </nav>

          <section className="relative px-4 pt-40 pb-24">
            <div className="max-w-7xl mx-auto text-center relative">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black leading-tight max-w-5xl mx-auto">
                Build Your{" "}
                <span className="text-orange-500 inline-block w-[520px] text-left">
                  {displayText}
                </span>
                <br />
                With Life Aim
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                A modern business platform designed for growth, rewards, passive
                income and team success with powerful earning opportunities.
              </p>
              <div className="flex flex-col items-center mt-10">
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/auth/signup?role=client">
                    <Button className="cursor-pointer rounded-full bg-black hover:bg-black/90 px-8 py-6 text-base flex items-center justify-center gap-2">
                      <span>Start as Client</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/auth/signup?role=owner">
                    <Button
                      variant="outline"
                      className="cursor-pointer rounded-full px-8 py-6 text-base border-black !bg-white !text-black hover:!text-black hover:!bg-white flex items-center justify-center gap-2"
                    >
                      <Play className="w-4 h-4" />
                      <span>Start as Admin</span>
                    </Button>
                  </Link>
                </div>
                <div className="mt-5">
                  <Link href="/book-demo">
                    <Button className="cursor-pointer rounded-full px-10 py-6 text-base bg-orange-500 hover:bg-orange-600 text-white border-none transition shadow-lg flex items-center justify-center gap-2">
                      <Play className="w-4 h-4" />
                      <span>Book a Demo</span>
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="absolute left-0 top-40 flex items-center justify-center">
                  <Lottie
                    animationData={website}
                    loop={true}
                    className="w-72 h-72 object-contain"
                  />
                </div>
                <div className="absolute right-0 top-48">
                  <Lottie
                    animationData={heroAnimation}
                    loop={true}
                    className="w-82 h-82"
                  />
                </div>
              </div>

              <div className="mt-14 relative flex justify-center mb-14 ml-5">
                <div className="relative z-10 w-[1280px] h-[620px] overflow-hidden rounded-[46px] bg-black shadow-[0_40px_120px_rgba(0,0,0,0.45)]">
                  <img
                    src="/hero1.jpg"
                    alt="LifeAim Hero"
                    className="absolute inset-0 h-full w-full object-cover object-center scale-[1.02]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-black/10 to-black/75"></div>

                  <div className="absolute top-8 left-8 z-30 flex items-center gap-3 rounded-full border border-orange-500/30 bg-black/20 px-5 py-3 backdrop-blur-sm">
                    <div className="h-2.5 w-2.5 rounded-full bg-orange-400 animate-pulse"></div>
                  </div>

                  <div className="relative z-20 flex h-full items-center justify-end px-24">
                    <motion.div
                      initial={{ opacity: 0, x: 120 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="max-w-[650px] text-right"
                    >
                      <div className="mb-7 flex items-center justify-end gap-4">
                        <span className="text-[12px] font-medium uppercase tracking-[0.35em] text-white">
                          Future Of Smart Business
                        </span>

                        <div className="h-[1px] w-16 bg-white"></div>
                      </div>
                      <h1 className="text-[96px] leading-[0.9] font-black tracking-[0.08em] text-white">
                        <span className="block text-white">Explore</span>

                        <span className="block text-white">Premium</span>

                        <span className="block text-white">Features</span>
                      </h1>

                      <div className="mt-10 flex justify-end gap-5">
                        <button className="rounded-full border border-white bg-black/20 px-8 py-4 text-[14px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all duration-300 hover:border-orange-400 hover:bg-orange-500/10">
                          Explore More
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <style jsx>{`
            @keyframes marquee {
              0% {
                transform: translateX(0%);
              }

              100% {
                transform: translateX(-50%);
              }
            }

            .animate-marquee {
              animation: marquee 20s linear infinite;
            }
          `}</style>

          <section className="py-16 overflow-hidden border-t border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-center text-3xl font-bold text-black mb-12">
                Trusted Collaboration Partners
              </h2>
              <div className="relative overflow-hidden">
                <div className="flex gap-16 animate-marquee whitespace-nowrap items-center">
                  {[
                    "LifeAim",
                    "Health Cure",
                    "VisionPro",
                    "Royal Team",
                    "Income Hub",
                    "GrowthX",
                    "Future Build",
                    "Smart Network",
                  ].map((brand, index) => (
                    <div
                      key={index}
                      className="text-2xl font-semibold text-gray-400 hover:text-orange-500 transition duration-300"
                    >
                      {brand}
                    </div>
                  ))}
                  {[
                    "LifeAim",
                    "Health Cure",
                    "VisionPro",
                    "Royal Team",
                    "Income Hub",
                    "GrowthX",
                    "Future Build",
                    "Smart Network",
                  ].map((brand, index) => (
                    <div
                      key={index + "duplicate"}
                      className="text-2xl font-semibold text-gray-400 hover:text-orange-500 transition duration-300"
                    >
                      {brand}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="py-24 bg-[#f7f4ff] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <span className="px-4 py-2 rounded-full bg-orange-100 text-orange-500 text-xs font-semibold">
                  SUCCESS STORIES
                </span>

                <h2 className="text-4xl font-bold text-black mt-5 leading-tight">
                  The Results speak for <br />
                  themselves
                </h2>
              </motion.div>
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div className="overflow-hidden rounded-[35px] relative h-[420px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={stories[current].image}
                      initial={{ x: "100%" }}
                      animate={{ x: 0 }}
                      exit={{ x: "-100%" }}
                      transition={{
                        duration: 0.8,
                        ease: [0.45, 0, 0.55, 1],
                      }}
                      className="absolute inset-0"
                    >
                      <div className="relative overflow-hidden shadow-2xl h-[420px] group rounded-[35px]">
                        <img
                          src={stories[current].image}
                          alt="Success"
                          className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 flex items-center justify-center">
                          <button className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300">
                            <Play className="text-black w-6 h-6 ml-1" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div>
                  <div className="overflow-hidden relative min-h-[260px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current}
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{
                          duration: 0.8,
                          ease: [0.45, 0, 0.55, 1],
                        }}
                        className="absolute w-full"
                      >
                        <div className="flex items-center gap-4 mb-5">
                          <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center text-lg font-bold">
                            LA
                          </div>

                          <div>
                            <h3 className="text-xl font-bold text-black">
                              {stories[current].title}
                            </h3>

                            <p className="text-sm text-gray-500">
                              {stories[current].subtitle}
                            </p>
                          </div>
                        </div>

                        <p className="text-lg text-gray-700 leading-relaxed">
                          “{stories[current].review}”
                        </p>

                        <div className="mt-8">
                          <h4 className="font-bold text-black text-base">
                            {stories[current].name}
                          </h4>

                          <p className="text-sm text-gray-500">
                            {stories[current].role}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex gap-2 mt-8">
                    {stories.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                          current === index
                            ? "bg-black scale-125"
                            : "bg-gray-300"
                        }`}
                      ></button>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-8">
                    <motion.button
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setDirection(-1);
                        prevStory();
                      }}
                      className="w-12 h-12 rounded-full border border-black flex items-center justify-center bg-white text-black hover:bg-black hover:text-white transition duration-300"
                    >
                      ←
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setDirection(1);
                        nextStory();
                      }}
                      className="w-12 h-12 rounded-full bg-black text-white border border-black hover:bg-white hover:text-black transition duration-300"
                    >
                      →
                    </motion.button>
                  </div>
                </div>

                <div className="overflow-hidden rounded-[35px] relative min-h-[420px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={stories[current].visitors}
                      initial={{ x: "100%" }}
                      animate={{ x: 0 }}
                      exit={{ x: "-100%" }}
                      transition={{
                        duration: 0.8,
                        ease: [0.45, 0, 0.55, 1],
                      }}
                      className="absolute w-full"
                    >
                      <div
                        className={`${stories[current].cardColor} rounded-[35px] p-8 transition-all duration-700 border border-black/10`}
                      >
                        <div className="pb-6 border-b border-black/10">
                          <h3 className="text-4xl font-bold text-black">
                            {stories[current].visitors}
                          </h3>

                          <p className="text-gray-600 mt-2 uppercase tracking-widest text-xs">
                            Visitors Engaged
                          </p>
                        </div>

                        <div className="py-6 border-b border-black/10">
                          <h3 className="text-4xl font-bold text-black">
                            {stories[current].revenue}
                          </h3>

                          <p className="text-gray-600 mt-2 uppercase tracking-widest text-xs">
                            Monthly Revenue
                          </p>
                        </div>

                        <div className="pt-6">
                          <h3 className="text-4xl font-bold text-black">
                            {stories[current].roi}
                          </h3>

                          <p className="text-gray-600 mt-2 uppercase tracking-widest text-xs">
                            Returns On Investments
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          <section
            id="income"
            className="py-28 px-4 bg-gradient-to-b from-white via-[#fffaf5] to-[#f8f5ff] overflow-hidden relative"
          >
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-7xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="text-center max-w-3xl mx-auto"
              >
                <span className="px-5 py-2 rounded-full bg-orange-100 text-orange-500 text-sm font-semibold tracking-[0.2em] shadow-sm">
                  BUSINESS BENEFITS
                </span>

                <h2 className="text-5xl md:text-6xl font-black text-black leading-[1.05] mt-7 tracking-tight">
                  A smarter way to
                  <br />
                  grow your income
                </h2>

                <p className="mt-7 text-lg text-gray-600 leading-relaxed">
                  A modern business ecosystem designed to help members expand
                  their network, unlock rewards, and achieve sustainable
                  financial growth.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
                {[
                  {
                    title: "Matching Income",
                    value: "₹240",
                    desc: "Earn performance-based rewards through network growth and team activity.",
                    color: "from-[#fff1df] via-[#ffe6bf] to-[#ffd59a]",
                    graph: (
                      <div className="relative w-full h-full overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.7),transparent_60%)]"></div>

                        <div className="flex items-end justify-between h-full gap-2 px-2 pt-6">
                          {[35, 55, 45, 75, 60, 90].map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              whileInView={{ height: `${h}%` }}
                              transition={{
                                duration: 1,
                                delay: i * 0.08,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="relative flex-1 rounded-t-[18px] bg-gradient-to-t from-orange-600 via-orange-400 to-orange-200 shadow-[0_15px_25px_rgba(255,140,0,0.35)]"
                            >
                              <div className="absolute inset-x-0 top-0 h-6 bg-white/30 blur-md"></div>
                            </motion.div>
                          ))}
                        </div>

                        <div className="absolute bottom-2 left-0 right-0 flex justify-between px-2 text-[10px] font-medium text-black/50">
                          <span>Jan</span>
                          <span>Feb</span>
                          <span>Mar</span>
                          <span>Apr</span>
                          <span>May</span>
                          <span>Jun</span>
                        </div>
                      </div>
                    ),
                  },

                  {
                    title: "Royalty Rewards",
                    value: "3%",
                    desc: "Unlock royalty incentives with consistent leadership and business expansion.",
                    color: "from-[#f3ebff] via-[#e5d4ff] to-[#d6b8ff]",
                    graph: (
                      <div className="relative w-full h-full flex items-center justify-center">
                        <motion.div
                          whileHover={{ rotate: 220 }}
                          transition={{ duration: 1 }}
                          className="relative w-28 h-28"
                        >
                          <div className="absolute inset-0 rounded-full border-[16px] border-[#efe4ff]"></div>

                          <div
                            className="absolute inset-0 rounded-full border-[16px] border-transparent border-t-[#8b5cf6] border-r-[#8b5cf6]"
                            style={{ transform: "rotate(40deg)" }}
                          ></div>

                          <div className="absolute inset-4 rounded-full bg-white/70 backdrop-blur-xl shadow-inner flex flex-col items-center justify-center">
                            <span className="text-2xl font-black text-black">
                              75%
                            </span>
                            <span className="text-[10px] tracking-widest text-gray-500 mt-1">
                              GROWTH
                            </span>
                          </div>
                        </motion.div>

                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                          {[1, 2, 3].map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full ${
                                i === 0 ? "bg-purple-500" : "bg-purple-200"
                              }`}
                            ></div>
                          ))}
                        </div>
                      </div>
                    ),
                  },

                  {
                    title: "Fast Start Bonus",
                    value: "2%",
                    desc: "Receive instant bonus rewards for achieving early business milestones.",
                    color: "from-[#e4fff4] via-[#d2ffe9] to-[#b8f7d8]",
                    graph: (
                      <div className="relative w-full h-full overflow-hidden">
                        <svg
                          viewBox="0 0 300 120"
                          className="w-full h-full"
                          preserveAspectRatio="none"
                        >
                          <defs>
                            <linearGradient
                              id="lineGradient"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="0%"
                                stopColor="#10b981"
                                stopOpacity="0.8"
                              />
                              <stop
                                offset="100%"
                                stopColor="#10b981"
                                stopOpacity="0"
                              />
                            </linearGradient>
                          </defs>

                          <motion.path
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 1.8 }}
                            d="M0 90 C40 70, 60 60, 90 72 C120 84, 150 40, 180 55 C210 70, 240 20, 300 35"
                            fill="none"
                            stroke="#10b981"
                            strokeWidth="6"
                            strokeLinecap="round"
                          />

                          <path
                            d="M0 90 C40 70, 60 60, 90 72 C120 84, 150 40, 180 55 C210 70, 240 20, 300 35 L300 120 L0 120 Z"
                            fill="url(#lineGradient)"
                          />
                        </svg>

                        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md text-xs font-semibold text-emerald-700 shadow-md">
                          +18.2%
                        </div>
                      </div>
                    ),
                  },
                ].map((card, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 80, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative bg-white rounded-[38px] p-8 border border-white/60 shadow-[0_20px_80px_rgba(0,0,0,0.07)] hover:-translate-y-3 transition-all duration-500 overflow-hidden backdrop-blur-xl"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition duration-500`}
                    ></div>

                    <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-white/40 blur-3xl"></div>

                    <div className="relative z-10">
                      <div
                        className={`w-full h-44 rounded-[32px] bg-gradient-to-br ${card.color} p-5 shadow-[0_20px_40px_rgba(0,0,0,0.08)] overflow-hidden border border-white/40 backdrop-blur-xl`}
                      >
                        {card.graph}
                      </div>

                      <div className="flex items-start justify-between mt-8">
                        <div>
                          <h3 className="text-5xl font-black text-black tracking-tight">
                            {card.value}
                          </h3>

                          <h4 className="text-[22px] font-bold text-black mt-3 tracking-tight">
                            {card.title}
                          </h4>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-white/80 backdrop-blur-xl border border-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex items-center justify-center text-black font-bold text-lg group-hover:rotate-12 transition-all duration-500">
                          ↗
                        </div>
                      </div>

                      <p className="mt-5 text-gray-600 leading-relaxed text-sm">
                        {card.desc}
                      </p>

                      <div className="w-full h-[1px] bg-black/10 mt-8"></div>

                      <div className="flex items-center justify-between mt-6">
                        <span className="text-sm font-semibold text-gray-500 tracking-wide">
                          Business Reward
                        </span>

                        <button className="px-5 h-11 rounded-full bg-black text-white text-sm font-semibold flex items-center gap-2 hover:gap-4 transition-all duration-300 shadow-lg">
                          Explore
                          <span className="group-hover:translate-x-1 transition-all duration-300">
                            →
                          </span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          <section
            id="products"
            className="relative py-32 px-4 overflow-hidden bg-gradient-to-b from-[#faf7ff] to-white"
          >
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-200 blur-3xl opacity-20 rounded-full"></div>
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-200 blur-3xl opacity-20 rounded-full"></div>
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center max-w-3xl mx-auto">
                <span className="px-5 py-2 rounded-full bg-orange-100 text-orange-500 text-sm font-semibold tracking-wide">
                  PREMIUM COLLECTION
                </span>

                <h2 className="text-5xl md:text-6xl font-bold text-black mt-7 leading-[1.1]">
                  Products designed
                  <br />
                  for modern lifestyle
                </h2>

                <p className="mt-7 text-lg text-gray-600 leading-relaxed">
                  Discover premium wellness and lifestyle products crafted to
                  support personal growth, business success, and everyday
                  excellence.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-24">
                {[
                  {
                    image: "/product1.png",
                    title: "Wellness Nutrition",
                    desc: "Premium nutrition products designed for energy, health, and daily performance.",
                    color: "from-[#fff0df] to-[#ffe1ba]",
                  },

                  {
                    image: "/product2.png",
                    title: "Skincare Essentials",
                    desc: "Modern skincare products crafted for natural glow and healthy skin care.",
                    color: "from-[#efe4ff] to-[#dac2ff]",
                  },

                  {
                    image: "/product3.png",
                    title: "Lifestyle Products",
                    desc: "High-quality lifestyle products created for comfort, confidence, and growth.",
                    color: "from-[#e2fff4] to-[#baf5dc]",
                  },
                ].map((product, index) => (
                  <div
                    key={index}
                    className="group relative bg-white/80 backdrop-blur-2xl border border-white rounded-[34px] p-7 shadow-[0_15px_50px_rgba(0,0,0,0.08)] overflow-hidden hover:-translate-y-4 transition-all duration-500"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition duration-500`}
                    ></div>
                    <div className="relative z-10">
                      <div
                        className={`h-64 rounded-[28px] bg-gradient-to-br ${product.color} flex items-center justify-center overflow-hidden`}
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-52 object-contain group-hover:scale-110 transition duration-700"
                        />
                      </div>

                      <div className="mt-8">
                        <h3 className="text-2xl font-bold text-black">
                          {product.title}
                        </h3>

                        <p className="mt-4 text-gray-600 leading-relaxed">
                          {product.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-8 pt-6 border-t border-black/10">
                        <span className="text-sm font-medium text-gray-500">
                          Premium Quality
                        </span>

                        <button className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-orange-500 transition duration-300 group-hover:translate-x-1">
                          →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section
            id="rewards"
            className="relative py-32 px-4 overflow-hidden bg-gradient-to-b from-white to-[#faf7ff]"
          >
            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-orange-200 blur-3xl opacity-20 rounded-full"></div>
            <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-purple-200 blur-3xl opacity-20 rounded-full"></div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-7xl mx-auto relative z-10"
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="text-center max-w-3xl mx-auto"
              >
                <span className="px-5 py-2 rounded-full bg-orange-100 text-orange-500 text-sm font-semibold tracking-wide">
                  REWARDS & ACHIEVEMENTS
                </span>

                <h2 className="text-5xl md:text-6xl font-bold text-black mt-7 leading-[1.1]">
                  Unlock luxury rewards
                  <br />
                  with every milestone
                </h2>

                <p className="mt-7 text-lg text-gray-600 leading-relaxed">
                  Achieve business milestones and unlock exciting rewards,
                  bonuses, and premium lifestyle benefits through consistent
                  growth.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-24">
                {[
                  {
                    image: "/reward1.png",
                    title: "Associate",
                    reward: "Smart Watch Reward",
                    desc: "Complete your first growth milestone and unlock exciting starter rewards.",
                    color: "from-[#fff1e2] to-[#ffd8a8]",
                  },

                  {
                    image: "/reward2.png",
                    title: "Distributor",
                    reward: "iPhone Reward",
                    desc: "Expand your network and qualify for premium technology rewards.",
                    color: "from-[#efe4ff] to-[#d7beff]",
                  },

                  {
                    image: "/reward3.png",
                    title: "Director",
                    reward: "International Tour",
                    desc: "Achieve leadership milestones and enjoy luxury travel experiences.",
                    color: "from-[#e3fff5] to-[#b7f4d7]",
                  },

                  {
                    image: "/reward4.png",
                    title: "Gold Director",
                    reward: "Luxury Car Reward",
                    desc: "Reach top leadership ranks and unlock elite lifestyle rewards.",
                    color: "from-[#ffe7d9] to-[#ffc8a8]",
                  },
                ].map((reward, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 80, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.85,
                      delay: index * 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative overflow-hidden rounded-[34px] border border-white bg-white/80 backdrop-blur-2xl shadow-[0_15px_50px_rgba(0,0,0,0.08)] hover:-translate-y-4 transition-all duration-500"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${reward.color} opacity-0 group-hover:opacity-100 transition duration-500`}
                    ></div>

                    <div className="relative z-10 p-7">
                      <div
                        className={`h-72 rounded-[28px] bg-gradient-to-br ${reward.color} flex items-center justify-center overflow-hidden relative p-4`}
                      >
                        <img
                          src={reward.image}
                          alt={reward.title}
                          className="w-full h-full object-cover object-center rounded-[22px] group-hover:scale-105 transition duration-700"
                        />
                      </div>

                      <div className="mt-8">
                        <span className="text-sm font-semibold text-orange-500 tracking-wide uppercase">
                          {reward.title}
                        </span>

                        <h3 className="text-2xl font-bold text-black mt-3 leading-snug">
                          {reward.reward}
                        </h3>

                        <p className="mt-4 text-gray-600 leading-relaxed text-sm">
                          {reward.desc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-8 pt-6 border-t border-black/10">
                        <span className="text-sm font-medium text-gray-500">
                          Achievement Reward
                        </span>

                        <button className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-orange-500 transition duration-300 group-hover:translate-x-1">
                          →
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          <section
            id="contact"
            className="relative py-32 px-4 overflow-hidden bg-gradient-to-b from-[#faf7ff] to-white"
          >
            <div className="absolute left-0 bottom-0 w-[450px] h-[450px] bg-purple-200 blur-3xl opacity-20 rounded-full"></div>
            <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-orange-200 blur-3xl opacity-20 rounded-full"></div>
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center max-w-3xl mx-auto">
                <span className="px-5 py-2 rounded-full bg-orange-100 text-orange-500 text-sm font-semibold tracking-wide">
                  CONTACT US
                </span>
                <div className="flex justify-center mt-10">
                  <Lottie
                    animationData={contactAnimation}
                    loop={true}
                    className="w-[220px] md:w-[280px]"
                  />
                </div>
                <h2 className="text-5xl md:text-6xl font-bold text-black mt-7 leading-[1.1]">
                  Let’s connect and
                  <br />
                  build success together
                </h2>

                <p className="mt-7 text-lg text-gray-600 leading-relaxed">
                  Reach out to our support team for business opportunities,
                  product details, rewards information, and personalized
                  guidance.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-8 mt-16">
                {[
                  {
                    name: "Facebook",
                    animation: facebookAnimation,
                  },

                  {
                    name: "Instagram",
                    animation: instagramAnimation,
                  },

                  {
                    name: "WhatsApp",
                    animation: whatsappAnimation,
                  },

                  {
                    name: "Gmail",
                    animation: gmailAnimation,
                  },
                ].map((social, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center hover:scale-110 transition duration-500"
                  >
                    <Lottie
                      animationData={social.animation}
                      loop={true}
                      className="w-20 h-20 md:w-24 md:h-24"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-16 max-w-5xl mx-auto">
                <div className="bg-white rounded-[28px] border border-gray-200 px-8 py-7 shadow-sm">
                  <span className="px-3 py-1.5 rounded-full bg-orange-100 text-orange-500 text-[10px] font-semibold tracking-wider">
                    CONTACT SUPPORT
                  </span>
                  <h3 className="text-3xl font-bold text-black mt-5 leading-tight">
                    Let’s Build Your
                    <br />
                    Future Together
                  </h3>
                  <p className="mt-4 text-gray-600 text-base leading-relaxed max-w-md">
                    Connect with our team for business guidance and premium
                    support.
                  </p>

                  <div className="mt-8 space-y-6">
                    {[
                      {
                        title: "Phone Number",
                        value: "+91 9110793183",
                      },

                      {
                        title: "Email Address",
                        value: "support@lifeaim.com",
                      },

                      {
                        title: "Location",
                        value: "Pakala, Tirupathi District, Andhra Pradesh",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="border-b border-gray-200 pb-4"
                      >
                        <p className="text-xs text-gray-500 tracking-wider uppercase">
                          {item.title}
                        </p>

                        <h4 className="text-lg font-semibold text-black mt-2">
                          {item.value}
                        </h4>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-[28px] border border-gray-200 px-8 py-7 shadow-sm">
                  <span className="px-3 py-1.5 rounded-full bg-black text-white text-[10px] font-semibold tracking-wider">
                    QUICK MESSAGE
                  </span>

                  <h3 className="text-3xl font-bold text-black mt-5 leading-tight">
                    Send us
                    <br />a message
                  </h3>

                  <p className="mt-4 text-gray-600 text-base leading-relaxed">
                    Our support team is ready to help you anytime.
                  </p>

                  <div className="space-y-4 mt-8">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full h-12 rounded-xl border border-gray-200 px-4 bg-white text-black placeholder:text-gray-500 outline-none focus:border-orange-400 transition"
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full h-12 rounded-xl border border-gray-200 px-4 bg-white text-black placeholder:text-gray-500 outline-none focus:border-orange-400 transition"
                      />
                    </div>

                    <div>
                      <textarea
                        rows={4}
                        placeholder="Your Message"
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 bg-white text-black placeholder:text-gray-500 outline-none resize-none focus:border-orange-400 transition"
                      />
                    </div>

                    <button
                      onClick={handleMessage}
                      className={`w-full h-12 rounded-xl text-sm font-semibold transition duration-300 ${
                        showPopup
                          ? "bg-green-500 text-white"
                          : "bg-black text-white hover:bg-orange-500"
                      }`}
                    >
                      {showPopup
                        ? "Message Sent Successfully"
                        : "Send Message →"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="w-full mt-24 border-t border-gray-200 bg-white">
            <div className="w-full px-6 md:px-12 lg:px-20 py-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
                <div>
                  <div className="flex items-center gap-3">
                    <img
                      src="/logo.png"
                      alt="logo"
                      className="w-12 h-12 object-contain"
                    />
                    <h2 className="text-3xl font-bold text-black">LifeAim</h2>
                  </div>
                  <p className="text-gray-500 leading-relaxed mt-6 text-sm max-w-[260px]">
                    Build your future income with premium products, rewards and
                    business growth opportunities.
                  </p>
                </div>

                <div>
                  <h3 className="text-black font-semibold text-lg mb-6">
                    Useful Links
                  </h3>

                  <div className="space-y-4 text-gray-500 text-sm">
                    <Link
                      href="#products"
                      className="block hover:text-orange-500 transition"
                    >
                      Products
                    </Link>

                    <Link
                      href="#income"
                      className="block hover:text-orange-500 transition"
                    >
                      Income Plans
                    </Link>

                    <Link
                      href="#rewards"
                      className="block hover:text-orange-500 transition"
                    >
                      Rewards
                    </Link>

                    <Link
                      href="#contact"
                      className="block hover:text-orange-500 transition"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-black font-semibold text-lg mb-6">
                    Business
                  </h3>

                  <div className="space-y-4 text-gray-500 text-sm">
                    <p className="hover:text-orange-500 transition cursor-pointer">
                      Growth Plans
                    </p>

                    <p className="hover:text-orange-500 transition cursor-pointer">
                      Leadership
                    </p>

                    <p className="hover:text-orange-500 transition cursor-pointer">
                      Team Support
                    </p>

                    <p className="hover:text-orange-500 transition cursor-pointer">
                      Success Stories
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-black font-semibold text-lg mb-6">
                    Resources
                  </h3>

                  <div className="space-y-4 text-gray-500 text-sm">
                    <p className="hover:text-orange-500 transition cursor-pointer">
                      Community
                    </p>

                    <p className="hover:text-orange-500 transition cursor-pointer">
                      Events
                    </p>

                    <p className="hover:text-orange-500 transition cursor-pointer">
                      Support
                    </p>

                    <p className="hover:text-orange-500 transition cursor-pointer">
                      Help Center
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-black font-semibold text-lg mb-6">
                    Subscribe
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed">
                    Join our community to receive latest updates and rewards
                    news.
                  </p>

                  <div className="mt-5 space-y-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full h-12 rounded-2xl bg-[#f7f4ff] px-4 text-sm outline-none border border-transparent focus:border-orange-300 transition"
                    />

                    <button className="w-full bg-black hover:bg-orange-500 transition text-white h-12 rounded-2xl text-sm font-medium">
                      Subscribe
                    </button>
                  </div>

                  <p className="text-gray-400 text-xs mt-4 leading-relaxed">
                    By subscribing you agree to our privacy policy.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-10 pt-6 border-t border-gray-200">
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                  <p className="hover:text-orange-500 transition cursor-pointer">
                    Privacy Policy
                  </p>

                  <p className="hover:text-orange-500 transition cursor-pointer">
                    Terms of Service
                  </p>

                  <p className="hover:text-orange-500 transition cursor-pointer">
                    Cookie Policy
                  </p>
                </div>

                <p className="text-sm text-gray-400">
                  © 2026 LifeAim. All rights reserved.
                </p>
              </div>
            </div>
          </footer>

          <AnimatePresence>
            {showCookie && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.25 }}
                className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[9999] w-full px-5"
              >
                <div className="mx-auto max-w-7xl">
                  <div className="relative overflow-hidden rounded-[22px] bg-white border shadow-[0_10px_50px_rgba(0,0,0,0.08)]">
                    <div className="absolute top-0 left-0 h-[1px] w-full bg-black/5" />
                    <button
                      onClick={() => setShowCookie(false)}
                      className="absolute right-5 top-5 z-20 text-[15px] text-[#999] transition-all duration-200 hover:text-black"
                    >
                      ✕
                    </button>

                    <div className="flex items-center gap-5 px-7 py-5 lg:px-9">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-5 w-5 text-black"
                        >
                          <path d="M12 2a10 10 0 1 0 10 10 1 1 0 0 0-1.71-.71A3 3 0 0 1 16.05 7a3 3 0 0 1-4.24-4.24A1 1 0 0 0 12 2Zm-1 5a1.5 1.5 0 1 1-1.5 1.5A1.5 1.5 0 0 1 11 7Zm-4 5a1 1 0 1 1-1 1 1 1 0 0 1 1-1Zm7 1a1.5 1.5 0 1 1-1.5 1.5A1.5 1.5 0 0 1 14 13Zm4-1a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z" />
                        </svg>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="text-[15px] font-semibold tracking-[-0.03em] text-black">
                            Privacy Preferences
                          </h3>

                          <span className="text-[11px] font-medium text-[#999]">
                            Secure & Encrypted
                          </span>
                        </div>

                        <p className="mt-1 text-[13px] leading-relaxed text-[#666] max-w-5xl">
                          We use cookies and similar technologies to personalize
                          your experience, improve platform performance, and
                          provide secure, optimized services across our
                          ecosystem.
                        </p>

                        <div className="mt-2 flex items-center gap-5">
                          <button className="text-[12px] font-medium text-[#777] hover:text-black transition-all cursor-pointer">
                            Privacy Policy
                          </button>

                          <button className="text-[12px] font-medium text-[#777] hover:text-black transition-all cursor-pointer">
                            Cookie Settings
                          </button>

                          <button
                            onClick={() => setShowCookie(false)}
                            className="text-[12px] font-semibold text-black hover:opacity-60 transition-all cursor-pointer"
                          >
                            Accept All
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="fixed bottom-5 right-5 z-[9999]"
          >
            <div className="relative">
              {showAssistantPopup && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-[82px] right-0 w-[240px] rounded-[24px] border-2 border-orange-500 bg-white shadow-[0_10px_40px_rgba(249,115,22,0.18)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-[13px] font-semibold text-black">
                        LifeAim Assistant
                      </h4>

                      <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                        Hey 👋 Need help with meetings, products or your
                        dashboard?
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAssistantPopup(false)}
                      className="w-6 h-6 rounded-full cursor-pointer flex items-center justify-center transition-all duration-300"
                    >
                      <X className="w-3 h-3 text-black" />
                    </button>
                  </div>
                </motion.div>
              )}

              <div className="absolute inset-0 rounded-full bg-green-200 blur-2xl opacity-40" />
              <button
                onClick={() => setOpenAssistant(true)}
                className="relative w-[68px] h-[68px] rounded-full border-2 border-orange-500 bg-white shadow-[0_8px_30px_rgba(249,115,22,0.18)] overflow-hidden flex items-center justify-center cursor-pointer hover:scale-105 transition-all duration-300"
              >
                <Lottie
                  animationData={assistantAnimation}
                  loop={true}
                  className="w-[58px] h-[58px]"
                />
              </button>

              <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-orange-500 border-2 border-white animate-pulse" />
            </div>
          </motion.div>
          <AnimatePresence>
            {showWelcomeDialog && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/30 backdrop-blur-sm px-4"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 40 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 18,
                  }}
                  className="relative w-full max-w-[1080px] overflow-hidden rounded-[30px] bg-[#f8f8f8] shadow-[0_20px_80px_rgba(0,0,0,0.12)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[420px]">
                    {/* LEFT */}
                    <div className="px-12 py-10">
                      <p className="text-[12px] tracking-[2px] uppercase text-gray-400 font-semibold">
                        Terms Of Usage
                      </p>

                      <h1 className="mt-2 text-[42px] font-black text-black leading-none">
                        Welcome
                      </h1>

                      <p className="mt-6 text-[16px] leading-[32px] text-[#3d3d3d] max-w-[520px]">
                        Life Aim helps people build strong networks, grow their
                        business, and manage their digital income system through
                        a modern and secure platform designed for long-term
                        success.
                      </p>

                      <p className="mt-6 text-[16px] leading-[32px] text-[#3d3d3d] max-w-[520px]">
                        Our platform provides smart member management,
                        transparent tracking, secure account access, business
                        analytics, and powerful admin tools to create a seamless
                        experience for every user in the organization.
                      </p>
                      {/* BUTTONS */}
                      <div className="flex items-center gap-5 mt-7">
                        <button
                          onClick={() => setShowWelcomeDialog(false)}
                          className="text-[#1565d8] text-[15px] font-medium hover:opacity-70 transition-all"
                        >
                          I DECLINE
                        </button>

                        <button
                          onClick={() => setShowWelcomeDialog(false)}
                          className="h-[44px] px-7 rounded-full bg-[#1565d8] text-white text-[15px] font-semibold shadow-[0_8px_18px_rgba(21,101,216,0.28)] hover:scale-105 transition-all duration-300"
                        >
                          I ACCEPT
                        </button>
                      </div>
                    </div>

                    {/* RIGHT LOTTIE */}
                    <div className="relative flex items-center justify-center h-full py-6">
                      <div className="absolute w-[420px] h-[250px] rounded-full bg-[#eceae7]" />

                      <div className="relative z-10 w-[420px]">
                        <Lottie animationData={welcomeAnimation} loop={true} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          <AssistantChat
            open={openAssistant}
            onClose={() => setOpenAssistant(false)}
          />
        </div>
      )}
    </>
  );
}
