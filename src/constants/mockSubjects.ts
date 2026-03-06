import { Subject } from "@/types";

export const mockSubjects: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "CS",
    description: "Fundamentals of algorithms, data structures, and programming concepts.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    code: "MATH201",
    name: "Linear Algebra",
    department: "Math",
    description: "Matrix theory, vector spaces, and linear transformations.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    code: "ENG150",
    name: "Academic Writing",
    department: "English",
    description: "Techniques for crafting essays and academic papers.",
    createdAt: new Date().toISOString(),
  },
];
