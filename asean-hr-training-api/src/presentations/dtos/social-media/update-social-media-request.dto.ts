import { SocialMediaType } from '@domain/common/enums/social-media';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, IsUrl, MaxLength } from 'class-validator';

export class UpdateSocialMediaDto {
  @ApiProperty({
    example: SocialMediaType.Google,
    description: 'The social media type.',
  })
  @IsEnum(SocialMediaType, { message: 'Type must be a valid enum value.' })
  @IsNotEmpty({ message: 'Type cannot be empty.' })
  type: SocialMediaType;

  @ApiProperty({
    example: 'https://www.google.com/profile',
    description: 'The URL of the social media profile.',
    required: true,
    type: 'string',
  })
  @IsUrl()
  @MaxLength(255)
  @IsString({ message: 'URL must be a string.' })
  @IsNotEmpty({ message: 'URL cannot be empty.' })
  url: string;
}
