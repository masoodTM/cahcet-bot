import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, GraduationCap, Briefcase, MessageCircle, X, ChevronDown, ChevronUp, Trophy, BookOpen, Calendar, Award, BarChart3, Loader } from "lucide-react";
import { parseQueryWithNLP, type BotResponse } from "@/lib/queryParser";
import type { Student, Staff } from "@/data/mockData";

interface Message {
  id: number;
  role: "user" | "bot";
  content: string;
  response?: BotResponse;
}

const CollapsibleSection = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-lg overflow-hidden mt-2">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center gap-2 px-3 py-2 bg-muted/50 hover:bg-muted transition-colors text-xs font-semibold text-foreground">
        <Icon className="w-3.5 h-3.5 text-primary" />
        {title}
        {open ? <ChevronUp className="w-3 h-3 ml-auto" /> : <ChevronDown className="w-3 h-3 ml-auto" />}
      </button>
      {open && <div className="p-3 text-xs space-y-1">{children}</div>}
    </div>
  );
};

const StudentCard = ({ student }: { student: Student }) => (
  <div className="mt-2 rounded-lg border border-border bg-card p-4 space-y-1 text-sm">
    <div className="flex items-center gap-2 text-primary font-semibold text-base">
      <GraduationCap className="w-5 h-5" />
      {student.name}
    </div>
    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-card-foreground">
      <span className="text-muted-foreground">Roll No</span><span className="font-medium">{student.rollNo}</span>
      <span className="text-muted-foreground">Department</span><span className="font-medium">{student.department}</span>
      <span className="text-muted-foreground">Year</span><span className="font-medium">{student.year}</span>
      <span className="text-muted-foreground">Section</span><span className="font-medium">{student.section}</span>
      <span className="text-muted-foreground">Batch</span><span className="font-medium">{student.batch}</span>
      <span className="text-muted-foreground">CGPA</span><span className="font-medium">{student.overallCGPA}</span>
      <span className="text-muted-foreground">Attendance</span><span className="font-medium">{student.attendance}%</span>
      <span className="text-muted-foreground">Email</span><span className="font-medium text-xs">{student.email}</span>
    </div>

    <CollapsibleSection title="Extracurricular Activities" icon={Calendar}>
      <ul className="list-disc list-inside text-card-foreground space-y-0.5">
        {student.extracurriculars.map((e, i) => <li key={i}>{e}</li>)}
      </ul>
    </CollapsibleSection>

    <CollapsibleSection title="Achievements" icon={Trophy}>
      <ul className="list-disc list-inside text-card-foreground space-y-0.5">
        {student.achievements.map((a, i) => <li key={i}>{a}</li>)}
      </ul>
    </CollapsibleSection>

    <CollapsibleSection title="Events Participated" icon={Award}>
      <ul className="list-disc list-inside text-card-foreground space-y-0.5">
        {student.eventsParticipated.map((e, i) => <li key={i}>{e}</li>)}
      </ul>
    </CollapsibleSection>

    <CollapsibleSection title="CAT Marks" icon={BookOpen}>
      <table className="w-full text-xs">
        <thead><tr className="text-muted-foreground"><th className="text-left pb-1">Subject</th><th>CAT 1</th><th>CAT 2</th><th>CAT 3</th></tr></thead>
        <tbody>
          {student.catMarks.map((c, i) => (
            <tr key={i} className="text-card-foreground"><td className="py-0.5">{c.subject}</td><td className="text-center">{c.cat1}</td><td className="text-center">{c.cat2}</td><td className="text-center">{c.cat3}</td></tr>
          ))}
        </tbody>
      </table>
    </CollapsibleSection>

    <CollapsibleSection title="Model Exam Marks" icon={BarChart3}>
      <table className="w-full text-xs">
        <thead><tr className="text-muted-foreground"><th className="text-left pb-1">Subject</th><th>Marks</th><th>Total</th></tr></thead>
        <tbody>
          {student.modelExamMarks.map((m, i) => (
            <tr key={i} className="text-card-foreground"><td className="py-0.5">{m.subject}</td><td className="text-center">{m.marks}</td><td className="text-center">{m.total}</td></tr>
          ))}
        </tbody>
      </table>
    </CollapsibleSection>

    <CollapsibleSection title="Semester Results" icon={GraduationCap}>
      {student.semesterMarks.map((sem, i) => (
        <div key={i} className="mb-2">
          <p className="font-semibold text-foreground mb-1">Semester {sem.semester} — GPA: {sem.gpa}</p>
          <table className="w-full text-xs">
            <thead><tr className="text-muted-foreground"><th className="text-left pb-1">Subject</th><th>Int</th><th>Ext</th><th>Total</th><th>Grade</th></tr></thead>
            <tbody>
              {sem.subjects.map((s, j) => (
                <tr key={j} className="text-card-foreground"><td className="py-0.5">{s.name}</td><td className="text-center">{s.internal}</td><td className="text-center">{s.external}</td><td className="text-center">{s.total}</td><td className="text-center font-medium">{s.grade}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </CollapsibleSection>
  </div>
);

const StaffCard = ({ member }: { member: Staff }) => (
  <div className="mt-2 rounded-lg border border-border bg-card p-4 space-y-1 text-sm">
    <div className="flex items-center gap-2 text-primary font-semibold text-base">
      <Briefcase className="w-5 h-5" />
      {member.name}
    </div>
    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-card-foreground">
      <span className="text-muted-foreground">Staff ID</span><span className="font-medium">{member.staffId}</span>
      <span className="text-muted-foreground">Department</span><span className="font-medium">{member.department}</span>
      <span className="text-muted-foreground">Designation</span><span className="font-medium">{member.designation}</span>
      <span className="text-muted-foreground">Qualification</span><span className="font-medium">{member.qualification}</span>
      <span className="text-muted-foreground">Experience</span><span className="font-medium">{member.experience}</span>
      <span className="text-muted-foreground">Publications</span><span className="font-medium">{member.researchPublications}</span>
      <span className="text-muted-foreground">Classes Done</span><span className="font-medium">{member.totalClassesConducted}</span>
      <span className="text-muted-foreground">Email</span><span className="font-medium text-xs">{member.email}</span>
    </div>

    <CollapsibleSection title="Subjects Handled" icon={BookOpen}>
      <ul className="list-disc list-inside text-card-foreground space-y-0.5">
        {member.subjectsHandled.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
    </CollapsibleSection>

    <CollapsibleSection title="Classes Handled" icon={Calendar}>
      <ul className="list-disc list-inside text-card-foreground space-y-0.5">
        {member.classesHandled.map((c, i) => <li key={i}>{c}</li>)}
      </ul>
    </CollapsibleSection>

    <CollapsibleSection title="Academic Responsibilities" icon={Award}>
      <ul className="list-disc list-inside text-card-foreground space-y-0.5">
        {member.academicResponsibilities.map((r, i) => <li key={i}>{r}</li>)}
      </ul>
    </CollapsibleSection>
  </div>
);

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0, role: "bot",
      content: "Hello! 👋 Welcome to **CAHCET Info Bot**. I can help you find complete student and staff information.\n\nTry asking:\n• **Roll No: 23502** – full student profile\n• **Staff ID: CSE001** – staff details\n• **Give me info about student 23502** – natural language queries\n• Type **help** for more options",
    },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    
    const userMsg: Message = { id: Date.now(), role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await parseQueryWithNLP(trimmed);
      const botMsg: Message = { id: Date.now() + 1, role: "bot", content: response.message, response };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Error processing query:", error);
      const errorMsg: Message = { 
        id: Date.now() + 1, 
        role: "bot", 
        content: "Sorry, I encountered an error processing your request. Please try again." 
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderMarkdown = (text: string) => {
    return text.split("\n").map((line, i) => {
      const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return <p key={i} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: bold }} />;
    });
  };

  const renderResponseData = (response: BotResponse) => {
    if (!response.data) return null;
    if (response.type === "student") return <StudentCard student={response.data as Student} />;
    if (response.type === "staff") return <StaffCard member={response.data as Staff} />;
    if (response.type === "list") {
      const items = response.data as (Student | Staff)[];
      return (
        <div className="mt-2 space-y-2">
          {items.map((item, i) =>
            "rollNo" in item ? <StudentCard key={i} student={item} /> : <StaffCard key={i} member={item} />
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <>
      {/* Floating trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-hero text-primary-foreground flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        aria-label="Toggle chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] flex flex-col h-[520px] rounded-2xl border border-border bg-card chat-shadow overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="gradient-hero px-4 py-3 flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">
              <Bot className="w-4 h-4 text-secondary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-primary-foreground text-sm">CAHCET Info Bot</h3>
              <p className="text-[10px] text-primary-foreground/70">Student & Staff Information System</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-[10px] text-primary-foreground/70">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 animate-fade-in-up ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-primary" : "bg-muted"}`}>
                  {msg.role === "user" ? <User className="w-3.5 h-3.5 text-primary-foreground" /> : <Bot className="w-3.5 h-3.5 text-muted-foreground" />}
                </div>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs ${msg.role === "user" ? "bg-primary text-primary-foreground rounded-tr-sm" : "bg-muted text-foreground rounded-tl-sm"}`}>
                  {renderMarkdown(msg.content)}
                  {msg.response && renderResponseData(msg.response)}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-3 shrink-0">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter Roll No, Staff ID, or ask..."
                disabled={isLoading}
                className="flex-1 rounded-xl border border-input bg-background px-3 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30 placeholder:text-muted-foreground disabled:opacity-50"
              />
              <button type="submit" disabled={!input.trim() || isLoading} className="gradient-gold rounded-xl px-3 py-2.5 text-secondary-foreground font-medium disabled:opacity-40 transition-opacity hover:opacity-90">
                {isLoading ? <Loader className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
