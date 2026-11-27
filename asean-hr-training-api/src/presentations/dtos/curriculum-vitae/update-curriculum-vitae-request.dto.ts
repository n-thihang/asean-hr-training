import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, MaxLength } from 'class-validator';

export class UpdateCurriculumVitaeRequestDto {
  @IsOptional()
  @MaxLength(50)
  @ApiProperty({
    example: 'John Best-CV',
    type: 'string',
    description: 'The file name of the CV',
    required: false,
  })
  name?: string;

  @IsOptional()
  @ApiProperty({
    description: 'The curriculum vitae file of the applied job.',
    required: false,
    type: 'file',
    format: 'binary',
  })
  file?: Express.Multer.File;
}
