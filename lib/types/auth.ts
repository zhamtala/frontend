export type Role = "admin" | "student" | "personnel" | "parent";

export interface User {
  id: string;
  email: string;
  password: string;
  role: Role;
  studentId?: string; // required for students & parents
  access: 1 | 0;
}
