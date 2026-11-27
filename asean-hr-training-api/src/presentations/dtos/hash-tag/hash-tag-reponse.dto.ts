import { HashTagType } from '@domain/common/enums/hash-tag/hasg-tag-type.enum';
import { ApiProperty } from '@nestjs/swagger';

export class HashTagResponseDto {
  @ApiProperty({
    example: 'Hash Tag Id',
    description: 'The ID of the hash tag',
    required: true,
    type: 'string',
  })
  id: string;

  @ApiProperty({
    example: 'Hash Tag Name',
    description: 'The name of hash tag',
    required: true,
    type: 'string',
  })
  name: string;

  @ApiProperty({
    example: HashTagType.Job,
    description: 'The type of hash tag',
    required: true,
    type: 'enum',
    enum: HashTagType,
  })
  type: string;

  // @ApiProperty({
  //   example: 'Job Id',
  //   description: 'The id of Job',
  //   required: true,
  //   type: 'string',
  // })
  // jobId: string;

  // @ApiProperty({
  //   example: 'Job Template Id',
  //   description: 'The id of job template',
  //   required: true,
  //   type: 'string',
  // })
  // jobTemplateId: string;

  @ApiProperty({
    example: '2024-08-12 01:09:04',
    description: 'The date created of hash tag',
    type: 'Date',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2024-08-12 01:09:04',
    description: 'The date updated of hash tag',
    type: 'Date',
  })
  updatedAt: Date;
}
