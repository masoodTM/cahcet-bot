import { GraduationCap, Users, Search, Zap, BookOpen, BarChart3 } from "lucide-react";
import ChatBot from "@/components/ChatBot";

const features = [
  { icon: Search, title: "Instant Lookup", desc: "Find student or staff details in seconds" },
  { icon: GraduationCap, title: "Full Student Profile", desc: "Academics, marks, activities & achievements" },
  { icon: Users, title: "Staff Directory", desc: "Subjects, classes, responsibilities & publications" },
  { icon: BookOpen, title: "CAT & Exam Marks", desc: "CAT, model exam & semester results at a glance" },
  { icon: BarChart3, title: "Performance Tracking", desc: "CGPA, attendance & academic progress" },
  { icon: Zap, title: "Smart Queries", desc: "Natural language understanding for easy use" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-secondary-foreground" />
            </div>
            <span className="font-bold text-lg tracking-tight">CAHCET</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-6 leading-tight">
            College Information<br />Assistant
          </h1>
          <p className="mt-3 text-primary-foreground/75 max-w-md text-sm md:text-base">
            C Abdul Hakeem College of Engineering & Technology — Complete academic & staff information through an intelligent chatbot assistant.
          </p>
          <p className="mt-4 text-primary-foreground/60 text-xs">
            Click the chat icon at the bottom-right corner to get started →
          </p>
        </div>
      </header>

      {/* Features */}
      <section className="container mx-auto px-4 -mt-2">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl bg-card border border-border p-4 flex flex-col items-start gap-2">
              <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
                <f.icon className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-semibold text-sm text-card-foreground">{f.title}</h3>
              <p className="text-xs text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="container mx-auto px-4 pb-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-xl font-bold text-foreground mb-3">How It Works</h2>
          <div className="grid gap-4 text-left">
            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-sm text-card-foreground mb-1">🎓 Student Information</h3>
              <p className="text-xs text-muted-foreground">Enter a roll number to get the complete student profile — basic details, CAT marks, model exam marks, semester results, extracurricular activities, achievements, and event participation.</p>
            </div>
            <div className="rounded-xl bg-card border border-border p-4">
              <h3 className="font-semibold text-sm text-card-foreground mb-1">👨‍🏫 Staff Information</h3>
              <p className="text-xs text-muted-foreground">Enter a staff ID to view professional details — subjects handled, classes taught, total classes conducted, academic responsibilities, research publications, and experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © 2026 C Abdul Hakeem College of Engineering & Technology. All rights reserved.
      </footer>

      {/* Floating ChatBot */}
      <ChatBot />
    </div>
  );
};

export default Index;
