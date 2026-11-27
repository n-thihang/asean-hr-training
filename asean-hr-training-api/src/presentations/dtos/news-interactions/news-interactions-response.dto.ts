import { InteractionType } from '@domain/common/enums/news-interaction';
import { IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class NewsInteractionResponseDto {
  @ApiProperty({
    example: 'View',
    description: "The News' interaction type",
  })
  interactionType: InteractionType;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    example: '123456',
    description: "The News' ID",
    required: true,
    type: 'number',
  })
  newsId: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    example: '654321',
    description: "The News' ID",
    required: true,
    type: 'number',
  })
  userId: number;
}
