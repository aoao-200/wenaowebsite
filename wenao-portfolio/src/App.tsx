import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Mail, ChevronDown, ArrowRight, ExternalLink, Globe, Cpu, BarChart, Search, Award, GraduationCap, Camera, FileText, Users, Layers, TrendingUp
} from 'lucide-react';

import HlsVideo from './components/HlsVideo';
import { internshipDetails, projectDetails, espfData } from './constants';

// --- 全局样式 ---
const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap');
    
    :root {
      --background: 0 0% 0%;
      --foreground: 0 0% 100%;
      --muted: 0 0% 15%;
      --muted-foreground: 0 0% 65%;
      --hero-subtitle: 210 17% 95%;
    }

    body {
      background-color: hsl(var(--background));
      color: hsl(var(--foreground));
      font-family: 'Inter', sans-serif;
      margin: 0;
      overflow: hidden; 
    }

    .font-serif-italic {
      font-family: 'Instrument Serif', serif;
      font-style: italic;
    }

    .liquid-glass {
      background: rgba(255, 255, 255, 0.01);
      background-blend-mode: luminosity;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
      position: relative;
      overflow: hidden;
    }

    .liquid-glass::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1.4px;
      background: linear-gradient(180deg,
        rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 20%,
        rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%,
        rgba(255,255,255,0.1) 80%, rgba(255,255,255,0.4) 100%);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      pointer-events: none;
    }

    .bg-video-container {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      overflow: hidden;
    }
    
    .bg-video-container video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: grayscale(100%) contrast(110%) brightness(0.4);
    }

    .score-badge {
      font-size: 10px;
      padding: 2px 8px;
      background: rgba(255,255,255,0.08);
      border-radius: 4px;
      color: rgba(255,255,255,0.7);
      border: 1px solid rgba(255,255,255,0.05);
    }

    .custom-scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
  `}} />
);

// --- 页面动画配置 ---
const pageVariants = {
  initial: (direction: number) => ({
    y: direction > 0 ? '100%' : '-100%',
    opacity: 0,
    filter: 'blur(10px)',
    scale: 1.05
  }),
  animate: {
    y: 0,
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1]
    }
  },
  exit: (direction: number) => ({
    y: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    filter: 'blur(10px)',
    scale: 0.95,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1]
    }
  })
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeInternship, setActiveInternship] = useState<string | null>(null);
  const [previewMedia, setPreviewMedia] = useState<any>(null);
  const [activeProject, setActiveProject] = useState<string | null>(null);
  
  // 新增 ESPF 交互状态
  const [activeEspf, setActiveEspf] = useState(0);

  const navItems = [
    { label: "关于我", id: 0 },
    { label: "学习经历", id: 1 },
    { label: "核心能力", id: 2 },
    { label: "增长实战", id: 3 },
    { label: "项目策展", id: 4 },
    { label: "镜头之外", id: 5 },
    { label: "找我聊聊", id: 6 }
  ];

  const paginate = useCallback((newDirection: number) => {
    if (isAnimating) return;
    const nextStep = currentPage + newDirection;
    if (nextStep >= 0 && nextStep < navItems.length) {
      setDirection(newDirection);
      setCurrentPage(nextStep);
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 1200); 
    }
  }, [currentPage, isAnimating, navItems.length]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (activeInternship || activeProject || previewMedia) return;
      if (Math.abs(e.deltaY) < 10) return;
      
      // 当在镜头之外页面时，如果用户在滚动该页面的内容，不触发整页翻页
      const isScrollableSection = currentPage === 5;
      if (isScrollableSection) {
        const target = (e.target as HTMLElement).closest('.custom-scrollbar');
        if (target) {
          const isAtTop = target.scrollTop === 0;
          const isAtBottom = Math.abs(target.scrollHeight - target.scrollTop - target.clientHeight) < 1;
          
          if (e.deltaY > 0 && !isAtBottom) return;
          if (e.deltaY < 0 && !isAtTop) return;
        }
      }

      if (e.deltaY > 20) paginate(1);
      if (e.deltaY < -20) paginate(-1);
    };
    window.addEventListener('wheel', handleWheel);
    return () => window.removeEventListener('wheel', handleWheel);
  }, [paginate, activeInternship, activeProject, previewMedia, currentPage]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black text-white">
      <GlobalStyles />

      <AnimatePresence mode="wait">
        {currentPage > 0 && currentPage < 6 && (
          <motion.div 
            key="global-video-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="bg-video-container"
          >
            <HlsVideo url="https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8" />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60" />
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed top-0 left-0 w-full z-[100] px-8 md:px-20 py-8 flex justify-between items-center bg-transparent pointer-events-none">
        <div className="flex items-center gap-16 pointer-events-auto">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { setDirection(-1); setCurrentPage(0); }}>
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 border-2 border-white/40 rounded-full group-hover:scale-110 transition-transform duration-500" />
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
            <span className="font-bold tracking-tighter text-xl uppercase">Wenao.</span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item, i) => (
              <React.Fragment key={item.id}>
                <button 
                  onClick={() => { setDirection(item.id > currentPage ? 1 : -1); setCurrentPage(item.id); }}
                  className={`text-[10px] font-bold tracking-[0.15em] transition-all duration-300 relative py-2 uppercase ${currentPage === item.id ? 'text-white' : 'text-white/40 hover:text-white/80'}`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <motion.div layoutId="nav-underline" className="absolute bottom-0 left-0 w-full h-[1.5px] bg-white" />
                  )}
                </button>
                {i < navItems.length - 1 && <span className="text-[6px] text-white/10">•</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <div 
            className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
            onClick={() => { setDirection(1); setCurrentPage(6); }}
          >
             <Mail size={16} />
          </div>
        </div>
      </nav>

      {/* 侧边进度指示器 */}
      <div className="fixed right-10 top-1/2 -translate-y-1/2 z-[80] flex flex-col gap-6">
        {navItems.map((item, i) => (
          <button 
            key={i} 
            onClick={() => { setDirection(i > currentPage ? 1 : -1); setCurrentPage(i); }}
            className={`group relative flex items-center justify-end`}
          >
            <span className={`absolute right-6 text-[9px] font-bold uppercase tracking-widest transition-all duration-500 opacity-0 group-hover:opacity-40 pr-2 whitespace-nowrap`}>
               {item.label}
            </span>
            <div className={`w-[2px] transition-all duration-700 ${currentPage === i ? 'h-10 bg-white' : 'h-2 bg-white/20 hover:bg-white/40'}`} />
          </button>
        ))}
      </div>

      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentPage}
          custom={direction}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="absolute inset-0 w-full h-full"
        >
          {/* 首页 (id: 0) */}
          {currentPage === 0 && (
            <section className="h-full flex flex-col items-center justify-center text-center px-6">
              <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale contrast-125 z-0">
                <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-[1]" />
              <div className="relative z-10 space-y-8 mt-12">
                <div className="flex items-center justify-center -space-x-3">
                   {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-neutral-800" />)}
                   <span className="ml-6 text-[9px] tracking-[0.4em] font-bold text-white/40 uppercase">CONTENT · AI · GLOBAL GROWTH</span>
                </div>
                <h1 className="text-6xl md:text-[7.5rem] font-medium tracking-[-0.05em] leading-[0.9]">
                  Create <span className="font-serif-italic font-normal">Stories</span> <br />
                  with Wenao
                </h1>
                <p className="text-base md:text-lg text-[hsl(var(--hero-subtitle))] max-w-2xl mx-auto font-light leading-relaxed opacity-80">
                  伍文奥 · 新闻传播学硕士，内容增长与海外传播实践者。<br/>
                  用 AI 提升内容生产效率，用数据理解用户，也用镜头讲好跨文化故事。
                </p>
                <div className="pt-8">
                   <div className="liquid-glass rounded-full p-1.5 max-w-lg mx-auto flex items-center pr-4 shadow-2xl">
                    <input type="text" placeholder="lorena@tongji.edu.cn" className="bg-transparent flex-1 px-8 outline-none text-sm font-light italic" readOnly />
                    <button 
                      onClick={() => { setDirection(1); setCurrentPage(6); }}
                      className="bg-white text-black text-[9px] font-bold px-8 py-3.5 rounded-full uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              </div>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-12 opacity-30">
                <ChevronDown size={24} />
              </motion.div>
            </section>
          )}

          {/* 学习经历 (id: 1) */}
          {currentPage === 1 && (
            <section className="h-full flex items-center justify-center px-12 md:px-24 relative z-10">
              <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-16 xl:gap-24 items-center relative z-20">
                <div className="space-y-16">
                  <div className="space-y-4">
                    <span className="text-[10px] tracking-[5px] uppercase text-white/40 font-bold flex items-center gap-3">
                      <GraduationCap size={16}/> Academic Journey
                    </span>
                    <h2 className="text-5xl md:text-7xl font-medium tracking-tight">学习 <span className="font-serif-italic">经历</span></h2>
                  </div>
                  <div className="space-y-12">
                    <div className="relative group">
                      <div className="absolute -left-6 top-0 bottom-0 w-[1px] bg-white/10 group-hover:bg-white/40 transition-colors" />
                      <div className="space-y-4 pl-4">
                        <div className="flex justify-between items-end">
                          <h3 className="text-3xl font-medium">同济大学 · 硕士</h3>
                          <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">2024.09 - 至今</span>
                        </div>
                        <p className="text-neutral-500 text-sm font-serif-italic italic">艺术与传媒学院 / 新闻传播学专业</p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <span className="score-badge">设计 95</span>
                          <span className="score-badge">媒体与传播 96</span>
                          <span className="score-badge">数字媒体技术 96</span>
                          <span className="score-badge">公关传播与危机管理 97</span>
                        </div>
                      </div>
                    </div>
                    <div className="relative group">
                      <div className="absolute -left-6 top-0 bottom-0 w-[1px] bg-white/10 group-hover:bg-white/40 transition-colors" />
                      <div className="space-y-4 pl-4">
                        <div className="flex justify-between items-end">
                          <h3 className="text-3xl font-medium">湖南理工大学 · 本科</h3>
                          <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">2020.09 - 2024.06</span>
                        </div>
                        <p className="text-neutral-500 text-sm font-serif-italic italic">新闻传播学院 / 广告学专业（省级重点专业）</p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <span className="score-badge">内容运营 97</span>
                          <span className="score-badge">广告设计 98</span>
                          <span className="score-badge">广告学概论 96</span>
                          <span className="score-badge">平面设计 96</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-6 relative">
                  <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/5 rounded-full blur-3xl opacity-50 pointer-events-none" />
                  <div className="flex items-center gap-3 text-white/40 mb-4">
                     <Award size={16} />
                     <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Campus Impact & Leadership</span>
                  </div>
                  <div className="liquid-glass p-5 rounded-[2rem] border border-white/10 flex flex-col xl:flex-row gap-5 items-start xl:items-center group">
                     <div 
                        className="w-full xl:w-32 aspect-video xl:aspect-square rounded-xl overflow-hidden shrink-0 cursor-pointer"
                        onClick={() => setPreviewMedia({ type: 'image', src: 'https://i.postimg.cc/FsnDdwwk/jie-ping2026-05-04-19-18-39.png' })}
                     >
                       <img src="https://i.postimg.cc/FsnDdwwk/jie-ping2026-05-04-19-18-39.png" alt="校研究生会" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                     </div>
                     <div>
                        <h4 className="text-lg font-medium mb-2">校研究生会 · 志愿实践部部长</h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">统筹学院公众号内容运营、活动策划与执行，带领团队成功策划多场校园活动，提升了账号活跃度与学院品牌曝光。</p>
                     </div>
                  </div>
                  <div className="liquid-glass p-5 rounded-[2rem] border border-white/10 flex flex-col xl:flex-row gap-5 items-start xl:items-center group">
                     <div 
                        className="w-full xl:w-32 aspect-video xl:aspect-square rounded-xl overflow-hidden shrink-0 cursor-pointer"
                        onClick={() => setPreviewMedia({ type: 'image', src: 'https://i.postimg.cc/XNtgn955/jie-ping2026-05-04-19-19-23.png' })}
                     >
                       <img src="https://i.postimg.cc/XNtgn955/jie-ping2026-05-04-19-19-23.png" alt="校新媒体中心" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                     </div>
                     <div>
                        <h4 className="text-lg font-medium mb-2">校新媒体中心 · 部长 (3年)</h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">负责微信公众号内容创作与运营，产出 27 篇校园爆款（最高 2.1w 阅读），任内粉丝从 4k+ 增至 1.3w+，平均阅读 4200+，成功提高内容影响力与用户粘性。</p>
                     </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 核心能力 (id: 2) */}
          {currentPage === 2 && (
            <section className="h-full flex items-center justify-center px-12 relative z-10">
              <div className="max-w-7xl w-full">
                <div className="mb-20 text-center space-y-4">
                  <span className="text-[10px] tracking-[5px] uppercase text-neutral-500 block">Skills & Quantitative Impact</span>
                  <h2 className="text-7xl font-medium tracking-tight">核心 <span className="font-serif-italic font-normal">能力</span></h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { t: "海外内容增长", d: "熟悉 FB、IG、TikTok 逻辑，参与从 0 到 30k+ 粉丝增长，播放突破 200w+。", icon: <Globe className="text-white/40"/> },
                    { t: "AI 内容生产", d: "熟练使用 Coze、SD、Sora 等，搭建素材自动化生产流程，提升产出效率。", icon: <Cpu className="text-white/40"/> },
                    { t: "数据驱动运营", d: "具备 A/B 测试、内容复盘与转化优化经验，整理 2000+ 用户线索并优化转化。", icon: <BarChart className="text-white/40"/> }
                  ].map((skill, i) => (
                    <div key={i} className="liquid-glass p-12 rounded-[3.5rem] space-y-6 group hover:-translate-y-2 transition-all duration-500 border border-white/5">
                      <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center">{skill.icon}</div>
                      <h3 className="text-2xl tracking-tight">{skill.t}</h3>
                      <p className="text-neutral-500 text-sm leading-relaxed italic">{skill.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 增长实战 (id: 3) */}
          {currentPage === 3 && (
            <section className="h-full flex items-center justify-center px-12 relative z-10">
              <div className="max-w-7xl w-full">
                <div className="mb-12">
                  <span className="text-xs tracking-[4px] uppercase text-white/30 font-bold block mb-4">Professional Record</span>
                  <h2 className="text-6xl font-medium">增长 <span className="font-serif-italic">实战</span></h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {Object.keys(internshipDetails).map((key) => (
                    <motion.div key={key} onClick={() => setActiveInternship(key)} whileHover={{ y: -10 }} className="relative group cursor-pointer">
                      <div className="liquid-glass rounded-[3.5rem] h-full border border-white/5 transition-all duration-700 group-hover:bg-white/[0.03] group-hover:border-white/20 overflow-hidden flex flex-col">
                        <div className="relative h-48 overflow-hidden shrink-0">
                          <img src={(internshipDetails as any)[key].cover} alt={(internshipDetails as any)[key].title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                          <div className="absolute bottom-5 left-6 right-6 flex justify-between items-end">
                            <div><p className="text-[9px] text-white/50 uppercase tracking-[0.2em] mb-1">{(internshipDetails as any)[key].period}</p><h3 className="text-2xl font-medium tracking-tight leading-tight">{(internshipDetails as any)[key].title}</h3></div>
                            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 shrink-0"><ArrowRight size={18} className="group-hover:rotate-[-45deg] transition-transform" /></div>
                          </div>
                        </div>
                        <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                          <p className="text-sm text-neutral-500 leading-relaxed italic line-clamp-3">{(internshipDetails as any)[key].description}</p>
                          <div className="flex flex-wrap gap-2">
                            {(internshipDetails as any)[key].tags.map((tag: string) => (
                              <span key={tag} className="text-[8px] border border-white/10 px-3 py-1 rounded-full text-white/30 uppercase tracking-widest">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 项目案例 (id: 4) */}
          {currentPage === 4 && (
            <section className="h-full flex items-center justify-center px-12 relative z-10">
              <div className="max-w-7xl w-full">
                <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                  <div>
                    <span className="text-xs tracking-[4px] uppercase text-white/30 font-bold block mb-4">Selected Projects</span>
                    <h2 className="text-6xl font-medium">项目 <span className="font-serif-italic">案例</span></h2>
                  </div>
                  <p className="text-neutral-500 text-sm leading-relaxed max-w-md">从内容产品调研、品牌合作到城市创意策划，记录我在调研洞察与项目执行中的实践路径。</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
                  {Object.entries(projectDetails).map(([key, project]: [string, any], index) => (
                    <motion.div
                      key={key}
                      whileHover={{ y: -8 }}
                      onClick={() => setActiveProject(key)}
                      className={`group cursor-pointer ${index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}
                    >
                      <div className={`liquid-glass border border-white/5 rounded-[2.5rem] p-7 h-full min-h-[230px] flex flex-col justify-between transition-all duration-500 group-hover:bg-white/[0.04] group-hover:border-white/20 ${index === 0 ? "min-h-[470px]" : ""}`}>
                        <div className="space-y-6">
                          <div className="flex items-start justify-between gap-4">
                            <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 group-hover:bg-white group-hover:text-black transition-all duration-500">
                              {index === 0 ? <Layers size={18} /> : <Award size={18} />}
                            </div>
                            <span className="text-[9px] text-white/25 uppercase tracking-[0.25em]">Case 0{index + 1}</span>
                          </div>
                          <div>
                            <h3 className={`${index === 0 ? "text-3xl" : "text-xl"} font-medium leading-tight mb-3 group-hover:text-white`}>{project.title}</h3>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-white/35 mb-4 font-bold">{project.role}</p>
                            <p className={`${index === 0 ? "text-sm" : "text-xs"} text-neutral-500 leading-relaxed italic line-clamp-4`}>{project.highlight}</p>
                            {index === 0 && project.flow && (
                              <div className="pt-8">
                                <div className="text-[9px] uppercase tracking-[0.25em] text-white/25 mb-5">Research Flow</div>
                                <div className="space-y-3">
                                  {project.flow.map((step: string, i: number) => (
                                    <div key={i} className="flex items-center gap-3 group/flow">
                                      <div className="w-7 h-7 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-[10px] text-white/40 shrink-0">{i + 1}</div>
                                      <div className="flex-1 h-[1px] bg-white/10" />
                                      <div className="text-xs text-neutral-400 whitespace-nowrap group-hover/flow:text-white transition-colors">{step}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="space-y-5 mt-8">
                          {index === 0 && project.metrics && (
                            <div className="grid grid-cols-3 gap-3">
                              {project.metrics.map((metric: any, i: number) => (
                                <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-3 text-center">
                                  <p className="text-lg font-serif-italic">{metric.value}</p>
                                  <p className="text-[8px] text-white/30 uppercase tracking-widest mt-1 leading-none">{metric.label}</p>
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="flex flex-wrap gap-2">
                            {project.tags.slice(0, index === 0 ? 4 : 2).map((tag: string) => (
                              <span key={tag} className="text-[8px] border border-white/10 px-3 py-1 rounded-full text-white/35 uppercase tracking-widest">{tag}</span>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 text-white/35 group-hover:text-white transition-colors">
                            <span className="text-[9px] font-bold uppercase tracking-[0.2em]">View Case</span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 镜头之外 (id: 5) */}
          {currentPage === 5 && (
            <section className="h-full w-full flex items-center justify-center px-8 md:px-12 lg:px-20 relative z-10 overflow-y-auto custom-scrollbar">
              <div className="max-w-6xl w-full grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-center py-20 min-h-full">
                <div 
                  className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl cursor-pointer group order-2 lg:order-1"
                  onClick={() => setPreviewMedia({ type: 'image', src: espfData[activeEspf].img })}
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeEspf}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      src={espfData[activeEspf].img}
                      alt={espfData[activeEspf].title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-10 left-10 pointer-events-none">
                    <div className="text-[10px] tracking-[4px] text-white/50 uppercase mb-2">ESPF · 0{activeEspf + 1}</div>
                    <div className="text-4xl font-serif-italic">{espfData[activeEspf].tag}</div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                    <Search size={20} className="text-white" />
                  </div>
                </div>
                <div className="flex flex-col justify-center order-1 lg:order-2">
                  <h1 className="text-5xl md:text-[64px] font-extrabold tracking-tight mb-4 leading-[1.1]">
                    镜头之外的<span className="font-serif-italic font-normal">我</span>
                  </h1>
                  <div className="flex items-center gap-3 text-xs md:text-sm tracking-widest text-white/40 uppercase mb-12 font-medium">
                    <span>ESPF</span><span className="opacity-30">•</span><span>Beyond the Lens</span>
                  </div>
                  <div className="space-y-6">
                    {espfData.map((item, index) => (
                      <div 
                        key={item.id}
                        onMouseEnter={() => setActiveEspf(index)}
                        onClick={() => setActiveEspf(index)}
                        className={`relative pl-8 py-2 cursor-pointer transition-all duration-500 group ${activeEspf === index ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
                      >
                        <div className={`absolute left-0 top-0 bottom-0 w-[2px] rounded-full transition-all duration-500 ${activeEspf === index ? 'bg-white h-full' : 'bg-white/10 h-0 group-hover:h-full'}`} />
                        <div className="text-xl md:text-2xl font-bold mb-2 leading-tight">{item.title}</div>
                        <div className="text-base text-white/80 mb-3 font-serif-italic italic">{item.cnTitle}</div>
                        <AnimatePresence>
                          {activeEspf === index && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                              <p className="text-sm md:text-[15px] leading-[1.8] text-white/55 mt-3 max-w-md">{item.desc}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 找我聊聊 (id: 6) */}
          {currentPage === 6 && (
            <section className="h-full flex flex-col items-center justify-center bg-white text-black px-12 relative z-10 text-center">
              <div className="max-w-4xl space-y-16">
                 <h2 className="text-6xl md:text-[8rem] font-medium tracking-tighter">
                   Let's <span className="font-serif-italic font-normal italic">Talk.</span>
                 </h2>
                 <div className="flex flex-col gap-8 items-center">
                   <a href="mailto:lorena@tongji.edu.cn" className="text-2xl md:text-5xl font-serif-italic border-b border-black/20 pb-2 hover:border-black transition-all flex items-center gap-4 text-black">
                     lorena@tongji.edu.cn <ExternalLink size={28}/>
                   </a>
                   <p className="text-neutral-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                     对 <span className="text-black font-medium">AI产品</span>、
                     <span className="text-black font-medium">内容创作</span>、
                     <span className="text-black font-medium">海外传播</span> 有浓厚兴趣，
                     始终相信这三者相互交织，将为我打开更广阔的创新空间。
                   </p>
                 </div>
              </div>
              <p className="absolute bottom-12 text-[10px] font-bold uppercase tracking-[0.5em] text-black/30">
                © 2026 WENAO. ALL RIGHTS RESERVED.
              </p>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 详情弹窗 (实习经历) */}
      <AnimatePresence>
        {activeInternship && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" onClick={() => { setActiveInternship(null); setPreviewMedia(null); }} />
            <motion.div initial={{ y: 50, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 50, opacity: 0, scale: 0.95 }} className="relative w-full max-w-6xl liquid-glass rounded-[3.5rem] p-10 md:p-16 border border-white/10 shadow-2xl h-[85vh] flex flex-col">
              <button onClick={() => { setActiveInternship(null); setPreviewMedia(null); }} className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 z-[210] group"><X size={20} className="group-hover:rotate-90 transition-transform duration-300" /></button>
              <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start h-full">
                <div className="space-y-5">
                  <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden border border-white/10 cursor-pointer group/cover" onClick={() => setPreviewMedia({ type: 'image', src: (internshipDetails as any)[activeInternship].cover })}>
                    <img src={(internshipDetails as any)[activeInternship].cover} alt={(internshipDetails as any)[activeInternship].title} className="w-full h-full object-cover opacity-100 group-hover/cover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute left-8 bottom-8 pointer-events-none"><p className="text-[9px] uppercase tracking-[0.3em] text-white/50 mb-2">Visual Archive</p><h3 className="text-2xl font-medium">{(internshipDetails as any)[activeInternship].title}</h3></div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {(internshipDetails as any)[activeInternship].gallery.map((item: any, i: number) => {
                      const isObj = typeof item === 'object';
                      const type = isObj ? item.type : 'image';
                      const src = isObj ? item.src : item;
                      const poster = isObj ? item.poster : undefined;
                      return (
                        <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-white/5 cursor-pointer relative group/media" onClick={() => setPreviewMedia({ type, src, poster })}>
                          {type === 'video' ? (<><video src={src} poster={poster} className="w-full h-full object-cover opacity-90 group-hover/media:opacity-100 group-hover/media:scale-110 transition-all duration-500 pointer-events-none" muted playsInline loop /><div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover/media:scale-110 transition-transform"><div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" /></div></div></>) : (<img src={src} alt="Gallery" className="w-full h-full object-cover opacity-90 group-hover/media:opacity-100 group-hover/media:scale-110 transition-all duration-500" />)}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="space-y-10 h-full overflow-y-auto pr-4 custom-scrollbar overscroll-contain pb-12 text-left">
                  <div><span className="text-[10px] font-bold tracking-[4px] uppercase text-white/30 block mb-4">Case Disclosure</span><h2 className="text-4xl md:text-5xl font-medium mb-4 leading-tight">{(internshipDetails as any)[activeInternship].title}</h2><p className="text-sm text-white/40 mb-6">{(internshipDetails as any)[activeInternship].role} · {(internshipDetails as any)[activeInternship].period}</p><div className="flex flex-wrap gap-3">{(internshipDetails as any)[activeInternship].tags.map((t: string) => (<span key={t} className="text-[9px] border border-white/20 px-4 py-1.5 rounded-full uppercase tracking-widest text-white/60 bg-white/5">{t}</span>))}</div></div>
                  <p className="text-lg text-neutral-400 italic font-serif-italic leading-relaxed">“{(internshipDetails as any)[activeInternship].description}”</p>
                  <div className="grid gap-8">
                    {(internshipDetails as any)[activeInternship].achievements.map((item: any, i: number) => (
                      <div key={i} className="space-y-4"><div className="w-10 h-10 liquid-glass rounded-2xl flex items-center justify-center text-white/80">{item.icon}</div><h4 className="text-xs font-bold uppercase tracking-widest text-white/40">{item.label}</h4><p className="text-sm text-neutral-400 leading-relaxed">{item.text}</p></div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 详情弹窗 (项目案例) */}
      <AnimatePresence>
        {activeProject && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" onClick={() => { setActiveProject(null); setPreviewMedia(null); }} />
            <motion.div initial={{ y: 50, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 50, opacity: 0, scale: 0.95 }} className="relative w-full max-w-6xl liquid-glass rounded-[3.5rem] p-10 md:p-16 border border-white/10 shadow-2xl h-[85vh] flex flex-col overflow-hidden">
              <button onClick={() => { setActiveProject(null); setPreviewMedia(null); }} className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 z-[210] group"><X size={20} className="group-hover:rotate-90 transition-transform duration-300" /></button>
              <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-start h-full">
                <div className="space-y-5 h-full flex flex-col overflow-y-auto custom-scrollbar pr-2">
                  {(projectDetails as any)[activeProject].cover ? (
                    <>
                      <div 
                        className="relative aspect-[4/3] rounded-[3rem] overflow-hidden border border-white/10 cursor-pointer group/projcover"
                        onClick={() => setPreviewMedia({ 
                          type: (projectDetails as any)[activeProject].coverType === 'video' ? 'video' : 'image', 
                          src: (projectDetails as any)[activeProject].coverType === 'video' ? (projectDetails as any)[activeProject].videoSrc : (projectDetails as any)[activeProject].cover,
                          poster: (projectDetails as any)[activeProject].coverType === 'video' ? (projectDetails as any)[activeProject].cover : undefined
                        })}
                      >
                        <img src={(projectDetails as any)[activeProject].cover} alt={(projectDetails as any)[activeProject].title} className="w-full h-full object-cover group-hover/projcover:scale-105 transition-all duration-700" />
                        {(projectDetails as any)[activeProject].coverType === 'video' && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover/projcover:scale-110 transition-transform">
                              <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                            </div>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute left-8 bottom-8 pointer-events-none"><p className="text-[9px] uppercase tracking-[0.3em] text-white/50 mb-2">Project Visual</p><h3 className="text-2xl font-medium">{(projectDetails as any)[activeProject].title}</h3></div>
                      </div>
                      {(projectDetails as any)[activeProject].gallery && (
                        <div className="grid grid-cols-2 gap-4">
                          {(projectDetails as any)[activeProject].gallery.map((item: any, i: number) => {
                            const isObj = typeof item === 'object';
                            const type = isObj ? item.type : 'image';
                            const src = isObj ? item.src : item;
                            const poster = isObj ? item.poster : undefined;
                            return (
                              <div key={i} className="aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-white/5 cursor-pointer relative group/projmedia" onClick={() => setPreviewMedia({ type, src, poster })}>
                                {type === 'video' ? (<><video src={src} poster={poster} className="w-full h-full object-cover opacity-90 group-hover/projmedia:opacity-100 group-hover/projmedia:scale-110 transition-all duration-500 pointer-events-none" muted playsInline loop /><div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover/projmedia:scale-110 transition-transform"><div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" /></div></div></>) : (<img src={src} alt="Gallery" className="w-full h-full object-cover opacity-90 group-hover/projmedia:opacity-100 group-hover/projmedia:scale-110 transition-all duration-500" />)}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </>
                  ) : (projectDetails as any)[activeProject].framework ? (
                    <div className="space-y-8 pt-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"><Layers size={14} className="text-white/40" /></div>
                        <div><p className="text-[9px] uppercase tracking-[0.25em] text-white/30">Product Research Framework</p><h3 className="text-xl font-medium mt-1">内容产品调研链路</h3></div>
                      </div>
                      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 overflow-hidden">
                        <div className="absolute right-6 top-6 text-[10px] text-white/20 tracking-[0.2em]">START</div>
                        <h4 className="text-lg font-medium mb-3">{(projectDetails as any)[activeProject].framework.objective.title}</h4>
                        <p className="text-sm text-neutral-500 leading-relaxed">{(projectDetails as any)[activeProject].framework.objective.text}</p>
                      </div>
                      <div className="relative">
                        <div className="absolute left-5 top-4 bottom-4 w-[1px] bg-white/10 hidden md:block" />
                        <div className="space-y-5">
                          {(projectDetails as any)[activeProject].framework.layers.map((layer: any, i: number) => (
                            <div key={i} className="relative grid md:grid-cols-[48px_1fr] gap-5 items-start">
                              <div className="relative z-10 w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-[10px] text-white/50">{layer.stage}</div>
                              <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-5 hover:bg-white/[0.06] transition-all">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                                  <div><h4 className="text-base font-medium text-white/85">{layer.title}</h4><p className="text-xs text-white/35 mt-1">{layer.subtitle}</p></div>
                                  {i < (projectDetails as any)[activeProject].framework.layers.length - 1 && (<div className="hidden md:flex items-center gap-2 text-white/20"><span className="text-[8px] uppercase tracking-[0.2em]">Next</span><ArrowRight size={14} /></div>)}
                                </div>
                                <div className="grid grid-cols-2 gap-2">{layer.points.map((point: string) => (<div key={point} className="rounded-xl bg-white/5 border border-white/5 px-3 py-2 text-[11px] text-neutral-400">{point}</div>))}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                        <div className="flex items-center gap-3 mb-4"><Cpu size={16} className="text-white/40" /><h4 className="text-lg font-medium">{(projectDetails as any)[activeProject].framework.conclusion.title}</h4></div>
                        <p className="text-sm text-neutral-400 leading-relaxed">{(projectDetails as any)[activeProject].framework.conclusion.text}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 liquid-glass rounded-[3rem] border border-white/5 flex items-center justify-center text-white/5 italic text-sm">[ Visual Archive Pending ]</div>
                  )}
                </div>
                <div className="space-y-12 h-full overflow-y-auto pr-4 custom-scrollbar text-left pb-12">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 text-white/30 text-[10px] font-bold uppercase tracking-[0.3em]"><Award size={14}/> Curation Study</div>
                    <h2 className="text-5xl font-medium tracking-tight leading-tight">{(projectDetails as any)[activeProject].title}</h2>
                    <div className="flex flex-wrap gap-4 text-sm text-neutral-500 italic font-serif-italic"><span>{(projectDetails as any)[activeProject].role}</span><span className="opacity-20">•</span><span>{(projectDetails as any)[activeProject].period}</span></div>
                    <div className="flex flex-wrap gap-3">{(projectDetails as any)[activeProject].tags.map((t: string) => (<span key={t} className="text-[9px] border border-white/20 px-4 py-1.5 rounded-full uppercase tracking-widest text-white/60 bg-white/5">{t}</span>))}</div>
                  </div>
                  {(projectDetails as any)[activeProject].metrics && (
                    <div className="grid md:grid-cols-3 gap-6">{ (projectDetails as any)[activeProject].metrics.map((m: any, i: number) => (<div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center"><span className="text-3xl font-serif-italic mb-2">{m.value}</span><span className="text-[9px] uppercase tracking-widest text-white/30">{m.label}</span></div>))}</div>
                  )}
                  <div className="space-y-10">
                    <div className="space-y-4"><h4 className="text-[10px] uppercase tracking-[0.4em] text-white/40">Introduction</h4><p className="text-xl text-neutral-300 leading-relaxed font-light">{(projectDetails as any)[activeProject].description}</p></div>
                    <div className="grid gap-12 pt-8 border-t border-white/5">{(projectDetails as any)[activeProject].sections.map((section: any, i: number) => (<div key={i} className="space-y-4 group"><div className="flex items-center gap-4"><span className="text-[10px] font-serif-italic text-white/20 group-hover:text-white/60 transition-colors">0{i+1}.</span><h5 className="text-xl font-medium tracking-tight">{section.title}</h5></div><p className="text-neutral-500 leading-relaxed text-sm pl-8 group-hover:text-neutral-400 transition-colors">{section.text}</p></div>))}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 媒体灯箱 (Lightbox) */}
      <AnimatePresence>
        {previewMedia && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-12 bg-black/95 backdrop-blur-xl" onClick={() => setPreviewMedia(null)}>
            <button className="absolute top-6 right-6 md:top-10 md:right-10 w-14 h-14 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 z-[310] group" onClick={() => setPreviewMedia(null)}><X size={24} className="group-hover:rotate-90 transition-transform duration-300"/></button>
            {previewMedia.type === 'video' ? (<motion.video initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} transition={{ type: "spring", damping: 25, stiffness: 150 }} src={previewMedia.src} poster={previewMedia.poster} controls autoPlay className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl outline-none" onClick={(e) => e.stopPropagation()} />) : (<motion.img initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} transition={{ type: "spring", damping: 25, stiffness: 150 }} src={previewMedia.src} className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()} />)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
