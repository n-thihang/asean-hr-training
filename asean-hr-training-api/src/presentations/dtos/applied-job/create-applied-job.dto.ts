import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateAppliedJobDto {
  @IsString()
  @IsOptional()
  @MaxLength(1000)
  @ApiProperty({
    example: 'Applied Job Memo',
    description: 'The memo of the applied job.',
    required: false,
    type: 'string',
  })
  memo?: string;

  @IsOptional()
  @ApiProperty({
    description: 'The curriculum vitae file of the applied job.',
    required: false,
    type: 'file',
    format: 'binary',
  })
  curriculumVitaeFile?: Express.Multer.File;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Applied Job Cover Letter',
    description: 'The cover letter of the applied job.',
    required: false,
    type: 'string',
  })
  coverLetter?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'abc',
    description: 'The id of the job that was applied.',
    required: true,
    type: 'string',
  })
  jobId: string;
}
