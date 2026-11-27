import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateHashTagDto {
  @IsString()
  @IsOptional()
  @MaxLength(1000)
  @ApiProperty({
    example: 'Hash tag name',
    description: 'The name of hash tag.',
    required: true,
    type: 'string',
  })
  name?: string;

  @IsNotEmpty()
  @ApiProperty({
    example: HashTagType.Job,
    description: 'The type of hash tag.',
    required: true,
    type: 'enum',
    enum: HashTagType,
  })
  type: HashTagType;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '',
    description: 'The id of job.',
    type: 'string',
  })
  jobId?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '',
    description: 'The id of job template.',
    type: 'string',
  })
  jobTemplateId?: string;
}
