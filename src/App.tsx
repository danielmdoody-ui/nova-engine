/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Cpu, 
  Zap, 
  Layers, 
  CheckCircle2, 
  Code2, 
  Box, 
  Wind, 
  Globe, 
  Monitor, 
  Smartphone, 
  Gamepad2, 
  Glasses,
  Terminal,
  Search,
  Menu,
  X,
  ArrowRight,
  Shield,
  CreditCard,
  Rocket
} from 'lucide-react';
import { useState, useEffect } from 'react';

const SITE_CONFIG = {
  name: "Nova Engine",
  tagline: "Unreal Performance. Unity Simplicity.",
  description: "The authoritative design specification for the engine that runs on four pillars of performance, accessibility, and modern defaults.",
};

const PILLARS = [
  {
    id: "01",
    title: "Zero-friction onboarding",
    description: "A new project compiles and runs in under 10 seconds. One starter template, sensible defaults, immediate play mode.",
    icon: <Zap className="w-6 h-6" />
  },
  {
    id: "02",
    title: "UE5-class rendering",
    description: "Lumen-style dynamic GI, Nanite-style virtual geometry, and hardware ray tracing, all accessible from a unified editor.",
    icon: <Monitor className="w-6 h-6" />
  },
  {
    id: "03",
    title: "C# as the only language",
    description: "Full .NET 8, NuGet support, async/await, LINQ, hot reload. No proprietary scripting or C++ required from users.",
    icon: <Code2 className="w-6 h-6" />
  },
  {
    id: "04",
    title: "ECS-native scalability",
    description: "The architecture that runs a 10-object prototype scales to 100,000 simulated entities with no migration cliff.",
    icon: <Cpu className="w-6 h-6" />
  }
];

const PLATFORMS = [
  { name: "Windows", icon: <Monitor className="w-5 h-5" /> },
  { name: "macOS", icon: <Globe className="w-5 h-5" /> },
  { name: "Linux", icon: <Terminal className="w-5 h-5" /> },
  { name: "iOS", icon: <Smartphone className="w-5 h-5" /> },
  { name: "Android", icon: <Smartphone className="w-5 h-5" /> },
  { name: "PlayStation 5", icon: <Gamepad2 className="w-5 h-5" /> },
  { name: "Xbox Series X/S", icon: <Gamepad2 className="w-5 h-5" /> },
  { name: "Nintendo Switch 2", icon: <Gamepad2 className="w-5 h-5" /> },
  { name: "WebGPU", icon: <Globe className="w-5 h-5" /> },
  { name: "XR (Metal/OpenXR)", icon: <Glasses className="w-5 h-5" /> },
];

const LAYERS = [
  {
    name: "Layer 1 — User Layer",
    tech: ["C# game scripts (.NET 8)", "NuGet packages", "Nova Asset Store"]
  },
  {
    name: "Layer 2 — Nova Editor",
    tech: ["Multi-viewport Scene Editor", "Visual Shader Graph", "Animation State Machine", "Monaco Code Editor"]
  },
  {
    name: "Layer 3 — Runtime Engine",
    tech: ["Archetype-based ECS", "Fiber-based Job System", "Render Graph API", "Jolt Physics", "FMOD Audio"]
  },
  {
    name: "Layer 4 — HAL & Graphics",
    tech: ["Vulkan", "Metal", "DirectX 12", "WebGPU"]
  }
];

const FEATURES = {
  scripting: [
    { title: "Hot Reload", desc: "Script changes apply in <300ms without stopping play mode." },
    { title: "Burst Compilation", desc: "Subset of C# compiles to SIMD-optimized native code via LLVM." },
    { title: "Source Generators", desc: "Automatically emits serialization, inspector drawers, and network stubs." },
    { title: "Async/Await", desc: "Compiles to native fiber continuations with zero GC allocations in hot paths." }
  ],
  rendering: [
    { title: "Virtual Geometry (VG)", desc: "Nanite-inspired cluster LOD. Geometry streams at screen-resolution density." },
    { title: "Dynamic GI (NovGI)", desc: "Lumen-style radiance cache + screen-space fallback. Real-time GI for any light." },
    { title: "Ray-Traced Shadows", desc: "Hardware RT on DXR/VK. PCSS software fallback for unsupported hardware." },
    { title: "Virtual Texturing", desc: "Runtime virtual texture streaming. No texture memory limits per level." }
  ]
};

const LICENSING = [
  { tier: "Personal", price: "Free", features: "Unlimited projects, full feature set, and zero paywalls." },
  { tier: "Indie", price: "Free", features: "Commercial use included with no subscriptions or hidden fees." },
  { tier: "Studio", price: "Free", features: "Team workflows, source access, and deployment tooling included." },
  { tier: "Enterprise", price: "Free", features: "No royalties, no revenue cut, no license tier upgrades required." }
];

const COMPARISON = [
  { feature: "Scripting Language", unity: "C# (.NET)", unreal: "C++ / Blueprints", nova: "C# (.NET 8)" },
  { feature: "Virtual Geometry", unity: "No", unreal: "Nanite", nova: "VG System" },
  { feature: "Hot Reload", unity: "Partial", unreal: "Slow", nova: "<300 ms" },
  { feature: "Built-in Netcode", unity: "Partial (NGO)", unreal: "Partial", nova: "Full Rollback" },
];

const PLAYER_CODE = `// Components are plain partial structs - no base class needed
[NovaComponent]
public partial struct PlayerMove : IComponent
{
    public float Speed;
    public float JumpForce;
}

[NovaSystem(UpdateIn = SystemGroup.Simulation)]
public partial class PlayerMoveSystem : SystemBase
{
    protected override void OnUpdate()
    {
        var dt = Time.DeltaTime;

        Entities.ForEach((ref Translation pos, 
                           ref Velocity vel, 
                           in PlayerMove move) =>
        {
            var input = Input.GetAxis("Move");
            vel.Linear += input * move.Speed * dt;
        }).ScheduleParallel(); // Auto-parallelised
    }
}`;

const RENDER_CODE = `// Render Graph API Example
var gbuffer = RenderGraph.CreateTexture("GBuffer", RenderFormat.RGBA16F);
var depth   = RenderGraph.CreateTexture("Depth",   RenderFormat.Depth32);

graph.AddPass("GeometryPass", builder => {
    builder.Write(gbuffer, depth);
    builder.Execute(ctx => ctx.DrawRenderers(camera, RenderQueue.Opaque));
});

graph.AddPass("LightingPass", builder => {
    builder.Read(gbuffer, depth);
    builder.Write(hdrTarget);
    builder.Execute(ctx => ctx.Dispatch(lightingShader));
});`;

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-zinc-light font-serif selection:bg-gold selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-border bg-obsidian/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-16 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="text-[11px] uppercase tracking-[0.4em] font-sans text-gold font-semibold">Nova Engine / Foundation</div>
          </div>
          
          <div className="hidden md:flex items-center gap-12 text-[10px] uppercase tracking-[0.2em] font-sans text-zinc-muted">
            {['Pillars', 'Architecture', 'Scripting', 'Rendering', 'Pricing'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`hover:text-zinc-light transition-colors ${activeSection === item.toLowerCase() ? 'text-zinc-light' : ''}`}
              >
                {item}
              </a>
            ))}
          </div>

          <button className="text-[10px] uppercase tracking-[0.3em] font-sans text-zinc-muted hover:text-gold transition-colors">
            Early Access
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-32 pb-20 px-16 overflow-hidden min-h-screen flex flex-col justify-center">
        <div className="absolute top-0 right-0 w-[40vw] h-full flex items-center pointer-events-none opacity-5">
          <div className="[writing-mode:vertical-rl] text-[200px] leading-none font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent tracking-tighter">
            PROTOTYPE
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-start gap-16"
          >
            <div className="w-px h-64 bg-gradient-to-b from-gold to-transparent mt-8 hidden md:block"></div>
            <div>
              <p className="text-[12px] uppercase tracking-[0.5em] font-sans text-zinc-muted mb-8">Specification Ref: v1.0 Alpha</p>
              <h1 className="text-[110px] lg:text-[140px] leading-[0.85] font-light text-[#f4f4f5] -ml-2 mb-12">
                Unreal Performance.<br />
                <span className="italic text-gold italic font-serif">Simplicity</span> Redefined.
              </h1>

              <div className="mt-12 flex flex-col md:flex-row gap-16 items-start">
                <p className="max-w-md text-lg text-zinc-muted leading-relaxed font-light font-serif pr-8">
                  {SITE_CONFIG.description} All design decisions, APIs, and architecture described here are canonical.
                </p>
                
                <div className="pt-4">
                  <button className="flex items-center gap-4 text-[10px] uppercase font-sans tracking-[0.3em] text-gold border-b border-gold/30 pb-2 hover:border-gold transition-all">
                    Full Design Spec <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pillars Section */}
      <section id="pillars" className="py-40 px-16 border-t border-zinc-border bg-obsidian">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {PILLARS.map((pillar) => (
              <motion.div 
                key={pillar.id}
                className="group flex flex-col gap-8 opacity-80 hover:opacity-100 transition-opacity"
              >
                <div className="flex flex-col gap-4">
                  <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-zinc-muted block font-semibold">{pillar.id} / {pillar.title.split(' ')[0]}</span>
                  <div className="h-px w-8 bg-gold opacity-30 group-hover:w-full transition-all duration-700"></div>
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="text-xl font-light text-zinc-light leading-tight italic">{pillar.title}</h3>
                  <p className="text-[14px] text-zinc-muted leading-relaxed font-sans pr-4">{pillar.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-40 pt-20 border-t border-zinc-border flex flex-wrap gap-x-20 gap-y-8 justify-between opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-1000">
            {PLATFORMS.slice(0, 5).map((p) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="text-[9px] font-sans font-bold uppercase tracking-[0.4em]">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-40 px-16 relative border-t border-zinc-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.5em] font-sans text-zinc-muted mb-8">Lower Level HAL</p>
            <h2 className="text-7xl font-light italic mb-12 text-[#f4f4f5]">Layered Design<br />Architecture</h2>
            <p className="text-zinc-muted mb-20 max-w-md font-sans text-[15px] leading-relaxed">Nova is structured for extreme cache-friendly performance, utilizing a strict hierarchical decoupling of the user layer from the core runtime engine.</p>
            
            <div className="flex flex-col">
              {LAYERS.map((layer, i) => (
                <div key={layer.name} className="group border-t border-zinc-border py-12 transition-colors">
                  <div className="flex items-start justify-between gap-8">
                    <div className="flex-1">
                      <h4 className="text-[10px] font-sans uppercase tracking-[0.3em] mb-4 text-zinc-muted group-hover:text-gold transition-colors">{layer.name}</h4>
                      <div className="flex flex-wrap gap-x-8 gap-y-4">
                        {layer.tech.map(t => (
                          <span key={t} className="text-sm font-light text-zinc-light opacity-60 italic">{t}</span>
                        ))}
                      </div>
                    </div>
                    <span className="text-zinc-border font-sans text-4xl font-light">0{i+1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/5] bg-obsidian border border-zinc-border overflow-hidden flex items-center justify-center p-20 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(to right, #c5a059 1px, transparent 1px), linear-gradient(to bottom, #c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
             <div className="relative z-10 w-full flex flex-col gap-6">
                {[4,3,2,1].map((n) => (
                  <motion.div 
                    key={n}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: n * 0.1 }}
                    className="p-10 border border-zinc-border flex items-center justify-between"
                  >
                    <span className="text-[10px] font-sans uppercase tracking-[0.4em] text-zinc-muted italic">Block Phase 0{n}</span>
                    <div className="w-2 h-2 bg-gold/40"></div>
                  </motion.div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Scripting Section */}
      <section id="scripting" className="py-40 px-16 bg-obsidian border-t border-zinc-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-32">
            <div className="flex-1">
              <p className="text-[11px] uppercase tracking-[0.5em] font-sans text-zinc-muted mb-8">Scripting Protocol</p>
              <h3 className="text-7xl font-light italic mb-16 text-[#f4f4f5]">Pure .NET 8.</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {FEATURES.scripting.map(f => (
                  <div key={f.title} className="group">
                    <h4 className="text-[10px] font-sans font-bold uppercase mb-4 text-gold tracking-widest">{f.title}</h4>
                    <p className="text-[14px] text-zinc-muted leading-relaxed font-sans pr-8">{f.desc}</p>
                    <div className="h-px w-0 bg-gold/20 group-hover:w-full transition-all mt-4"></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="border border-zinc-border bg-obsidian shadow-3xl">
                <div className="px-8 py-6 flex items-center justify-between border-b border-zinc-border">
                  <span className="text-[10px] font-sans text-zinc-muted font-bold uppercase tracking-[0.3em]">Module / PlayerMove.cs</span>
                  <div className="w-1.5 h-1.5 bg-gold/40 rounded-full"></div>
                </div>
                <pre className="p-8 text-[13px] font-mono overflow-x-auto text-zinc-light/70 leading-relaxed bg-[#0a0a0a]">
                  <code>{PLAYER_CODE}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rendering Section */}
      <section id="rendering" className="py-40 px-16 border-t border-zinc-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
             <div className="order-2 lg:order-1">
                <div className="border border-zinc-border bg-obsidian shadow-3xl">
                  <div className="px-8 py-6 flex items-center justify-between border-b border-zinc-border">
                    <span className="text-[10px] font-sans text-gold font-bold uppercase tracking-[0.3em]">Pipeline / Workflow</span>
                  </div>
                  <pre className="p-8 text-[13px] font-mono overflow-x-auto text-gold/60 leading-relaxed bg-[#0a0a0a]">
                    <code>{RENDER_CODE}</code>
                  </pre>
                </div>
             </div>

             <div className="order-1 lg:order-2">
                <p className="text-[11px] uppercase tracking-[0.5em] font-sans text-zinc-muted mb-8">Graphics Pipeline</p>
                <h3 className="text-7xl font-light italic mb-12 text-[#f4f4f5]">Advanced <br />Rasterization.</h3>
                <p className="text-zinc-muted mb-20 font-sans text-[15px] leading-relaxed">A deferred + forward hybrid pipeline that leverages Nanite-inspired cluster LOD and real-time Lumen-fidelity global illumination.</p>
                
                <div className="flex flex-col gap-12">
                   {FEATURES.rendering.map(f => (
                     <div key={f.title} className="flex gap-8 group">
                        <div className="text-[10px] font-sans text-zinc-border font-bold uppercase mt-1">Def</div>
                        <div>
                          <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest mb-3 text-zinc-light">{f.title}</h4>
                          <p className="text-[13px] text-zinc-muted leading-relaxed font-sans">{f.desc}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-40 px-16 border-t border-zinc-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-32">
            <p className="text-[11px] uppercase tracking-[0.5em] font-sans text-zinc-muted mb-8">Economic Model</p>
            <h3 className="text-6xl font-light italic text-[#f4f4f5]">Completely Free. Forever.</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-border border border-zinc-border">
            {LICENSING.map((plan) => (
              <div key={plan.tier} className="bg-obsidian p-12 flex flex-col gap-10 hover:bg-zinc-border/5 transition-all group">
                <div className="flex flex-col gap-2">
                  <h4 className="text-[10px] font-sans font-black uppercase tracking-[0.4em] text-zinc-muted group-hover:text-gold transition-colors">{plan.tier}</h4>
                  <div className="text-4xl font-light italic text-gold">{plan.price}</div>
                </div>
                <p className="text-[13px] text-zinc-muted font-sans leading-relaxed flex-1 h-32 pr-4">{plan.features}</p>
                <button className="text-[9px] uppercase font-sans tracking-[0.3em] font-bold text-zinc-light border-b border-zinc-border pb-2 inline-block w-fit group-hover:border-gold transition-all">
                  Start Free
                </button>
              </div>
            ))}
          </div>

          <div className="mt-40 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-zinc-border text-[9px] uppercase font-sans font-black tracking-[0.4em] text-zinc-muted italic text-left">
                  <th className="py-10 px-8">Capability</th>
                  <th className="py-10 px-8">Unity 6</th>
                  <th className="py-10 px-8">Unreal 5</th>
                  <th className="py-10 px-8 text-gold">Nova</th>
                </tr>
              </thead>
              <tbody className="text-[13px] font-sans">
                {COMPARISON.map((row) => (
                  <tr key={row.feature} className="border-b border-zinc-border/50 hover:bg-zinc-border/5 transition-colors">
                    <td className="py-10 px-8 font-bold uppercase tracking-[0.2em] text-[10px] text-zinc-muted">{row.feature}</td>
                    <td className="py-10 px-8 text-zinc-muted/60">{row.unity}</td>
                    <td className="py-10 px-8 text-zinc-muted/60">{row.unreal}</td>
                    <td className="py-10 px-8 text-gold italic font-serif">{row.nova}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-16 border-t border-zinc-border bg-obsidian">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-20">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <div className="text-[13px] uppercase tracking-[0.5em] font-sans text-gold font-bold italic">Nova Engine</div>
              <p className="text-[10px] text-zinc-muted uppercase tracking-[0.3em] leading-loose max-w-xs font-sans">
                Canonical Design Spec / Foundation Archive <br />
                Established for the Next Era of Creation.
              </p>
            </div>
            
            <div className="flex gap-20">
              <div>
                <div className="text-[9px] uppercase tracking-widest text-zinc-muted mb-2 font-sans">Protocol</div>
                <div className="text-[12px] font-sans text-gold">L3 Distributed System</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="w-16 h-px bg-zinc-border"></div>
            <div className="text-[10px] uppercase tracking-[0.5em] font-sans text-zinc-muted">Architect Archive 2026</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
