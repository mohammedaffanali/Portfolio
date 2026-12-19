"use client";

import { Activity, Ambulance, Cpu, Gamepad2, Layers, MapPin, Mic, ShieldCheck, Sparkles, Sprout } from "lucide-react";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface ProjectBlueprintVisualProps {
  project: ProjectCaseStudy;
  compact?: boolean;
}

/**
 * Renders a crisp, repository-verified visual interface preview for projects
 * without hosted deployment screenshots, using explicit dark-stage colors so
 * readability stays sharp in both Dark and Light site themes.
 */
export function ProjectBlueprintVisual({ project, compact = false }: ProjectBlueprintVisualProps) {
  const padClass = compact ? "p-4 sm:p-5" : "pt-14 pb-12 px-5 sm:px-7";

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(120%_100%_at_80%_10%,#0f2547_0%,#071020_55%,#04070d_100%)] text-[#f1f5f9] ${padClass}`}
    >
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(143,195,230,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(143,195,230,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {project.id === "smart-city-issue-reporter" && <SmartCityVisual />}
      {project.id === "medinova" && <MediNovaVisual />}
      {project.id === "stack-and-bounce-game" && <StackAndBounceVisual />}
      {project.id === "farmer-advisory-chatbot" && <FarmerAdvisoryVisual />}
      {project.id !== "smart-city-issue-reporter" &&
        project.id !== "medinova" &&
        project.id !== "stack-and-bounce-game" &&
        project.id !== "farmer-advisory-chatbot" && <GenericBlueprintVisual project={project} />}
    </div>
  );
}

function SmartCityVisual() {
  const pins = [
    { x: "24%", y: "34%", label: "Pothole", color: "#38bdf8" },
    { x: "56%", y: "26%", label: "Streetlight", color: "#ffb02e" },
    { x: "72%", y: "62%", label: "Water Leak", color: "#60a5fa" },
    { x: "38%", y: "68%", label: "Garbage", color: "#a78bfa" },
  ];

  return (
    <div className="relative z-10 grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
      {/* Left: Geo-Map Visual */}
      <div className="relative min-h-[150px] overflow-hidden rounded-2xl border border-[#38bdf8]/25 bg-[#040a16]/90 p-3.5 sm:col-span-7">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#8fc3e6]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#38bdf8]" />
            ADMIN MAP DASHBOARD
          </span>
          <span className="text-[#94a3b8]">GOOGLE MAPS API</span>
        </div>

        {/* Vector Street Grid */}
        <svg viewBox="0 0 320 170" className="mt-2 h-[calc(100%-1.5rem)] w-full rounded-xl bg-[#071326]">
          <path d="M0 42 H320 M0 96 H320 M0 138 H320" stroke="#1e3a5f" strokeWidth="1.5" />
          <path d="M58 0 V170 M142 0 V170 M228 0 V170 M286 0 V170" stroke="#1e3a5f" strokeWidth="1.5" />
          <path d="M18 154 L142 96 L228 42 L310 22" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 4" fill="none" />
          <circle cx="142" cy="96" r="24" fill="#38bdf8" fillOpacity="0.08" stroke="#38bdf8" strokeOpacity="0.25" />
        </svg>

        {pins.map((pin) => (
          <div
            key={pin.label}
            style={{ left: pin.x, top: pin.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full border border-white/15 bg-[#060d1c]/95 px-2 py-0.5 text-[9px] font-mono shadow-lg"
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: pin.color }} />
            <span className="text-[#e2e8f0]">{pin.label}</span>
          </div>
        ))}
      </div>

      {/* Right: Module Stack & Categories */}
      <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
        <div className="rounded-2xl border border-white/10 bg-[#071122]/90 p-3.5">
          <p className="font-mono text-[10px] tracking-widest text-[#8fc3e6] uppercase">8 Issue Categories</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["Pothole", "Garbage", "Streetlight", "Water Leak", "Sidewalk", "Traffic"].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#38bdf8]/20 bg-[#0c1d38] px-2 py-0.5 font-mono text-[9px] text-[#dbeafe]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#ffb02e]/30 bg-[#091324]/95 p-3.5">
          <p className="font-mono text-[10px] text-[#ffb02e] uppercase">Backend Pipeline</p>
          <p className="mt-1 font-display text-sm font-semibold text-[#f8fafc]">
            React MUI → Express → MySQL
          </p>
          <p className="mt-1 text-[10px] text-[#cbd5e1]">
            Geo-tagged photo reports + Google Auth
          </p>
        </div>
      </div>
    </div>
  );
}

function MediNovaVisual() {
  const wards = [
    { label: "Emergency Dispatch", role: "Triage & Routing", accent: "#a78bfa", width: "78%" },
    { label: "Ambulance Crew", role: "Live Transit HUD", accent: "#38bdf8", width: "64%" },
    { label: "ICU Load-Balance", role: "AI Capacity Sync", accent: "#60a5fa", width: "86%" },
  ];

  return (
    <div className="relative z-10 grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
      <div className="flex flex-col justify-between rounded-2xl border border-[#8b5cf6]/30 bg-[#060d1f]/90 p-3.5 sm:col-span-7">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#c4b5fd]">
            <Activity className="h-3.5 w-3.5 text-[#a78bfa]" />
            HOSPITAL & ICU TELEMETRY
          </span>
          <span className="rounded-full border border-[#8b5cf6]/35 bg-[#8b5cf6]/15 px-2 py-0.5 font-mono text-[9px] text-[#ddd6fe]">
            MULTI-ROLE
          </span>
        </div>

        {/* SVG ECG + Telemetry Bars */}
        <svg viewBox="0 0 280 56" className="my-2 h-12 w-full">
          <path
            d="M0 32 H48 L60 12 L72 48 L84 22 L94 32 H152 L164 8 L176 46 L188 24 L200 32 H280"
            fill="none"
            stroke="#a78bfa"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="space-y-2">
          {wards.map((w) => (
            <div key={w.label} className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-[#f1f5f9]">{w.label}</span>
                <span className="text-[#94a3b8]">{w.role}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#16233d]">
                <div className="h-full rounded-full" style={{ width: w.width, backgroundColor: w.accent }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
        <div className="rounded-2xl border border-white/10 bg-[#081226]/90 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#8fc3e6]">
            <Ambulance className="h-3.5 w-3.5 text-[#38bdf8]" />
            <span>LEAFLET HOSPITAL MAP</span>
          </div>
          <p className="mt-1.5 font-display text-xs font-semibold text-[#f8fafc]">
            Command Palette & Geospatial Routing
          </p>
        </div>

        <div className="rounded-2xl border border-[#8b5cf6]/25 bg-[#0b132b]/90 p-3.5">
          <p className="font-mono text-[10px] text-[#c4b5fd] uppercase">Core Stack</p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#dbeafe]">
            TypeScript · Zustand · React Query · Recharts · Supabase · Zod
          </p>
        </div>
      </div>
    </div>
  );
}

function StackAndBounceVisual() {
  const blocks = [
    { width: "36%", color: "#a78bfa", offset: "translate-x-2" },
    { width: "44%", color: "#818cf8", offset: "-translate-x-1" },
    { width: "52%", color: "#38bdf8", offset: "translate-x-1" },
    { width: "62%", color: "#60a5fa", offset: "translate-x-0" },
  ];

  return (
    <div className="relative z-10 grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
      {/* Left: Phaser 3 Physics Arena */}
      <div className="relative flex min-h-[160px] flex-col justify-between overflow-hidden rounded-2xl border border-[#a78bfa]/30 bg-[#060b1a]/95 p-3.5 sm:col-span-7">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#c4b5fd]">
          <span className="inline-flex items-center gap-1.5">
            <Gamepad2 className="h-3.5 w-3.5 text-[#a78bfa]" />
            PHASER 3 · MATTER.JS
          </span>
          <span className="rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/15 px-2 py-0.5 text-[9px] text-[#7dd3fc]">
            COMBO SYSTEM
          </span>
        </div>

        {/* Physics Ball + Parabolic Arc + Stacked Blocks */}
        <div className="relative mt-2 flex flex-1 flex-col items-center justify-end pb-1">
          <svg viewBox="0 0 220 75" className="h-16 w-full">
            <path
              d="M34 54 Q 76 6 112 42 T 178 24"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.8"
              strokeDasharray="4 4"
            />
            <circle cx="178" cy="24" r="8" fill="#38bdf8" />
            <circle cx="178" cy="24" r="14" fill="#38bdf8" fillOpacity="0.2" />
          </svg>
          <div className="flex w-full flex-col items-center gap-1.5">
            {blocks.map((b, idx) => (
              <div
                key={idx}
                className={`h-3.5 rounded-md border border-white/20 shadow-md ${b.offset}`}
                style={{ width: b.width, backgroundColor: b.color }}
              />
            ))}
            <div className="h-2 w-4/5 rounded-full bg-[#334155]" />
          </div>
        </div>
      </div>

      {/* Right: 4 Scenes & 6 Systems */}
      <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
        <div className="rounded-2xl border border-white/10 bg-[#071122]/90 p-3.5">
          <p className="font-mono text-[10px] text-[#c4b5fd] uppercase">4 Phaser Scenes</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[10px]">
            {["Boot", "MainMenu", "Game", "GameOver"].map((scene) => (
              <span
                key={scene}
                className="rounded-md border border-[#a78bfa]/25 bg-[#121633] px-2 py-1 text-center text-[#ede9fe]"
              >
                {scene}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#38bdf8]/25 bg-[#071326]/90 p-3.5">
          <p className="font-mono text-[10px] text-[#8fc3e6] uppercase">Gameplay Systems</p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#dbeafe]">
            Spawner · ScoreSystem · ParticleManager · AudioManager · CameraEffects
          </p>
        </div>
      </div>
    </div>
  );
}

function FarmerAdvisoryVisual() {
  const waveHeights = [22, 42, 68, 92, 54, 84, 96, 62, 44, 78, 52, 34, 60, 40, 26];

  return (
    <div className="relative z-10 grid h-full grid-cols-1 gap-3 sm:grid-cols-12">
      {/* Left: Voice + AI Pipeline */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#818cf8]/30 bg-[#060d20]/95 p-3.5 sm:col-span-7">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#a5b4fc]">
          <span className="inline-flex items-center gap-1.5">
            <Mic className="h-3.5 w-3.5 text-[#38bdf8]" />
            WHISPER VOICE INPUT
          </span>
          <span className="rounded-full border border-[#818cf8]/35 bg-[#818cf8]/15 px-2 py-0.5 text-[9px] text-[#e0e7ff]">
            MALAYALAM + TEXT
          </span>
        </div>

        {/* Voice Waveform */}
        <div className="my-2 flex h-14 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#09152b] px-4">
          {waveHeights.map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-[#6366f1] to-[#38bdf8]"
              style={{ height: `${h}%`, opacity: 0.7 + (i % 3) * 0.1 }}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <div className="rounded-xl border border-white/10 bg-[#09162e] p-2.5">
            <div className="flex items-center gap-1 font-mono text-[#8fc3e6]">
              <Sparkles className="h-3 w-3" />
              AI ENGINE
            </div>
            <p className="mt-1 text-[#e2e8f0]">OpenAI GPT & Gemini</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#09162e] p-2.5">
            <div className="flex items-center gap-1 font-mono text-[#a5b4fc]">
              <ShieldCheck className="h-3 w-3" />
              OFFLINE MODE
            </div>
            <p className="mt-1 text-[#e2e8f0]">Rule-Based Fallback</p>
          </div>
        </div>
      </div>

      {/* Right: Crop Disease & Flask Admin */}
      <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
        <div className="rounded-2xl border border-white/10 bg-[#071122]/90 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#8fc3e6]">
            <Sprout className="h-3.5 w-3.5 text-[#38bdf8]" />
            <span>CROP & WEATHER</span>
          </div>
          <p className="mt-1.5 font-display text-xs font-semibold text-[#f8fafc]">
            Disease Image Processing & Advisory
          </p>
        </div>

        <div className="rounded-2xl border border-[#818cf8]/25 bg-[#0a1228]/90 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#a5b4fc] uppercase">
            <Cpu className="h-3.5 w-3.5" />
            <span>FLASK + SQLITE</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[#dbeafe]">
            /admin query analytics · Gunicorn + Docker Compose
          </p>
        </div>
      </div>
    </div>
  );
}

function GenericBlueprintVisual({ project }: { project: ProjectCaseStudy }) {
  return (
    <div className="relative z-10 flex h-full flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#7dd3fc]">
          <Layers className="h-3.5 w-3.5" />
          Repository Architecture Preview
        </span>
        <span className="font-mono text-xs text-[#94a3b8]">{project.primaryLanguage}</span>
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#94a3b8]">{project.repoName}</p>
        <p className="mt-2 font-display text-2xl font-bold text-[#f8fafc] sm:text-3xl">{project.title}</p>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {project.architectureHighlights.map((item) => (
          <div key={item} className="rounded-xl border border-white/10 bg-[#0b172c]/90 p-3 text-xs leading-relaxed text-[#e2e8f0]">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
