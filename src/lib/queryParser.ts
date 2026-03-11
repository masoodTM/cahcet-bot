import { students, staff, type Student, type Staff } from "@/data/mockData";
import { parseNaturalLanguage, isNLPAvailable, type QueryIntent } from "./nlpService";

export interface BotResponse {
  type: "student" | "staff" | "list" | "help" | "error";
  message: string;
  data?: Student | Staff | Student[] | Staff[];
}

// Fallback synchronous parser for when NLP is not available
export function parseQuery(query: string): BotResponse {
  const q = query.toLowerCase().trim();

  // Staff ID pattern — check FIRST (e.g., CSE001, ECE002, MECH001)
  const staffIdMatch = q.match(/\b([a-z]{2,4}\d{2,3})\b/i);
  if (staffIdMatch) {
    const found = staff.find((s) => s.staffId.toLowerCase() === staffIdMatch[1].toLowerCase());
    if (found) return { type: "staff", message: `Here are the details for Staff ID: ${found.staffId}`, data: found };
  }

  // Roll number pattern — only pure digits (e.g., 23502)
  const rollMatch = q.match(/\b(\d{5})\b/);
  if (rollMatch) {
    const found = students.find((s) => s.rollNo === rollMatch[1]);
    if (found) return { type: "student", message: `Here are the details for Roll No: ${found.rollNo}`, data: found };
    return { type: "error", message: `No student found with Roll No: ${rollMatch[1]}. Please check and try again.` };
  }

  // Department listing
  if (q.includes("cse") || q.includes("computer science")) {
    const dept = "Computer Science & Engineering";
    if (q.includes("staff") || q.includes("faculty") || q.includes("professor")) {
      const list = staff.filter((s) => s.department === dept);
      return { type: "list", message: `Faculty in ${dept}:`, data: list };
    }
    const list = students.filter((s) => s.department === dept);
    return { type: "list", message: `Students in ${dept}:`, data: list };
  }

  if (q.includes("ece") || q.includes("electronics & communication") || q.includes("electronics and communication")) {
    const dept = "Electronics & Communication";
    if (q.includes("staff") || q.includes("faculty")) {
      return { type: "list", message: `Faculty in ${dept}:`, data: staff.filter((s) => s.department === dept) };
    }
    return { type: "list", message: `Students in ${dept}:`, data: students.filter((s) => s.department === dept) };
  }

  // Name search
  const nameSearchStudent = students.find((s) => s.name.toLowerCase().includes(q.replace(/student|details|info|find|search|get|give/gi, "").trim()));
  if (nameSearchStudent) return { type: "student", message: `Found student: ${nameSearchStudent.name}`, data: nameSearchStudent };

  const nameSearchStaff = staff.find((s) => s.name.toLowerCase().includes(q.replace(/staff|details|info|find|search|get|give|faculty/gi, "").trim()));
  if (nameSearchStaff) return { type: "staff", message: `Found staff: ${nameSearchStaff.name}`, data: nameSearchStaff };

  // List all
  if (q.includes("all student")) return { type: "list", message: "All registered students:", data: students };
  if (q.includes("all staff") || q.includes("all faculty")) return { type: "list", message: "All staff members:", data: staff };

  // Help / greeting
  if (q.includes("hello") || q.includes("hi") || q === "hey") {
    return { type: "help", message: "Hello! 👋 I'm the CAHCET Info Bot. I can help you find student and staff details. Try asking:\n\n• **Roll No: 23502** – get student details\n• **Staff ID: CSE001** – get staff details\n• **CSE students** – list all CSE students\n• **CSE faculty** – list CSE staff\n• Type a **name** to search" };
  }

  if (q.includes("help") || q.includes("what can you do")) {
    return { type: "help", message: "Here's what I can do:\n\n• 🎓 **Student lookup** – Enter a roll number (e.g., 23502)\n• 👨‍🏫 **Staff lookup** – Enter a staff ID (e.g., CSE001)\n• 📋 **Department lists** – Ask for \"CSE students\" or \"ECE faculty\"\n• 🔍 **Name search** – Type a student or staff name\n• 📊 **All records** – Ask for \"all students\" or \"all staff\"" };
  }

  return { type: "error", message: "I couldn't understand your query. Try entering a **Roll Number** (e.g., 23502), **Staff ID** (e.g., CSE001), or type **help** for more options." };
}

// Enhanced async parser using NLP for better natural language understanding
export async function parseQueryWithNLP(query: string): Promise<BotResponse> {
  const q = query.toLowerCase().trim();

  // If NLP is not available, fall back to synchronous parser
  if (!isNLPAvailable()) {
    return parseQuery(query);
  }

  try {
    // Use NLP to extract intent and information
    const intent = await parseNaturalLanguage(query);
    console.log("NLP Intent extracted:", intent);

    // Handle greeting/help intents
    if (q.includes("hello") || q.includes("hi") || q === "hey") {
      return { type: "help", message: "Hello! 👋 I'm the CAHCET Info Bot. I can help you find student and staff details. Try asking:\n\n• **Roll No: 23502** – get student details\n• **Staff ID: CSE001** – get staff details\n• **Give me info about student 23502** – natural language queries\n• **CSE students** – list all CSE students\n• **CSE faculty** – list CSE staff" };
    }

    if (q.includes("help") || q.includes("what can you do")) {
      return { type: "help", message: "Here's what I can do:\n\n• 🎓 **Student lookup** – Enter a roll number (e.g., 23502)\n• 👨‍🏫 **Staff lookup** – Enter a staff ID (e.g., CSE001)\n• 💬 **Natural language** – \"Give me info about student 23502\"\n• 📋 **Department lists** – Ask for \"CSE students\" or \"ECE faculty\"\n• 🔍 **Name search** – Type a student or staff name\n• 📊 **All records** – Ask for \"all students\" or \"all staff\"" };
    }

    // Handle student lookup
    if (intent.type === "student" && intent.extractedInfo.rollNo && intent.confidence > 0.4) {
      const found = students.find((s) => s.rollNo === intent.extractedInfo.rollNo);
      if (found) {
        return { type: "student", message: `Here are the details for Roll No: ${found.rollNo}`, data: found };
      }
      return { type: "error", message: `No student found with Roll No: ${intent.extractedInfo.rollNo}. Please check and try again.` };
    }

    // Handle staff lookup
    if (intent.type === "staff" && intent.extractedInfo.staffId && intent.confidence > 0.4) {
      const staffId = intent.extractedInfo.staffId;
      const found = staff.find((s) => s.staffId.toLowerCase() === staffId.toLowerCase());
      if (found) {
        return { type: "staff", message: `Here are the details for Staff ID: ${found.staffId}`, data: found };
      }
      return { type: "error", message: `No staff found with ID: ${staffId}. Please check and try again.` };
    }

    // Handle department listing
    if (intent.type === "department" && intent.extractedInfo.department) {
      let deptName = "";
      if (intent.extractedInfo.department.toUpperCase().includes("CSE")) {
        deptName = "Computer Science & Engineering";
      } else if (intent.extractedInfo.department.toUpperCase().includes("ECE")) {
        deptName = "Electronics & Communication";
      }

      if (deptName) {
        if (intent.extractedInfo.category === "faculty" || q.includes("faculty") || q.includes("staff")) {
          const list = staff.filter((s) => s.department === deptName);
          return { type: "list", message: `Faculty in ${deptName}:`, data: list };
        }
        const list = students.filter((s) => s.department === deptName);
        return { type: "list", message: `Students in ${deptName}:`, data: list };
      }
    }

    // Handle name search
    if (intent.extractedInfo.name) {
      const nameSearchStudent = students.find((s) => s.name.toLowerCase().includes(intent.extractedInfo.name?.toLowerCase() || ""));
      if (nameSearchStudent) {
        return { type: "student", message: `Found student: ${nameSearchStudent.name}`, data: nameSearchStudent };
      }

      const nameSearchStaff = staff.find((s) => s.name.toLowerCase().includes(intent.extractedInfo.name?.toLowerCase() || ""));
      if (nameSearchStaff) {
        return { type: "staff", message: `Found staff: ${nameSearchStaff.name}`, data: nameSearchStaff };
      }
    }

    // Fall back to synchronous parser if NLP couldn't determine intent clearly
    if (intent.confidence < 0.6) {
      return parseQuery(query);
    }

    return { type: "error", message: "I couldn't understand your query. Try entering a **Roll Number** (e.g., 23502), **Staff ID** (e.g., CSE001), or type **help** for more options." };
  } catch (error) {
    console.error("Error in NLP parsing, falling back to synchronous parser:", error);
    return parseQuery(query);
  }
}
