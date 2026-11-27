import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';
import { IsDateCustom } from '@infrastructure/common/decorators/is-date-custom.decorator';
import { FORMAT_DATETIME } from '@infrastructure/common/constants';
import { DATETIME_FORMAT_REGEX } from '@infrastructure/common/constants/regex.constant';

export class CreateHowToDto {
  @ApiProperty({
    required: true,
    description: 'The image of how to.',
    type: 'file',
  })
  image: Express.Multer.File;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({
    example: 'create',
    required: true,
    description: 'The title of how to.',
    type: 'string',
  })
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  @ApiProperty({
    example: 'howto',
    required: true,
    description: 'The sub-title of how to.',
    type: 'string',
  })
  subTitle: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({
    example: 'create new howto',
    required: true,
    description: 'The summary of how to.',
    type: 'string',
  })
  summary: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'abc',
    required: true,
    description: 'The content of how to.',
    type: 'string',
  })
  content: string;

  @IsNotEmpty()
  @IsBoolean()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @ApiProperty({
    example: true,
    description: 'The publish status of how to.',
    type: 'boolean',
  })
  isPublished: boolean;

  @IsNotEmpty({ message: 'published datetime should not be empty' })
  @IsString({ message: 'published datetime is a string' })
  @Matches(DATETIME_FORMAT_REGEX, {
    message: `published datetime must be in ${FORMAT_DATETIME} format`,
  })
  @IsDateCustom('', {
    message: 'the published datetime provided is not a valid date',
  })
  @ApiProperty({
    example: '2024-06-06 12:02:02',
    description: `The datetime published of how to. Format: ${FORMAT_DATETIME}`,
  })
  publishedAt: Date;

  @IsNotEmpty()
  @ApiProperty({
    description: 'The country ID associated with the how-to.',
    type: 'string',
  })
  countryId: string;
}
