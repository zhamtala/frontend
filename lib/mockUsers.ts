import { User } from "./types/auth";

export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@school.edu",
    password: "admin123",
    role: "admin",
    access: 1,
  },
  {
    id: "2",
    email: "student@school.edu",
    password: "student123",
    role: "student",
    studentId: "2024-0001",
    access: 1,
  },
];
