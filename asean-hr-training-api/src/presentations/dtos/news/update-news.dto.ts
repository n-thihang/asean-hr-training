import { IsBoolean, IsNotEmpty, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ImageUrlChecker } from './image-url-checker';

export class UpdateNewsDto {
  @IsOptional()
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

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  @ApiProperty({
    example: 'not Mark',
    description: "The news' title",
    required: false,
    type: 'string',
  })
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  @ApiProperty({
    example: 'not Zuckerberg',
    description: "The news' image subTitle",
    required: false,
    type: 'string',
  })
  subTitle: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  @ApiProperty({
    example: 'I am not Mark Zuckerberg',
    description: "The news' image summary",
    required: false,
    type: 'string',
  })
  summary: string;

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'I am not Facebook CEO',
    description: "The news' image content",
    required: false,
    type: 'string',
  })
  content: string;

  @IsBoolean()
  @ApiProperty({
    description: 'Check whether the news is public',
    required: true,
    type: 'boolean',
  })
  isPublished: boolean;
}
