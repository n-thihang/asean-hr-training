import { SocialMediaType } from '@domain/common/enums/social-media/social-media-type';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreateSocialMediaDto {
  @IsEnum(SocialMediaType, {
    message: 'Social media type must be one of the follwing values: Google, Facebook, Youtube, LinkedIn ',
  })
  @ApiProperty({
    example: SocialMediaType.Google,
    type: SocialMediaType,
    enum: SocialMediaType,
    description: 'The type of social media account.',
    required: true,
  })
  type: SocialMediaType;

  @IsUrl()
  @IsNotEmpty()
  @MaxLength(255)
  @IsString({
    message: 'URL must be a valid URL',
  })
  @ApiProperty({
    example: 'https://www.google.com/profile',
    type: 'string',
    description: 'The URL of the social media account.',
    required: true,
  })
  url: string;
}
