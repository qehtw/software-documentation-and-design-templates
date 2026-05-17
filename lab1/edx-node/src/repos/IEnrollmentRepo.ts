import { Enrollment } from "../entities/Enrollment";

export interface IEnrollmentRepo {
  create(enrollment: Partial<Enrollment>): Promise<Enrollment>;
  // optional: allow service to query when needed
  find?(opts?: any): Promise<Enrollment[]>;
}
