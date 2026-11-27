import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { NewsEntity, UserAccountEntity } from '.';
import { InteractionType } from '@domain/common/enums/news-interaction';

@Entity({ schema: 'asean-hr-training', name: 'news_interaction' })
export class NewsInteractionEntity {
  constructor(newsInteraction?: Partial<NewsInteractionEntity>) {
    Object.assign(this, newsInteraction);
  }

  @PrimaryGeneratedColumn({ name: 'id', type: 'integer' })
  id: number;

  @Column({
    name: 'interaction_type',
    type: 'enum',
    enum: InteractionType,
    default: InteractionType.Read,
  })
  interactionType: InteractionType;

  @Column({ name: 'news_id', type: 'integer' })
  newsId: number;

  @Column({ name: 'user_id', type: 'bigint' })
  userId: number;

  @ManyToOne(() => NewsEntity, (news) => news.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'news_id' })
  news: NewsEntity;

  @ManyToOne(() => UserAccountEntity, (user) => user.id, {
    nullable: false,
    lazy: false,
    cascade: false,
  })
  @JoinColumn({ name: 'user_id' })
  user: UserAccountEntity;

  @Column(() => BaseEntity, { prefix: false })
  baseEntity: BaseEntity;
}
