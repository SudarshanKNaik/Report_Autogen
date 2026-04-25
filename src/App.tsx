import React, { useState, useEffect, useRef } from "react";
import { FileText, Plus, Download, Trash2, Loader2, History, ChevronRight, Search, Zap, CheckCircle2, PenTool, ClipboardCheck, LayoutDashboard, BookOpen, GraduationCap, Star } from "lucide-react";
import { Toaster, toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import query from "./query";
import "./main.css";

interface Note {
  id: string;
  title: string;
  content: string;
}

const AGENTS = [
  { id: 'manager', name: 'Manager', icon: LayoutDashboard, description: 'Coordinating pipeline' },
  { id: 'research', name: 'Research Agent', icon: Search, description: 'Gathering source material' },
  { id: 'summarizer', name: 'Summarizer', icon: Zap, description: 'Condensing research' },
  { id: 'fact-checker', name: 'Fact-Checker', icon: CheckCircle2, description: 'Verifying accuracy' },
  { id: 'writer', name: 'Writer', icon: PenTool, description: 'Drafting report' },
  { id: 'reviewer', name: 'Reviewer', icon: ClipboardCheck, description: 'Quality review' },
];

interface PipelineProps {
  isDone: boolean;
  onFinish: () => void;
}

function PipelineVisualizer({ isDone, onFinish }: PipelineProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const stepDuration = isDone ? 300 : 2000;
    
    if (activeStep < AGENTS.length) {
      timerRef.current = setTimeout(() => {
        setCompletedSteps(prev => [...new Set([...prev, activeStep])]);
        setActiveStep(prev => prev + 1);
      }, stepDuration);
    } else if (activeStep === AGENTS.length && isDone) {
      setTimeout(onFinish, 800);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeStep, isDone, onFinish]);

  return (
    <div className="w-full py-16 space-y-12">
      <div className="relative flex justify-between items-center max-w-4xl mx-auto px-8">
        {/* Background Progress Line */}
        <div className="absolute top-1/2 left-0 w-full h-1.5 bg-[#f2e6d9] -translate-y-1/2 -z-10 rounded-full" />
        
        {/* Active Progress Line */}
        <motion.div 
          className="absolute top-1/2 left-0 h-1.5 bg-[#f28b3d] -translate-y-1/2 -z-10 rounded-full shadow-[0_0_20px_rgba(242,139,61,0.5)]"
          initial={{ width: "0%" }}
          animate={{ width: `${(Math.min(activeStep, AGENTS.length - 1) / (AGENTS.length - 1)) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />

        {AGENTS.map((agent, index) => {
          const Icon = agent.icon;
          const isActive = index === activeStep;
          const isCompleted = completedSteps.includes(index);

          return (
            <div key={agent.id} className="relative flex flex-col items-center">
              <motion.div
                animate={{
                  scale: isActive ? 1.4 : 1,
                  backgroundColor: isActive ? "#f28b3d" : isCompleted ? "#f28b3d" : "#fff",
                  borderColor: isActive || isCompleted ? "#f28b3d" : "#f2e6d9",
                  boxShadow: isActive ? "0 0 40px rgba(242,139,61,0.6)" : "0 4px 10px rgba(0,0,0,0.05)"
                }}
                className="w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-300 z-10"
              >
                {isCompleted && !isActive ? (
                  <CheckCircle2 className="h-8 w-8 text-white" />
                ) : (
                  <motion.div
                    animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <Icon className={`h-8 w-8 ${isActive || isCompleted ? "text-white" : "text-[#6b5847]"}`} />
                  </motion.div>
                )}
              </motion.div>
              
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-20 whitespace-nowrap text-center"
                  >
                    <p className="text-sm font-black text-[#f28b3d] uppercase tracking-[0.2em]">{agent.name}</p>
                    <div className="h-1 w-8 bg-[#f28b3d] mx-auto mt-1 rounded-full animate-pulse" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      
      <div className="text-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 bg-[#f28b3d]/10 text-[#f28b3d] rounded-full text-sm font-black uppercase tracking-widest shadow-sm"
        >
          <Loader2 className="h-4 w-4 animate-spin" />
          {activeStep < AGENTS.length 
            ? `Active Agent: ${AGENTS[activeStep].name}`
            : "Finalizing your research..."
          }
        </motion.div>
      </div>
    </div>
  );
}

const BackgroundAnimation = () => {
  const icons = [BookOpen, PenTool, FileText, GraduationCap, Star, Zap];
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Animated Bokeh Blobs */}
      <motion.div
        animate={{ 
          x: [0, 100, 0], 
          y: [0, 50, 0],
          scale: [1, 1.2, 1] 
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#f28b3d]/5 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ 
          x: [0, -80, 0], 
          y: [0, 100, 0],
          scale: [1, 1.3, 1] 
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#d9732a]/5 rounded-full blur-[100px]"
      />
      <motion.div
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          scale: [0.8, 1.1, 0.8]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-[#fffbf2] rounded-full blur-[80px]"
      />

      {/* Floating Icons */}
      <div className="opacity-[0.05]">
        {[...Array(15)].map((_, i) => {
          const Icon = icons[i % icons.length];
          return (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                rotate: Math.random() * 360,
                scale: Math.random() * 0.5 + 0.3
              }}
              animate={{ 
                y: ["-10%", "110%"],
                x: ["-5%", "5%", "-5%"],
                rotate: [0, 360],
              }}
              transition={{ 
                duration: Math.random() * 30 + 30, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * -30
              }}
              className="absolute text-[#f28b3d]"
            >
              <Icon size={Math.random() * 120 + 60} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [generatedReport, setGeneratedReport] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerationDone, setIsGenerationDone] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [content]);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await fetch('http://localhost:5001/notes');
      const data = await response.json();
      if (Array.isArray(data)) setNotes(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const handleAddNote = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!title || !content) {
      toast.error("Please provide both a title and content.");
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch("http://localhost:5001/save", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });
      const data = await response.json();
      if (data && data.id) {
        setNotes([data, ...notes]);
        toast.success("Saved to history!");
      }
    } catch (error) {
      toast.error("Save failed.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleGenerate = async () => {
    if (!title) {
      toast.error("Enter a title first.");
      return;
    }
    setGeneratedReport(""); 
    setIsGenerating(true);
    setIsGenerationDone(false);
    try {
      const report = await query(title);
      setGeneratedReport(report);
      setIsGenerationDone(true);
    } catch (err) {
      setIsGenerating(false);
      toast.error("Generation failed.");
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      await fetch(`http://localhost:5001/delete/${id}`, { method: 'DELETE' });
      setNotes(notes.filter(note => note.id !== id));
      toast.success("Deleted.");
    } catch (error) {
      toast.error("Delete failed.");
    }
  };

  const downloadReport = () => {
    if (!generatedReport) return;
    const doc = new jsPDF();
    const margin = 15;
    const pageHeight = doc.internal.pageSize.height;
    const splitText = doc.splitTextToSize(generatedReport, doc.internal.pageSize.width - 30);
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text(title || "Report", margin, 25);
    
    let cursorY = 40;
    const lineHeight = 8;

    splitText.forEach((line: string) => {
      // Detect if line is a heading (All caps, more than 3 chars)
      const isHeading = line === line.toUpperCase() && line.trim().length > 3 && /[A-Z]/.test(line);
      
      if (cursorY > pageHeight - margin) { 
        doc.addPage(); 
        cursorY = margin + 10; 
      }

      if (isHeading) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);
        cursorY += 2; // Extra space before heading
      } else {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);
      }

      doc.text(line, margin, cursorY);
      cursorY += isHeading ? lineHeight + 2 : lineHeight;
    });
    
    doc.save(`${title.replace(/\s+/g, '_')}_Report.pdf`);
    toast.success("Downloading PDF...");
  };

  const renderReport = () => {
    return generatedReport.split("\n").map((line, i) => {
      const isHeading = line === line.toUpperCase() && line.trim().length > 3 && /[A-Z]/.test(line);
      return (
        <p key={i} className={`${isHeading ? "font-black text-2xl mt-8 mb-4 text-[#4a3a2a] tracking-tight" : "text-lg text-[#6b5847] leading-relaxed mb-4"}`}>
          {line}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#fffbf2] text-[#4a3a2a] pb-12">
      <Toaster position="top-right" />
      <BackgroundAnimation />
      
      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#fffbf2]/80 backdrop-blur-md px-6 py-4 border-b border-[#f2e6d9]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#f28b3d] rounded-xl flex items-center justify-center shadow-lg shadow-[#f28b3d]/20">
              <BookOpen className="text-white h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight">BrightNest</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-bold uppercase tracking-widest text-[#6b5847]">
            <a href="#" className="hover:text-[#f28b3d] transition-colors">Workspace</a>
            <a href="#" className="hover:text-[#f28b3d] transition-colors">Templates</a>
            <a href="#" className="hover:text-[#f28b3d] transition-colors">Settings</a>
          </div>
          <button 
            onClick={() => { setTitle(""); setContent(""); setGeneratedReport(""); }}
            className="px-5 py-2 bg-[#f28b3d] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#f28b3d]/20 hover:bg-[#d9732a] transition-all active:scale-95"
          >
            New Report
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto space-y-8 pt-32 px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">Report Generator</h1>
          <p className="text-xl text-[#6b5847]">Create structured, professional reports in seconds</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-[#f28b3d]/10 border border-[#f2e6d9] overflow-hidden">
          <div className="p-8 md:p-14 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-[2fr,3fr] gap-12 items-start">
              <div className="space-y-4">
                <label className="text-lg font-black text-[#4a3a2a] ml-1 uppercase tracking-[0.2em] block">Report Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter report title..."
                  className="w-full px-8 py-6 bg-[#fffbf2] border-2 border-[#f2e6d9] rounded-[2rem] focus:ring-8 focus:ring-[#f28b3d]/10 focus:border-[#f28b3d] transition-all outline-none text-2xl font-bold text-[#4a3a2a] placeholder-[#6b5847]/30"
                />
              </div>

              <div className="space-y-4">
                <label className="text-lg font-black text-[#4a3a2a] ml-1 uppercase tracking-[0.2em] block">Content Context</label>
                <textarea
                  ref={textareaRef}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What should this report be about?"
                  className="w-full px-8 py-6 bg-[#fffbf2] border-2 border-[#f2e6d9] rounded-[2rem] focus:ring-8 focus:ring-[#f28b3d]/10 focus:border-[#f28b3d] transition-all outline-none min-h-[160px] md:min-h-[160px] resize-none text-2xl font-bold text-[#4a3a2a] placeholder-[#6b5847]/30"
                />
                <p className="text-sm text-[#6b5847] ml-3 font-semibold opacity-50">AI will transform your notes into a formal, structured report.</p>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full md:w-auto md:min-w-[300px] inline-flex items-center justify-center px-12 py-5 bg-[#f28b3d] text-white rounded-3xl font-black text-xl shadow-2xl shadow-[#f28b3d]/30 hover:bg-[#d9732a] hover:-translate-y-1 transition-all active:scale-95 active:translate-y-0 disabled:opacity-50"
              >
                {isGenerating ? <Loader2 className="animate-spin h-7 w-7 mr-3" /> : <Zap className="h-7 w-7 mr-3 fill-current" />}
                {isGenerating ? "Generating..." : "Generate Report"}
              </button>
            </div>
          </div>
        </div>

        {isGenerating && <PipelineVisualizer isDone={isGenerationDone} onFinish={() => setIsGenerating(false)} />}

        {generatedReport && !isGenerating && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2rem] shadow-xl border border-[#f2e6d9] overflow-hidden"
          >
            <div className="p-8 md:p-10 space-y-6">
              <div className="flex items-center justify-between border-b border-[#f2e6d9] pb-6">
                <h3 className="text-2xl font-bold">Report Preview</h3>
                <button
                  onClick={downloadReport}
                  className="inline-flex items-center px-6 py-3 bg-[#4a3a2a] text-white rounded-xl font-bold hover:bg-[#362a1e] transition-all active:scale-95 shadow-lg shadow-[#4a3a2a]/20"
                >
                  <Download className="h-5 w-5 mr-2" /> Download PDF
                </button>
              </div>
              <div className="space-y-2">
                {renderReport()}
              </div>
            </div>
          </motion.div>
        )}

        {notes.length > 0 && (
          <div className="space-y-6 pt-8 border-t border-[#f2e6d9]">
            <div className="flex items-center gap-2 text-[#6b5847]">
              <History className="h-5 w-5" />
              <h4 className="text-sm font-bold uppercase tracking-widest">History</h4>
            </div>
            <div className="grid gap-4">
              {notes.map((note) => (
                <div key={note.id} className="group bg-white p-6 rounded-2xl border border-[#f2e6d9] hover:border-[#f28b3d]/30 transition-all shadow-sm flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-xl text-[#4a3a2a] truncate">{note.title}</h5>
                    <p className="text-[#6b5847] truncate mt-1 opacity-70">{note.content}</p>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <button onClick={() => { setTitle(note.title); setContent(note.content); toast.success("Loaded!"); }} className="p-3 text-[#6b5847] hover:text-[#f28b3d] hover:bg-[#fffbf2] rounded-xl transition-all">
                      <ChevronRight className="h-6 w-6" />
                    </button>
                    <button onClick={() => handleDeleteNote(note.id)} className="p-3 text-[#6b5847] hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                      <Trash2 className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;