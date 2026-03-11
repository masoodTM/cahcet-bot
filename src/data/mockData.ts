export interface CATMarks {
  subject: string;
  cat1: number;
  cat2: number;
  cat3: number;
}

export interface SemesterMarks {
  semester: number;
  subjects: { name: string; internal: number; external: number; total: number; grade: string }[];
  gpa: number;
}

export interface Student {
  rollNo: string;
  name: string;
  department: string;
  year: string;
  section: string;
  email: string;
  phone: string;
  batch: string;
  extracurriculars: string[];
  achievements: string[];
  eventsParticipated: string[];
  catMarks: CATMarks[];
  modelExamMarks: { subject: string; marks: number; total: number }[];
  semesterMarks: SemesterMarks[];
  overallCGPA: number;
  attendance: number;
}

export interface Staff {
  staffId: string;
  name: string;
  department: string;
  designation: string;
  qualification: string;
  email: string;
  phone: string;
  subjectsHandled: string[];
  classesHandled: string[];
  totalClassesConducted: number;
  academicResponsibilities: string[];
  researchPublications: number;
  experience: string;
}

export const students: Student[] = [
  {
    rollNo: "23501", name: "Arun Kumar S", department: "Computer Science & Engineering", year: "3rd Year", section: "A",
    email: "arun.23501@cahcet.edu.in", phone: "9876543210", batch: "2023-2027",
    extracurriculars: ["Coding Club Member", "College Cricket Team Captain", "NSS Volunteer"],
    achievements: ["1st Prize – State Level Coding Contest 2025", "Best Outgoing Student Award 2024"],
    eventsParticipated: ["TechFest 2024 – Paper Presentation", "Hackathon 2025 – Runner Up", "Sports Day 2024 – Cricket"],
    catMarks: [
      { subject: "Data Structures", cat1: 42, cat2: 45, cat3: 44 },
      { subject: "Operating Systems", cat1: 38, cat2: 40, cat3: 43 },
      { subject: "DBMS", cat1: 44, cat2: 46, cat3: 48 },
    ],
    modelExamMarks: [
      { subject: "Data Structures", marks: 85, total: 100 },
      { subject: "Operating Systems", marks: 78, total: 100 },
      { subject: "DBMS", marks: 90, total: 100 },
    ],
    semesterMarks: [
      { semester: 1, subjects: [{ name: "Mathematics I", internal: 48, external: 72, total: 120, grade: "A" }, { name: "Physics", internal: 45, external: 68, total: 113, grade: "A" }], gpa: 8.5 },
      { semester: 2, subjects: [{ name: "Mathematics II", internal: 46, external: 75, total: 121, grade: "A+" }, { name: "Chemistry", internal: 42, external: 65, total: 107, grade: "A" }], gpa: 8.7 },
    ],
    overallCGPA: 8.6, attendance: 92,
  },
  {
    rollNo: "23502", name: "Priya Dharshini M", department: "Computer Science & Engineering", year: "3rd Year", section: "A",
    email: "priya.23502@cahcet.edu.in", phone: "9876543211", batch: "2023-2027",
    extracurriculars: ["Literary Club Secretary", "Debate Team", "Women Empowerment Cell"],
    achievements: ["University Rank Holder – Sem 2", "Best Paper Award – National Conference 2025"],
    eventsParticipated: ["National Conference 2025 – Paper Presentation", "Inter-College Debate 2024 – Winner", "Cultural Fest 2024"],
    catMarks: [
      { subject: "Data Structures", cat1: 48, cat2: 47, cat3: 50 },
      { subject: "Operating Systems", cat1: 45, cat2: 46, cat3: 48 },
      { subject: "DBMS", cat1: 49, cat2: 50, cat3: 50 },
    ],
    modelExamMarks: [
      { subject: "Data Structures", marks: 95, total: 100 },
      { subject: "Operating Systems", marks: 88, total: 100 },
      { subject: "DBMS", marks: 96, total: 100 },
    ],
    semesterMarks: [
      { semester: 1, subjects: [{ name: "Mathematics I", internal: 50, external: 85, total: 135, grade: "O" }, { name: "Physics", internal: 48, external: 80, total: 128, grade: "A+" }], gpa: 9.2 },
      { semester: 2, subjects: [{ name: "Mathematics II", internal: 49, external: 88, total: 137, grade: "O" }, { name: "Chemistry", internal: 47, external: 82, total: 129, grade: "A+" }], gpa: 9.4 },
    ],
    overallCGPA: 9.3, attendance: 96,
  },
  {
    rollNo: "23503", name: "Mohamed Farhan A", department: "Computer Science & Engineering", year: "3rd Year", section: "A",
    email: "farhan.23503@cahcet.edu.in", phone: "9876543212", batch: "2023-2027",
    extracurriculars: ["Robotics Club", "Football Team"],
    achievements: ["Best Project Award – Mini Project Expo 2025"],
    eventsParticipated: ["Robotics Workshop 2024", "Mini Project Expo 2025", "Sports Day 2024 – Football"],
    catMarks: [
      { subject: "Data Structures", cat1: 40, cat2: 42, cat3: 41 },
      { subject: "Operating Systems", cat1: 35, cat2: 38, cat3: 40 },
      { subject: "DBMS", cat1: 43, cat2: 44, cat3: 42 },
    ],
    modelExamMarks: [
      { subject: "Data Structures", marks: 80, total: 100 },
      { subject: "Operating Systems", marks: 72, total: 100 },
      { subject: "DBMS", marks: 82, total: 100 },
    ],
    semesterMarks: [
      { semester: 1, subjects: [{ name: "Mathematics I", internal: 42, external: 60, total: 102, grade: "B+" }, { name: "Physics", internal: 40, external: 58, total: 98, grade: "B+" }], gpa: 7.8 },
    ],
    overallCGPA: 7.8, attendance: 85,
  },
  {
    rollNo: "22401", name: "Kavitha R", department: "Electronics & Communication", year: "4th Year", section: "B",
    email: "kavitha.22401@cahcet.edu.in", phone: "9876543213", batch: "2022-2026",
    extracurriculars: ["IEEE Student Member", "Cultural Committee"],
    achievements: ["IEEE Paper Published 2025", "State Level Quiz Winner"],
    eventsParticipated: ["IEEE Conference 2025", "Cultural Fest 2024 – Dance", "Quiz Competition 2024"],
    catMarks: [
      { subject: "VLSI Design", cat1: 44, cat2: 46, cat3: 45 },
      { subject: "Embedded Systems", cat1: 42, cat2: 44, cat3: 46 },
    ],
    modelExamMarks: [
      { subject: "VLSI Design", marks: 88, total: 100 },
      { subject: "Embedded Systems", marks: 85, total: 100 },
    ],
    semesterMarks: [
      { semester: 1, subjects: [{ name: "Circuit Theory", internal: 46, external: 72, total: 118, grade: "A" }], gpa: 8.4 },
    ],
    overallCGPA: 8.4, attendance: 90,
  },
  {
    rollNo: "24601", name: "Surya Prakash V", department: "Mechanical Engineering", year: "2nd Year", section: "A",
    email: "surya.24601@cahcet.edu.in", phone: "9876543214", batch: "2024-2028",
    extracurriculars: ["SAE Club Member", "Volleyball Team"],
    achievements: ["Best Freshman Award 2024"],
    eventsParticipated: ["SAE Workshop 2025", "Sports Day 2025"],
    catMarks: [
      { subject: "Engineering Mechanics", cat1: 38, cat2: 40, cat3: 42 },
      { subject: "Thermodynamics", cat1: 36, cat2: 39, cat3: 41 },
    ],
    modelExamMarks: [
      { subject: "Engineering Mechanics", marks: 76, total: 100 },
      { subject: "Thermodynamics", marks: 74, total: 100 },
    ],
    semesterMarks: [
      { semester: 1, subjects: [{ name: "Engineering Drawing", internal: 44, external: 65, total: 109, grade: "A" }], gpa: 7.9 },
    ],
    overallCGPA: 7.9, attendance: 88,
  },
  {
    rollNo: "23504", name: "Nithya Sri K", department: "Computer Science & Engineering", year: "3rd Year", section: "B",
    email: "nithya.23504@cahcet.edu.in", phone: "9876543215", batch: "2023-2027",
    extracurriculars: ["Art Club", "Placement Cell Coordinator"],
    achievements: ["Placed in TCS – Campus Drive 2025"],
    eventsParticipated: ["Campus Placement Drive 2025", "Art Exhibition 2024"],
    catMarks: [
      { subject: "Data Structures", cat1: 43, cat2: 45, cat3: 46 },
      { subject: "Operating Systems", cat1: 40, cat2: 42, cat3: 44 },
      { subject: "DBMS", cat1: 46, cat2: 47, cat3: 48 },
    ],
    modelExamMarks: [
      { subject: "Data Structures", marks: 88, total: 100 },
      { subject: "Operating Systems", marks: 82, total: 100 },
      { subject: "DBMS", marks: 91, total: 100 },
    ],
    semesterMarks: [
      { semester: 1, subjects: [{ name: "Mathematics I", internal: 47, external: 76, total: 123, grade: "A+" }], gpa: 8.8 },
    ],
    overallCGPA: 8.8, attendance: 94,
  },
  {
    rollNo: "22402", name: "Rajesh Kannan B", department: "Electronics & Communication", year: "4th Year", section: "A",
    email: "rajesh.22402@cahcet.edu.in", phone: "9876543216", batch: "2022-2026",
    extracurriculars: ["ISTE Member", "Basketball Team"],
    achievements: ["ISTE Best Student Award 2025"],
    eventsParticipated: ["ISTE Conference 2025", "Sports Day 2024 – Basketball"],
    catMarks: [
      { subject: "VLSI Design", cat1: 40, cat2: 42, cat3: 44 },
      { subject: "Embedded Systems", cat1: 38, cat2: 41, cat3: 43 },
    ],
    modelExamMarks: [
      { subject: "VLSI Design", marks: 82, total: 100 },
      { subject: "Embedded Systems", marks: 79, total: 100 },
    ],
    semesterMarks: [
      { semester: 1, subjects: [{ name: "Circuit Theory", internal: 43, external: 68, total: 111, grade: "A" }], gpa: 8.0 },
    ],
    overallCGPA: 8.0, attendance: 87,
  },
  {
    rollNo: "24301", name: "Deepa Lakshmi S", department: "Electrical & Electronics", year: "2nd Year", section: "A",
    email: "deepa.24301@cahcet.edu.in", phone: "9876543217", batch: "2024-2028",
    extracurriculars: ["Green Energy Club", "Yoga Club"],
    achievements: ["Best Paper – State Level Symposium 2025"],
    eventsParticipated: ["State Level Symposium 2025", "Yoga Day 2024"],
    catMarks: [
      { subject: "Electrical Machines", cat1: 44, cat2: 46, cat3: 47 },
      { subject: "Power Electronics", cat1: 42, cat2: 44, cat3: 45 },
    ],
    modelExamMarks: [
      { subject: "Electrical Machines", marks: 89, total: 100 },
      { subject: "Power Electronics", marks: 86, total: 100 },
    ],
    semesterMarks: [
      { semester: 1, subjects: [{ name: "Basic Electrical Engg", internal: 48, external: 78, total: 126, grade: "A+" }], gpa: 8.9 },
    ],
    overallCGPA: 8.9, attendance: 93,
  },
];

export const staff: Staff[] = [
  {
    staffId: "CSE001", name: "Dr. S. Rajkumar", department: "Computer Science & Engineering", designation: "Professor & HOD",
    qualification: "Ph.D. in Computer Science", email: "rajkumar@cahcet.edu.in", phone: "9876500001",
    subjectsHandled: ["Data Structures", "Design & Analysis of Algorithms", "Machine Learning"],
    classesHandled: ["III CSE A", "III CSE B", "IV CSE A"],
    totalClassesConducted: 342,
    academicResponsibilities: ["HOD – CSE Department", "NBA Coordinator", "Placement Coordinator"],
    researchPublications: 18, experience: "15 years",
  },
  {
    staffId: "CSE002", name: "Mrs. K. Meenakshi", department: "Computer Science & Engineering", designation: "Associate Professor",
    qualification: "M.E. in Software Engineering", email: "meenakshi@cahcet.edu.in", phone: "9876500002",
    subjectsHandled: ["Operating Systems", "Software Engineering", "Cloud Computing"],
    classesHandled: ["II CSE A", "III CSE A"],
    totalClassesConducted: 280,
    academicResponsibilities: ["Class Advisor – III CSE A", "NAAC Documentation"],
    researchPublications: 8, experience: "12 years",
  },
  {
    staffId: "CSE003", name: "Mr. A. Balamurugan", department: "Computer Science & Engineering", designation: "Assistant Professor",
    qualification: "M.Tech in Data Science", email: "balamurugan@cahcet.edu.in", phone: "9876500003",
    subjectsHandled: ["Python Programming", "Data Science", "DBMS"],
    classesHandled: ["I CSE A", "II CSE B"],
    totalClassesConducted: 195,
    academicResponsibilities: ["Lab In-charge – DS Lab", "Student Mentor"],
    researchPublications: 4, experience: "6 years",
  },
  {
    staffId: "ECE001", name: "Dr. P. Venkatesan", department: "Electronics & Communication", designation: "Professor & HOD",
    qualification: "Ph.D. in VLSI Design", email: "venkatesan@cahcet.edu.in", phone: "9876500004",
    subjectsHandled: ["VLSI Design", "Digital Signal Processing", "Microprocessors"],
    classesHandled: ["III ECE A", "IV ECE A"],
    totalClassesConducted: 310,
    academicResponsibilities: ["HOD – ECE Department", "Research Committee Head"],
    researchPublications: 22, experience: "18 years",
  },
  {
    staffId: "MECH001", name: "Dr. R. Senthilkumar", department: "Mechanical Engineering", designation: "Professor & HOD",
    qualification: "Ph.D. in Thermal Engineering", email: "senthilkumar@cahcet.edu.in", phone: "9876500005",
    subjectsHandled: ["Thermodynamics", "Fluid Mechanics", "Manufacturing Technology"],
    classesHandled: ["II MECH A", "III MECH A"],
    totalClassesConducted: 298,
    academicResponsibilities: ["HOD – Mechanical Department", "SAE Faculty Advisor"],
    researchPublications: 14, experience: "16 years",
  },
  {
    staffId: "EEE001", name: "Mrs. L. Prema", department: "Electrical & Electronics", designation: "Associate Professor",
    qualification: "M.E. in Power Systems", email: "prema@cahcet.edu.in", phone: "9876500006",
    subjectsHandled: ["Power Systems", "Electrical Machines", "Control Systems"],
    classesHandled: ["II EEE A", "III EEE A"],
    totalClassesConducted: 265,
    academicResponsibilities: ["Class Advisor – II EEE A", "Green Energy Club Coordinator"],
    researchPublications: 6, experience: "10 years",
  },
];
