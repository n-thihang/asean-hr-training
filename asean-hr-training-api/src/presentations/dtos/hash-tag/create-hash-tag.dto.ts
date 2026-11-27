import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateHashTagDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  @ApiProperty({
    example: 'Hash tag name',
    description: 'The name of hash tag.',
    required: true,
    type: 'string',
  })
  name: string;

  @IsNotEmpty()
  @ApiProperty({
    example: HashTagType.Job,
    description: 'The name of hash tag.',
    required: true,
    type: 'enum',
    enum: HashTagType,
  })
  type: HashTagType;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'string',
    description: 'The id of job.',
    required: true,
    type: 'string',
  })
  jobId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'string',
    description: 'The id of job template.',
    required: true,
    type: 'string',
  })
  jobTemplateId: string;
}
