import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class UpdateCurriculumVitaeRequestDtoByAdmin {
  @IsNotEmpty()
  @ApiProperty({
    example: '93919-31abbac0-9raewe',
    type: 'string',
    description: 'The unique identifier of the currculum vitae.',
    required: true,
  })
  userId: string;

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
