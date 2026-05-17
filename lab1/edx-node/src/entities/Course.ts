import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Section } from "./Section";
import { Enrollment } from "./Enrollment";

@Entity()
export class Course {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ type: "text" })
  description!: string;

  @Column({ default: 0 })
  durationDays!: number;

  @OneToMany(() => Section, (s) => s.course, { cascade: true })
  sections!: Section[];

  @OneToMany(() => Enrollment, (e) => e.course)
  enrollments!: Enrollment[];
}
