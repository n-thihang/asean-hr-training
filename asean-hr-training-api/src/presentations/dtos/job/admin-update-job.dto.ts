import { IsOptional, IsString } from 'class-validator';
import { UpdateJobDto } from './update-job.dto';
import { ApiProperty } from '@nestjs/swagger';

export class AdminUpdateJobDto extends UpdateJobDto {
  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '1',
    description: 'ID of the related company.',
    required: true,
  })
  companyId: string;
}
