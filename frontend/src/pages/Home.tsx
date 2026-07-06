import {
  ArrowRight,
  BarChart3,
  Bot,
  ChevronRight,
  LineChart,
  Menu,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Features', href: '#features' },
    { label: 'Brokers', href: '#brokers' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <>
    <div className="min-h-screen overflow-hidden bg-[#f4f9ff] text-slate-900 scroll-smooth">
      {/* Premium Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Main Glow */}
        <div className="absolute left-1/2 top-0 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-sky-300/30 blur-[150px]" />

        {/* Bottom Right */}
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-cyan-300/20 blur-[130px]" />

        {/* Bottom Left */}
        <div className="absolute left-0 bottom-0 h-[350px] w-[350px] rounded-full bg-blue-200/20 blur-[120px]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
          linear-gradient(to right, #60a5fa 1px, transparent 1px),
          linear-gradient(to bottom, #60a5fa 1px, transparent 1px)
        `,
            backgroundSize: '42px 42px',
          }}
        />
      </div>
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-2xl">
        <div className="container mx-auto flex h-16 sm:h-20 items-center justify-between px-4 sm:px-6 lg:px-10">

          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center"
          >
            <img
              src="/logo.png"
              alt="TradexConnects"
              className="w-32 sm:w-40 lg:w-35 h-auto object-contain transition-all duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 px-2 py-2 shadow-lg shadow-sky-100/50 backdrop-blur-2xl">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="cursor-pointer"
              >
                <Button
                  variant="ghost"
                  className="rounded-full px-5 text-sm font-semibold text-slate-600 transition-all duration-300 hover:bg-sky-50 hover:text-sky-600"
                >
                  {item.label}
                </Button>
              </a>
            ))}
          </div>

          {/* Desktop Login */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/login">
              <Button className="h-12 rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-400 px-8 text-base font-bold text-white shadow-xl shadow-sky-300/30 transition-all duration-300 hover:scale-[1.02]">
                Login
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Mobile Right Side */}
          <div className="flex items-center gap-2 lg:hidden">

            <Link to="/login">
              <Button
                size="sm"
                className="h-10 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 text-sm font-semibold text-white"
              >
                Login
              </Button>
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-md"
            >
              <Menu className="h-5 w-5 text-slate-700" />
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-[#f4f9ff]/95 backdrop-blur-2xl lg:hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 shadow-lg shadow-sky-300/30">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>

              <div>
                <h2 className="text-lg font-black text-slate-900">
                  TradexConnects
                </h2>

                <p className="text-xs text-slate-500">
                  Smart Trading Platform
                </p>
              </div>
            </div>

            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <X className="h-5 w-5 text-slate-700" />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3 p-5">
            {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 text-slate-700 shadow-md shadow-sky-100/30 backdrop-blur-xl transition-all duration-300 hover:border-sky-300 hover:bg-white"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="font-medium">{item.label}</span>

                  <ChevronRight className="h-5 w-5 text-slate-400" />
                </a>
              ))}

            {/* Login */}
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="cursor-pointer"
            >
              <Button className="mt-4 h-14 w-full cursor-pointer rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-400 text-base font-bold text-white shadow-2xl shadow-sky-300/30 transition-all duration-300 hover:scale-[1.02]">
                Login
              </Button>
            </Link>
          </div>
        </div>
      )}
      <main>
        {/* Hero */}
        <section className="relative container mx-auto overflow-hidden px-5 py-14 sm:px-6 lg:px-10">
          {/* Background Glow */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-sky-300/20 blur-[120px]" />

            <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-cyan-300/20 blur-[120px]" />
          </div>

          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-12 lg:grid-cols-2">
              {/* LEFT */}
              <div>
                {/* Badge */}
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold text-sky-600 shadow-lg backdrop-blur-xl sm:text-sm">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  Next Generation Trading Infrastructure
                </div>

                {/* Heading */}
                <h1 className="text-4xl font-black leading-[0.95] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl xl:text-7xl">
                  Trade Beyond Limits
                  <span className="mt-2 block bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Like a Pro
                  </span>
                </h1>

                {/* Description */}
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:text-xl">
                  Advanced algorithmic trading platform built for traders,
                  quants, and developers. Connect brokers, automate
                  strategies, and scale with AI.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link to="/login">
                    <Button className="group cursor-pointer h-14 w-full rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-400 px-8 text-base font-bold text-white shadow-2xl shadow-sky-300/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-sky-400/40 sm:w-auto">
                      Start Trading

                      <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>

                {/* Stats */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    ['30+', 'Brokers'],
                    ['100K+', 'Orders'],
                    ['99.9%', 'Uptime'],
                  ].map(([num, label]) => (
                    <div
                      key={label}
                      className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-xl shadow-sky-100/40 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className="text-3xl font-black text-slate-900">
                        {num}
                      </div>

                      <div className="mt-1 text-sm text-slate-500">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT */}
<div className="relative">
  {/* Glow */}
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="h-[420px] w-[420px] rounded-full bg-cyan-300/20 blur-[120px]" />
  </div>

  {/* Main Card */}
  <div className="relative overflow-hidden rounded-[34px] border border-white/60 bg-white/70 p-4 shadow-[0_30px_80px_rgba(14,165,233,0.15)] backdrop-blur-2xl sm:p-5">
    
    {/* Robot Section */}
    <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-gradient-to-br from-sky-100 via-white to-cyan-100 p-4 sm:p-6">
      
      {/* Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.15),transparent_60%)]" />

      {/* Floating Badge */}
      <div className="absolute left-4 top-4 z-20 rounded-2xl border border-white/70 bg-white/80 px-4 py-2 shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 sm:text-sm">
          <Bot className="h-4 w-4 text-sky-500" />
          AI Active
        </div>
      </div>

      {/* ROBOT IMAGE SECTION */}
      <div className="relative flex items-center justify-center py-10">

        {/* Left Floating Card */}
        <div
          className="absolute left-0 top-12 hidden lg:block"
          style={{
            animation: 'float 5s ease-in-out infinite',
          }}
        >
          <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100">
                <Bot className="h-6 w-6 text-sky-500" />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500">
                  AI Accuracy
                </p>

                <h4 className="text-xl font-black text-slate-900">
                  99.9%
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* Main Robot */}
        <div
          className="relative z-10"
          style={{
            animation: 'float 6s ease-in-out infinite',
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 -z-10 flex items-center justify-center">
            <div className="h-[320px] w-[320px] rounded-full bg-cyan-300/30 blur-[100px]" />
          </div>

          {/* REAL ROBOT IMAGE */}
          <img
            src="/images/robot.png"
            alt="Trading Robot"
            className="w-full max-w-[260px] object-contain drop-shadow-[0_25px_45px_rgba(14,165,233,0.25)] sm:max-w-[360px] lg:max-w-[420px]"
          />

        </div>

        {/* Right Floating Card */}
        <div
          className="absolute right-0 bottom-12 hidden lg:block"
          style={{
            animation: 'float 7s ease-in-out infinite',
          }}
        >
          <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100">
                <TrendingUp className="h-6 w-6 text-cyan-500" />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Market Signals
                </p>

                <h4 className="text-xl font-black text-emerald-600">
                  +24.8%
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-lg backdrop-blur-xl">
          <div className="flex items-center gap-2 text-slate-500">
            <Wallet className="h-4 w-4 text-cyan-500" />
            Equity
          </div>

          <h4 className="mt-3 text-2xl font-black text-slate-900">
            ₹8,24,540
          </h4>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-lg backdrop-blur-xl">
          <div className="flex items-center gap-2 text-slate-500">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            P&L
          </div>

          <h4 className="mt-3 text-2xl font-black text-emerald-600">
            +₹1,24,840
          </h4>
        </div>
      </div>
    </div>
  </div>

  {/* Extra Glow */}
  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-300/30 blur-[100px]" />
</div>
            </div>
          </div>

          {/* Floating Animation */}
          <style>
            {`
      @keyframes float {
        0% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-12px);
        }
        100% {
          transform: translateY(0px);
        }
      }
    `}
          </style>
        </section>
        {/* About Section */}
        <section
          id="about"
          className="relative container mx-auto overflow-hidden px-5 py-14 sm:px-6 lg:px-10"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-0 top-20 h-[320px] w-[320px] rounded-full bg-sky-300/20 blur-[120px]" />

            <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-cyan-300/20 blur-[120px]" />
          </div>

          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              {/* LEFT SIDE */}
              <div className="relative">
                {/* Badge */}
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold text-sky-600 shadow-lg backdrop-blur-xl sm:text-sm">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  About TradexConnects
                </div>

                {/* Heading */}
                <h2 className="text-4xl font-black leading-[1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                  Your Strategies,
                  <span className="mt-2 block bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Perfectly Executed
                  </span>
                </h2>

                {/* Description */}
                <p className="mt-7 text-base leading-relaxed text-slate-600 sm:text-lg">
                  TradexConnects is the ultimate platform for executing your
                  trading strategies with precision, automation, and
                  flexibility. Built for modern traders who value speed and
                  performance.
                </p>

                <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                  Whether you're trading stocks, futures, or options,
                  TradexConnects simplifies execution through intelligent AI
                  systems that reduce human error and maximize efficiency.
                </p>

                {/* Sexy Quote Card */}
                <div className="relative mt-10 overflow-hidden rounded-[32px] border border-white/60 bg-white/70 p-6 shadow-2xl shadow-sky-100/40 backdrop-blur-2xl">
                  {/* Glow */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.10),transparent_65%)]" />

                  {/* Robot Glow */}
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-300/30 blur-[80px]" />

                  <div className="relative z-10">
                    <p className="text-lg italic leading-relaxed text-slate-700">
                      "The ability to make quick and accurate decisions using
                      real-time information is essential in financial markets."
                    </p>

                    <div className="mt-5 flex items-center gap-4">
                      {/* Mini Robot */}
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 shadow-xl shadow-sky-300/30"
                        style={{
                          animation: 'float 5s ease-in-out infinite',
                        }}
                      >
                        <svg
                          width="34"
                          height="34"
                          viewBox="0 0 100 100"
                          fill="none"
                        >
                          <rect
                            x="20"
                            y="20"
                            width="60"
                            height="50"
                            rx="14"
                            fill="white"
                          />

                          <circle cx="38" cy="45" r="6" fill="#0ea5e9" />
                          <circle cx="62" cy="45" r="6" fill="#06b6d4" />

                          <rect
                            x="38"
                            y="58"
                            width="24"
                            height="6"
                            rx="3"
                            fill="#38bdf8"
                          />
                        </svg>
                      </div>

                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          Robert Engle
                        </div>

                        <div className="text-sm text-slate-500">
                          Nobel Laureate in Economic Sciences
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  {
                    icon: Bot,
                    title: 'Smart Automation',
                    desc: 'Execute trades automatically using intelligent AI powered systems and strategy automation.',
                    gradient: 'from-sky-400/20 to-cyan-400/20',
                    iconColor: 'text-sky-500',
                    border: 'hover:border-sky-300',
                  },
                  {
                    icon: LineChart,
                    title: 'Live Market Data',
                    desc: 'Track real-time analytics and market insights with blazing fast infrastructure.',
                    gradient: 'from-cyan-400/20 to-blue-400/20',
                    iconColor: 'text-cyan-500',
                    border: 'hover:border-cyan-300',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Risk Management',
                    desc: 'Protect capital intelligently with advanced controls and adaptive risk systems.',
                    gradient: 'from-blue-400/20 to-indigo-400/20',
                    iconColor: 'text-blue-500',
                    border: 'hover:border-blue-300',
                  },
                  {
                    icon: TrendingUp,
                    title: 'Scalable Trading',
                    desc: 'Build and scale modern trading strategies with enterprise-grade execution.',
                    gradient: 'from-purple-400/20 to-pink-400/20',
                    iconColor: 'text-purple-500',
                    border: 'hover:border-purple-300',
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white/70 p-6 shadow-xl shadow-sky-100/40 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-2 ${item.border}`}
                    style={{
                      animation: `float ${5 + index}s ease-in-out infinite`,
                    }}
                  >
                    {/* Glow */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.08),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Icon */}
                    <div
                      className={`relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${item.gradient} shadow-lg`}
                    >
                      <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                    </div>

                    {/* Title */}
                    <h3 className="relative z-10 text-xl font-black text-slate-900">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="relative z-10 mt-4 leading-relaxed text-slate-600">
                      {item.desc}
                    </p>

                    {/* Floating Circle */}
                    <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-sky-200/20 blur-2xl" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Animation */}
          <style>
            {`
      @keyframes float {
        0% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-10px);
        }
        100% {
          transform: translateY(0px);
        }
      }
    `}
          </style>
        </section>
        {/* Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300/20 blur-3xl" />
        </div>

        {/* Services Section */}
        <section
          id="services"
          className="relative overflow-hidden py-16 sm:py-20"
        >
          {/* Background Effects */}
          <div className="absolute left-[-120px] top-[10%] h-[320px] w-[320px] rounded-full bg-sky-300/20 blur-[120px]" />

          <div className="absolute bottom-[-100px] right-[-100px] h-[300px] w-[300px] rounded-full bg-cyan-300/20 blur-[120px]" />

          <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-10">
            {/* Heading */}
            <div className="mx-auto max-w-3xl text-center">
              {/* Badge */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold text-sky-600 shadow-lg backdrop-blur-xl sm:text-sm">
                <Sparkles className="h-4 w-4 animate-pulse" />
                Enterprise Grade Services
              </div>

              {/* Heading */}
              <h2 className="text-4xl font-black leading-[1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Advanced Trading
                <span className="mt-2 block bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Infrastructure
                </span>
              </h2>

              {/* Description */}
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                TradexConnects delivers institutional-grade trading tools,
                automation systems, execution engines, and real-time
                analytics designed for modern traders and quantitative teams.
              </p>
            </div>

            {/* Services Grid */}
            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[
                {
                  icon: Bot,
                  title: 'Algorithmic Trading',
                  desc: 'Automate trading strategies from signal generation to execution and monitoring.',
                  gradient: 'from-sky-400/20 to-cyan-400/20',
                  iconColor: 'text-sky-500',
                  hover: 'hover:border-sky-300',
                },
                {
                  icon: ShieldCheck,
                  title: 'Order Management',
                  desc: 'Manage trades efficiently with smart routing and real-time monitoring.',
                  gradient: 'from-cyan-400/20 to-blue-400/20',
                  iconColor: 'text-cyan-500',
                  hover: 'hover:border-cyan-300',
                },
                {
                  icon: TrendingUp,
                  title: 'Execution Algos',
                  desc: 'Low-latency execution engine for multi-symbol and high-speed trading.',
                  gradient: 'from-blue-400/20 to-indigo-400/20',
                  iconColor: 'text-blue-500',
                  hover: 'hover:border-blue-300',
                },
                {
                  icon: LineChart,
                  title: 'Strategy Builder',
                  desc: 'Create, optimize, and deploy custom quantitative trading systems.',
                  gradient: 'from-indigo-400/20 to-purple-400/20',
                  iconColor: 'text-indigo-500',
                  hover: 'hover:border-indigo-300',
                },
                {
                  icon: Sparkles,
                  title: 'Smart Automation',
                  desc: 'Reduce manual intervention with AI-driven workflows and automation.',
                  gradient: 'from-purple-400/20 to-pink-400/20',
                  iconColor: 'text-purple-500',
                  hover: 'hover:border-purple-300',
                },
                {
                  icon: Wallet,
                  title: 'Trading Terminal',
                  desc: 'Monitor positions, executions, holdings, and analytics from one dashboard.',
                  gradient: 'from-emerald-400/20 to-cyan-400/20',
                  iconColor: 'text-emerald-500',
                  hover: 'hover:border-emerald-300',
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-[32px] border border-slate-200 bg-white/70 p-7 shadow-xl shadow-sky-100/40 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${service.hover}`}
                  style={{
                    animation: `float ${5 + index}s ease-in-out infinite`,
                  }}
                >
                  {/* Glow */}
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-sky-300/20 blur-3xl" />

                    <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-cyan-300/20 blur-3xl" />
                  </div>

                  {/* Top Border */}
                  <div className="absolute left-0 top-0 h-[3px] w-0 bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />

                  {/* Floating Circle */}
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-sky-200/20 blur-2xl" />

                  {/* Icon */}
                  <div
                    className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${service.gradient} shadow-lg`}
                  >
                    <service.icon
                      className={`h-8 w-8 ${service.iconColor}`}
                    />
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="mt-7 text-2xl font-black tracking-tight text-slate-900">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-7 text-slate-600">
                      {service.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-3xl" />
        </div>

        {/* Floating Animation */}
        <style>
          {`
    @keyframes float {
      0% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-10px);
      }
      100% {
        transform: translateY(0px);
      }
    }
  `}
        </style>
        {/* Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300/20 blur-3xl" />
        </div>

        {/* Features Section */}
        <section
          id="features"
          className="relative overflow-hidden py-16 sm:py-20"
        >
          {/* Background Effects */}
          <div className="absolute left-[-120px] top-[10%] h-[320px] w-[320px] rounded-full bg-cyan-300/20 blur-[120px]" />

          <div className="absolute bottom-[-100px] right-[-100px] h-[320px] w-[320px] rounded-full bg-sky-300/20 blur-[120px]" />

          <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-10">
            {/* Heading */}
            <div className="mx-auto max-w-3xl text-center">
              {/* Badge */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold text-sky-600 shadow-lg backdrop-blur-xl sm:text-sm">
                <Sparkles className="h-4 w-4 animate-pulse" />
                Why Traders Choose Us
              </div>

              {/* Heading */}
              <h2 className="text-4xl font-black leading-[1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Built For
                <span className="mt-2 block bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Modern Algo Traders
                </span>
              </h2>

              {/* Description */}
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                TradexConnects combines powerful execution, automation,
                analytics, and broker connectivity into one seamless
                trading ecosystem.
              </p>
            </div>

            {/* Main Layout */}
            <div className="mt-14 grid gap-5 lg:grid-cols-12">
              {/* Left Big Card */}
              <div className="lg:col-span-5">
                <div className="group relative h-full overflow-hidden rounded-[34px] border border-slate-200 bg-white/70 p-6 shadow-2xl shadow-sky-100/40 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-sky-300 sm:p-8">
                  {/* Glow */}
                  <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl" />

                  {/* Top Border */}
                  <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-sky-500 via-cyan-400 to-blue-500" />

                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-600">
                    <TrendingUp className="h-4 w-4" />
                    Enterprise Infrastructure
                  </div>

                  {/* Heading */}
                  <h3 className="mt-8 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                    Ultra Fast
                    <span className="mt-2 block bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
                      Trade Execution
                    </span>
                  </h3>

                  {/* Description */}
                  <p className="mt-6 text-base leading-8 text-slate-600">
                    Execute trades with institutional-grade low latency
                    infrastructure designed for high-frequency strategies,
                    advanced automation, and multi-symbol trading systems.
                  </p>

                  {/* Stats */}
                  <div className="mt-10 grid grid-cols-2 gap-4">
                    {[
                      ['30+', 'Broker APIs'],
                      ['99.9%', 'Execution Accuracy'],
                      ['24/7', 'Monitoring'],
                      ['1ms', 'Signal Engine'],
                    ].map(([num, label]) => (
                      <div
                        key={label}
                        className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-lg backdrop-blur-xl"
                      >
                        <div className="text-3xl font-black text-slate-900">
                          {num}
                        </div>

                        <div className="mt-1 text-sm text-slate-500">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Sexy Robot */}
                  <div className="relative mt-10 flex items-center justify-center">
                    <div className="absolute h-48 w-48 rounded-full bg-cyan-300/20 blur-[80px]" />

                    <div
                      style={{
                        animation: 'float 6s ease-in-out infinite',
                      }}
                    >
                      <svg
                        width="180"
                        height="180"
                        viewBox="0 0 200 200"
                        fill="none"
                      >
                        <defs>
                          <linearGradient
                            id="robotGrad"
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="1"
                          >
                            <stop offset="0%" stopColor="#ffffff" />
                            <stop offset="100%" stopColor="#dbeafe" />
                          </linearGradient>
                        </defs>

                        {/* Shadow */}
                        <ellipse
                          cx="100"
                          cy="175"
                          rx="45"
                          ry="10"
                          fill="#bae6fd"
                          opacity="0.5"
                        />

                        {/* Antenna */}
                        <line
                          x1="100"
                          y1="28"
                          x2="100"
                          y2="12"
                          stroke="#38bdf8"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />

                        <circle cx="100" cy="8" r="8" fill="#06b6d4">
                          <animate
                            attributeName="opacity"
                            values="1;0.3;1"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        </circle>

                        {/* Head */}
                        <rect
                          x="45"
                          y="30"
                          width="110"
                          height="90"
                          rx="28"
                          fill="url(#robotGrad)"
                          stroke="#7dd3fc"
                          strokeWidth="5"
                        />

                        {/* Eyes */}
                        <circle cx="75" cy="70" r="12" fill="#0ea5e9" />
                        <circle cx="125" cy="70" r="12" fill="#06b6d4" />

                        <circle cx="72" cy="66" r="3" fill="white" />
                        <circle cx="122" cy="66" r="3" fill="white" />

                        {/* Mouth */}
                        <rect
                          x="78"
                          y="95"
                          width="44"
                          height="10"
                          rx="5"
                          fill="#38bdf8"
                        />

                        {/* Body */}
                        <rect
                          x="62"
                          y="130"
                          width="76"
                          height="36"
                          rx="16"
                          fill="url(#robotGrad)"
                          stroke="#7dd3fc"
                          strokeWidth="5"
                        />

                        {/* Buttons */}
                        <circle cx="82" cy="148" r="5" fill="#0ea5e9" />
                        <circle cx="100" cy="148" r="5" fill="#06b6d4" />
                        <circle cx="118" cy="148" r="5" fill="#38bdf8" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Cards */}
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    icon: Bot,
                    title: 'AI Automation',
                    desc: 'Automate entries, exits, and complete workflows using intelligent strategy execution.',
                    gradient: 'from-sky-400/20 to-cyan-400/20',
                    iconColor: 'text-sky-500',
                    hover: 'hover:border-sky-300',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Risk Controls',
                    desc: 'Advanced stop loss, hedging, square-off, and exposure management systems.',
                    gradient: 'from-cyan-400/20 to-blue-400/20',
                    iconColor: 'text-cyan-500',
                    hover: 'hover:border-cyan-300',
                  },
                  {
                    icon: LineChart,
                    title: 'Real-Time Analytics',
                    desc: 'Track MTM, positions, execution logs, and portfolio analytics live.',
                    gradient: 'from-blue-400/20 to-indigo-400/20',
                    iconColor: 'text-blue-500',
                    hover: 'hover:border-blue-300',
                  },
                  {
                    icon: Wallet,
                    title: 'Multi Broker',
                    desc: 'Connect and manage multiple broker accounts from one unified dashboard.',
                    gradient: 'from-indigo-400/20 to-purple-400/20',
                    iconColor: 'text-indigo-500',
                    hover: 'hover:border-indigo-300',
                  },
                  {
                    icon: BarChart3,
                    title: 'Webhook Support',
                    desc: 'Integrate TradingView, Chartink, MT4, MT5, Excel, and external systems.',
                    gradient: 'from-purple-400/20 to-pink-400/20',
                    iconColor: 'text-purple-500',
                    hover: 'hover:border-purple-300',
                  },
                  {
                    icon: Users,
                    title: 'Strategy Management',
                    desc: 'Clone, group, optimize, and manage multiple trading strategies effortlessly.',
                    gradient: 'from-emerald-400/20 to-cyan-400/20',
                    iconColor: 'text-emerald-500',
                    hover: 'hover:border-emerald-300',
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white/70 p-6 shadow-xl shadow-sky-100/40 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${item.hover}`}
                    style={{
                      animation: `float ${5 + index}s ease-in-out infinite`,
                    }}
                  >
                    {/* Glow */}
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-cyan-300/20 blur-3xl" />
                    </div>

                    {/* Top Border */}
                    <div className="absolute left-0 top-0 h-[3px] w-0 bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />

                    {/* Icon */}
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${item.gradient} shadow-lg`}
                    >
                      <item.icon
                        className={`h-8 w-8 ${item.iconColor}`}
                      />
                    </div>

                    {/* Content */}
                    <h3 className="mt-7 text-2xl font-black text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-7 text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Panel */}
            <div className="mt-14 overflow-hidden rounded-[34px] border border-slate-200 bg-white/70 p-7 shadow-2xl shadow-sky-100/40 backdrop-blur-2xl sm:p-10">
              <div className="grid items-start gap-10 lg:grid-cols-3">
                {/* Left */}
                <div>
                  <div className="text-sm font-bold uppercase tracking-[0.3em] text-sky-500">
                    Complete Ecosystem
                  </div>

                  <h3 className="mt-4 text-3xl font-black leading-tight text-slate-900">
                    Everything You Need
                    <span className="mt-1 block bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
                      In One Platform
                    </span>
                  </h3>
                </div>

                {/* Center */}
                <div className="space-y-5">
                  {[
                    'Paper Trading & Live Trading',
                    'REST APIs & Webhooks',
                    'Advanced Strategy Builder',
                  ].map((text) => (
                    <div
                      key={text}
                      className="flex items-center gap-3 text-slate-600"
                    >
                      <div className="h-2.5 w-2.5 rounded-full bg-sky-500 shadow-lg shadow-sky-300/50" />

                      {text}
                    </div>
                  ))}
                </div>

                {/* Right */}
                <div className="space-y-5">
                  {[
                    'Real-Time MTM Tracking',
                    'Auto Rollover & Hedging',
                    'Multi Account Support',
                  ].map((text) => (
                    <div
                      key={text}
                      className="flex items-center gap-3 text-slate-600"
                    >
                      <div className="h-2.5 w-2.5 rounded-full bg-cyan-500 shadow-lg shadow-cyan-300/50" />

                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-3xl" />
        </div>

        {/* Floating Animation */}
        <style>
          {`
    @keyframes float {
      0% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-10px);
      }
      100% {
        transform: translateY(0px);
      }
    }
  `}
        </style>

        {/* ========================================= */}
        {/* SUPPORTED BROKERS SECTION */}
        {/* ========================================= */}

        {/* ========================================= */}
        {/* PREMIUM BROKERS SECTION */}
        {/* ========================================= */}
        {/* Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        {/* Brokers Section */}
        <section
          id="brokers"
          className="relative overflow-hidden py-16 sm:py-20"
        >
          {/* Background Glow */}
          <div className="absolute left-[-100px] top-[20%] h-[260px] w-[260px] rounded-full bg-sky-300/20 blur-[120px]" />

          <div className="absolute bottom-[-100px] right-[-100px] h-[260px] w-[260px] rounded-full bg-cyan-300/20 blur-[120px]" />

          <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-10">
            {/* Heading */}
            <div className="mx-auto max-w-3xl text-center">
              {/* Badge */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold text-sky-600 shadow-lg backdrop-blur-xl sm:text-sm">
                <Sparkles className="h-4 w-4 animate-pulse" />
                Broker Integrations
              </div>

              {/* Heading */}
              <h2 className="text-4xl font-black leading-[1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Connect Your
                <span className="mt-2 block bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Favorite Broker
                </span>
              </h2>

              {/* Description */}
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Seamlessly integrate with leading brokers and execute
                trades instantly using our ultra-fast infrastructure.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                ['30+', 'Broker APIs'],
                ['99.9%', 'Execution Success'],
                ['24/7', 'Monitoring'],
              ].map(([num, label]) => (
                <div
                  key={label}
                  className="rounded-[28px] border border-slate-200 bg-white/70 p-5 text-center shadow-xl shadow-sky-100/40 backdrop-blur-2xl"
                >
                  <div className="text-3xl font-black text-slate-900">
                    {num}
                  </div>

                  <div className="mt-2 text-sm font-medium text-slate-500">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Broker Grid */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {[
                {
                  name: 'Angel One',
                  logo: '/images/logos/1.png',
                },
                {
                  name: 'Dhan',
                  logo: '/images/logos/2.png',
                },
                {
                  name: 'Fyers',
                  logo: '/images/logos/3.png',
                },
                {
                  name: 'MStock',
                  logo: '/images/logos/4.png',
                },
                {
                  name: 'Upstox',
                  logo: '/images/logos/5.png',
                },
                {
                  name: 'Zerodha',
                  logo: '/images/logos/6.png',
                },
                {
                  name: 'AliceBlue',
                  logo: '/images/logos/7.png',
                },
                {
                  name: '5Paisa',
                  logo: '/images/logos/8.jpg',
                },
                {
                  name: 'Kotak',
                  logo: '/images/logos/9.png',
                },
                {
                  name: 'Shoonya',
                  logo: '/images/logos/10.jpg',
                },
              ].map((broker, index) => (
                <div
                  key={index}
                  className="group rounded-[28px] border border-slate-200 bg-white p-5 shadow-xl shadow-sky-100/30 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-2xl"
                >
                  {/* Logo */}
                  <div className="flex h-[90px] items-center justify-center rounded-2xl bg-white">
                    <img
                      src={broker.logo}
                      alt={broker.name}
                      className="h-16 w-[120px] object-contain transition-transform duration-300 group-hover:scale-105"                    />
                  </div>

                  {/* Name */}
                  <div className="mt-4 text-center">
                    <h3 className="text-sm font-bold text-slate-700 sm:text-base">
                      {broker.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      API Connected
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        {/* Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        {/* HOW IT WORKS */}
        <section
          id="process"
          className="relative overflow-hidden py-16 sm:py-20"
        >
          {/* Glow */}
          <div className="absolute left-[5%] top-[20%] h-[260px] w-[260px] rounded-full bg-sky-300/20 blur-[120px]" />

          <div className="absolute bottom-[5%] right-[5%] h-[260px] w-[260px] rounded-full bg-cyan-300/20 blur-[120px]" />

          <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-10">
            {/* Heading */}
            <div className="mx-auto max-w-3xl text-center">
              {/* Badge */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold text-sky-600 shadow-lg backdrop-blur-xl sm:text-sm">
                <Sparkles className="h-4 w-4 animate-pulse" />
                Process Flow
              </div>

              {/* Heading */}
              <h2 className="text-4xl font-black leading-[1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                How
                <span className="mt-2 block bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  TradexConnects Works
                </span>
              </h2>

              {/* Description */}
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Execute your trading strategies seamlessly with a fully
                automated and secure execution pipeline.
              </p>
            </div>

            {/* Steps */}
            <div className="relative mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {/* Connection Line */}
              <div className="absolute left-0 top-1/2 hidden h-[2px] w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-slate-200 to-transparent xl:block" />

              {[
                {
                  number: '01',
                  title: 'Run Strategy',
                  desc: 'Launch your strategy using TradingView, APIs, or external systems.',
                  icon: Bot,
                },
                {
                  number: '02',
                  title: 'Pass Signals',
                  desc: 'Signals are securely transferred through webhooks and APIs.',
                  icon: ArrowRight,
                },
                {
                  number: '03',
                  title: 'Process Signals',
                  desc: 'TradexConnects validates and processes execution intelligently.',
                  icon: ShieldCheck,
                },
                {
                  number: '04',
                  title: 'Place Orders',
                  desc: 'Orders are instantly executed in your connected broker terminal.',
                  icon: TrendingUp,
                },
              ].map((step, index) => (
                <div
                  key={index}
                  className="group relative"
                  style={{
                    animation: `float ${5 + index}s ease-in-out infinite`,
                  }}
                >
                  {/* Arrow */}
                  {index !== 3 && (
                    <div className="absolute -right-3 top-1/2 z-20 hidden -translate-y-1/2 xl:flex">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-lg">
                        <ArrowRight className="h-4 w-4 text-sky-500" />
                      </div>
                    </div>
                  )}

                  {/* Card */}
                  <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white/70 p-6 shadow-xl shadow-sky-100/40 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-2 hover:border-sky-300 hover:shadow-2xl">
                    {/* Glow */}
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-cyan-300/20 blur-3xl" />
                    </div>

                    {/* Top Border */}
                    <div className="absolute left-0 top-0 h-[3px] w-0 bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />

                    {/* Icon + Number */}
                    <div className="relative z-10 flex items-center justify-between">
                      {/* Icon */}
                      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-100 to-cyan-100 shadow-lg">
                        <step.icon className="h-7 w-7 text-sky-500" />
                      </div>

                      {/* Number */}
                      <div className="text-3xl font-black text-slate-200">
                        {step.number}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="relative z-10 mt-7 text-2xl font-black text-slate-900">
                      {step.title}
                    </h3>

                    {/* Desc */}
                    <p className="relative z-10 mt-4 text-[15px] leading-7 text-slate-600">
                      {step.desc}
                    </p>

                    {/* Bottom Glow */}
                    <div className="absolute -bottom-10 right-0 h-28 w-28 rounded-full bg-sky-200/20 blur-3xl" />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Glass Panel */}
            <div className="relative mt-12 overflow-hidden rounded-[34px] border border-slate-200 bg-white/70 p-7 shadow-2xl shadow-sky-100/40 backdrop-blur-2xl sm:p-8">
              {/* Glow */}
              <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />

              <div className="grid gap-8 lg:grid-cols-3">
                {/* Left */}
                <div>
                  <div className="text-sm font-bold uppercase tracking-[0.3em] text-sky-500">
                    Smart Execution
                  </div>

                  <h3 className="mt-4 text-3xl font-black leading-tight text-slate-900">
                    Fully Automated
                    <span className="mt-1 block bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
                      Trading Pipeline
                    </span>
                  </h3>
                </div>

                {/* Center */}
                <div className="space-y-5">
                  {[
                    'TradingView Integration',
                    'Webhook Signal Processing',
                    'Fast API Connectivity',
                  ].map((text) => (
                    <div
                      key={text}
                      className="flex items-center gap-3 text-slate-600"
                    >
                      <div className="h-2.5 w-2.5 rounded-full bg-sky-500 shadow-lg shadow-sky-300/50" />

                      {text}
                    </div>
                  ))}
                </div>

                {/* Right */}
                <div className="space-y-5">
                  {[
                    'Real-Time Order Placement',
                    'Secure Broker Authentication',
                    '24/7 Monitoring & Logs',
                  ].map((text) => (
                    <div
                      key={text}
                      className="flex items-center gap-3 text-slate-600"
                    >
                      <div className="h-2.5 w-2.5 rounded-full bg-cyan-500 shadow-lg shadow-cyan-300/50" />

                      {text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        {/* Floating Animation */}
        <style>
          {`
    @keyframes float {
      0% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-10px);
      }
      100% {
        transform: translateY(0px);
      }
    }
  `}
        </style>

        {/* ========================================= */}
        {/* FAQ SECTION */}
        {/* ========================================= */}

        {/* Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        {/* FAQ SECTION */}
        <section
          id="faq"
          className="relative overflow-hidden py-16 sm:py-20"
        >
          {/* Background Glow */}
          <div className="absolute left-[-100px] top-[10%] h-[280px] w-[280px] rounded-full bg-sky-300/20 blur-[120px]" />

          <div className="absolute bottom-[-120px] right-[-100px] h-[280px] w-[280px] rounded-full bg-cyan-300/20 blur-[120px]" />

          <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-10">
            {/* Heading */}
            <div className="mx-auto max-w-3xl text-center">
              {/* Badge */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-xs font-semibold text-sky-600 shadow-lg backdrop-blur-xl sm:text-sm">
                <Sparkles className="h-4 w-4 animate-pulse" />
                Frequently Asked Questions
              </div>

              {/* Heading */}
              <h2 className="text-4xl font-black leading-[1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Everything You Need
                <span className="mt-2 block bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  To Know
                </span>
              </h2>

              {/* Description */}
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Get answers about automation, broker integrations,
                execution speed, APIs, and advanced trading workflows.
              </p>
            </div>

            {/* FAQ Grid */}
            <div className="mt-14 grid gap-5 lg:grid-cols-2">
              {[
                {
                  q: 'What is TradexConnects and how does it work?',
                  a: 'TradexConnects automates trading execution by processing signals from TradingView, APIs, and custom systems directly into your broker account.',
                },
                {
                  q: 'Do I need coding knowledge?',
                  a: 'No. Beginners can automate trades using webhooks while advanced users can integrate APIs and custom strategies.',
                },
                {
                  q: 'Which brokers are supported?',
                  a: 'TradexConnects supports multiple leading brokers with secure API integrations for fast order execution.',
                },
                {
                  q: 'Does the platform support paper trading?',
                  a: 'Yes. You can safely test strategies using paper trading before going live.',
                },
                {
                  q: 'How fast is order execution?',
                  a: 'Our infrastructure is optimized for ultra-fast low-latency order execution and signal processing.',
                },
                {
                  q: 'Can I connect TradingView alerts?',
                  a: 'Absolutely. You can connect TradingView alerts instantly using secure webhook URLs.',
                },
                {
                  q: 'Can I automate stop loss & targets?',
                  a: 'Yes. Advanced order management includes SL, targets, trailing SL, auto square-off, and hedging.',
                },
                {
                  q: 'Is my data secure?',
                  a: 'TradexConnects uses encrypted APIs and enterprise-grade security standards to protect your account.',
                },
              ].map((faq, index) => (
                <details
                  key={index}
                  className="group overflow-hidden rounded-[30px] border border-slate-200 bg-white/70 shadow-xl shadow-sky-100/40 backdrop-blur-2xl transition-all duration-300 open:border-sky-300"
                >
                  {/* Question */}
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-6 sm:p-7">
                    {/* Left */}
                    <div className="flex items-start gap-4">
                      {/* Number */}
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-cyan-100 text-sm font-black text-sky-600 shadow-lg">
                        {(index + 1).toString().padStart(2, '0')}
                      </div>

                      {/* Question */}
                      <h3 className="text-lg font-black leading-relaxed text-slate-900 sm:text-xl">
                        {faq.q}
                      </h3>
                    </div>

                    {/* Icon */}
                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-lg">
                      <span className="absolute h-[2px] w-4 rounded-full bg-slate-700 transition-transform duration-300 group-open:rotate-180" />

                      <span className="absolute h-4 w-[2px] rounded-full bg-slate-700 transition-all duration-300 group-open:h-0" />
                    </div>
                  </summary>

                  {/* Answer */}
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                    <div className="border-t border-slate-200 pt-5">
                      <p className="text-[15px] leading-8 text-slate-600 sm:text-base">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </details>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="relative mt-12 overflow-hidden rounded-[34px] border border-slate-200 bg-white/70 p-7 shadow-2xl shadow-sky-100/40 backdrop-blur-2xl sm:p-8 lg:p-10">
              {/* Glow */}
              <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-cyan-300/20 blur-3xl" />

              <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-sky-300/20 blur-3xl" />

              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
                {/* Left */}
                <div>
                  <div className="text-sm font-bold uppercase tracking-[0.3em] text-sky-500">
                    Need More Help?
                  </div>

                  <h3 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                    Still Have Questions?
                  </h3>

                  <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
                    Our support team is here to help you with broker
                    integrations, APIs, automation workflows, and strategy
                    setup.
                  </p>
                </div>

                {/* Right */}
                <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                  <a
                    href="mailto:support@tradexconnects.com?subject=Support Request"
                    className="flex h-14 cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-400 px-8 text-base font-bold text-white shadow-xl shadow-sky-300/30 transition-all duration-300 hover:scale-[1.02]"
                  >
                    Contact Support
                  </a>

                  <button className="flex h-14 cursor-pointer items-center justify-center rounded-2xl border border-slate-200 bg-white px-8 text-base font-semibold text-slate-700 shadow-lg transition-all duration-300 hover:bg-slate-50">
                    Read Docs
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Separator */}
        <div className="relative container mx-auto px-5 sm:px-6 lg:px-10">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>
      </main>

    </div>
    <Footer />
  </>
  )
}