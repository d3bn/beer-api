import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum BeerType {
  IPA = 'ipa',
  PALE_ALE = 'pale_ale',
  STOUT = 'stout',
  PORTER = 'porter',
  LAGER = 'lager',
  PILSNER = 'pilsner',
  WHEAT = 'wheat',
  ALE = 'ale',
  SOUR = 'sour',
  SAISON = 'saison',
}

@Entity('beers')
export class Beer {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: BeerType })
  type: BeerType;

  @Column()
  brewery: string;

  @Column()
  country: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 4, scale: 1, comment: 'Alcohol by volume (%)' })
  abv: number;

  @Column({ type: 'int', comment: 'International Bitterness Units' })
  ibu: number;

  @Column({ default: true })
  isAvailable: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
