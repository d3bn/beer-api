import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  CreateDateColumn,
  Unique,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Beer } from './beer.entity';

@Entity('bookmarks')
@Unique(['userId', 'beerId'])
export class Bookmark {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  beerId: string;

  @ManyToOne(() => Beer, { onDelete: 'CASCADE', eager: true })
  @JoinColumn({ name: 'beerId' })
  beer: Beer;

  @CreateDateColumn()
  createdAt: Date;
}
