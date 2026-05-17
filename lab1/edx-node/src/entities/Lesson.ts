import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Section } from "./Section";

@Entity()
export class Lesson {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ name: "order_index" })
  orderIndex!: number;

  @ManyToOne(() => Section, (s) => s.lessons)
  section!: Section;
}
