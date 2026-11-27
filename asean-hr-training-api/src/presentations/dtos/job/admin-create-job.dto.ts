import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { CreateJobDto } from '.';

export class AdminCreateJobDto extends CreateJobDto {
  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '1',
    description: 'ID of the related company.',
    required: true,
  })
  companyId: string;
}
