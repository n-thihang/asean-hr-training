import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CreateCurriculumVitaeRequestDto {
  @IsNotEmpty()
  @MaxLength(50)
  @ApiProperty({
    example: 'John Best-CV',
    type: 'string',
    description: 'The file name of the CV',
    required: true,
  })
  name: string;

  @IsOptional()
  @ApiProperty({
    description: 'The curriculum vitae file of the applied job.',
    required: true,
    type: 'file',
    format: 'binary',
  })
  file: Express.Multer.File;
}
