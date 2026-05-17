import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from "typeorm";
import { User } from "./User";
import { Course } from "./Course";

@Entity()
export class Enrollment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (u) => u.enrollments, { cascade: true })
  user!: User;

  @ManyToOne(() => Course, (c) => c.enrollments, { cascade: true })
  course!: Course;

  @Column({ type: "timestamp", nullable: true })
  enrolledAt?: Date;

  @Column({ type: "int", default: 0 })
  progressPercent!: number;
}
