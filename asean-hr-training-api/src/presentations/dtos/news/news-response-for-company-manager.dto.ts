import { IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { NewsResponseDto } from './news-response.dto';

export class NewsResponseForCompanyManagerDto extends NewsResponseDto {
  @IsNumber()
  @ApiProperty({
    description: 'Check the news creator',
    required: true,
    type: 'number',
  })
  createdBy: number;

  @IsNumber()
  @ApiProperty({
    description: 'Check the news is updaters',
    required: false,
    type: 'number',
  })
  updatedBy: number;
}
