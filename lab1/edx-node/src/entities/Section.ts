import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { Course } from "./Course";
import { Lesson } from "./Lesson";

@Entity()
export class Section {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ name: "order_index" })
  orderIndex!: number;

  @ManyToOne(() => Course, (c) => c.sections)
  course!: Course;

  @OneToMany(() => Lesson, (l) => l.section, { cascade: true })
  lessons!: Lesson[];
}
