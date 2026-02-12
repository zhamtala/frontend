export function validateRegistration(data: any) {
  if (!data.email || !data.password || !data.role) {
    return "All fields are required";
  }

  if (data.role === "parent" && !data.studentId) {
    return "Parent must provide a valid Student ID";
  }

  if (data.role === "student" && !data.studentId) {
    return "Student ID is required";
  }

  return null;
}
