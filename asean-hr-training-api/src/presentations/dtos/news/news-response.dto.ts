import { IsBoolean, IsNotEmpty, IsString, IsUrl, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ImageUrlChecker } from './image-url-checker';
import { CountryResponseDto } from '../country';

export class NewsResponseDto {
  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the news.',
    type: 'string',
  })
  @IsString()
  uuid: string;

  @IsUrl(undefined, { message: 'The image URL is not valid' })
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
    example: 'He is Mark',
    description: "The news' title",
    required: false,
    type: 'string',
  })
  title: string;

  @IsString()
  @MaxLength(80)
  @ApiProperty({
    example: 'He is Zuckerberg',
    description: "The news' image subTitle",
    required: false,
    type: 'string',
  })
  subTitle: string;

  @IsString()
  @MaxLength(255)
  @ApiProperty({
    example: 'He is Mark Zuckerberg',
    description: "The news' image summary",
    required: false,
    type: 'string',
  })
  summary: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'He is Facebook CEO',
    description: "The news' image content",
    required: false,
    type: 'string',
  })
  content: string;

  @ApiProperty({
    example: CountryResponseDto,
    type: CountryResponseDto,
    required: false,
  })
  country?: CountryResponseDto;

  @IsBoolean()
  @ApiProperty({
    example: true,
    description: 'Check whether the news is public',
    required: true,
    type: 'boolean',
  })
  isPublished: boolean;

  @ApiProperty({
    example: '20/11/2022',
    description: 'News publish date',
    required: true,
    type: 'Date',
  })
  publishedAt: Date;
}
