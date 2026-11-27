import { IsBoolean, IsNotEmpty, IsString, IsUrl, Matches, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ImageUrlChecker } from './image-url-checker';
import { DATETIME_FORMAT_REGEX } from '@infrastructure/common/constants/regex.constant';
import { FORMAT_DATETIME } from '@infrastructure/common/constants';
import { IsDateCustom } from '@infrastructure/common/decorators/is-date-custom.decorator';

export class CreateNewsDto {
  @IsUrl({}, { message: 'The image URL is not valid' })
  @IsString()
  @MaxLength(255)
  @ImageUrlChecker()
  @ApiProperty({
    example: 'https://s3.amazonaws.com/bucket/path/image.png',
    description: "The news' image url",
    required: false,
    type: 'string',
  })
  imageUrl: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  @ApiProperty({
    example: 'Mark',
    description: "The news' title",
    required: false,
    type: 'string',
  })
  title: string;

  @IsString()
  @MaxLength(80)
  @ApiProperty({
    example: 'Zuckerberg',
    description: "The news' image subTitle",
    required: false,
    type: 'string',
  })
  subTitle: string;

  @IsString()
  @MaxLength(255)
  @ApiProperty({
    example: 'I am Mark Zuckerberg',
    description: "The news' image summary",
    required: false,
    type: 'string',
  })
  summary: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'I am Facebook CEO',
    description: "The news' image content",
    required: false,
    type: 'string',
  })
  content: string;

  @IsBoolean()
  @ApiProperty({
    example: true,
    description: 'Check whether the news is public',
    required: true,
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
    required: true,
    description: `The datetime published of the news. Format: ${FORMAT_DATETIME}`,
  })
  publishedAt: Date;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'c8c50ca3-f840-447a-b1d8-7abd901cda1c',
    description: 'The country id of the company',
    required: true,
    type: 'string',
  })
  countryId: string;
}
