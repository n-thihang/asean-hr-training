import { SocialMediaType } from '@domain/common/enums/social-media';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, IsUrl, MaxLength } from 'class-validator';

export class UpdateSocialMediaByAdminDto {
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

  @IsString()
  @IsNotEmpty({
    message: 'uuid of company can not empty',
  })
  @ApiProperty({
    example: '520cbb5d-539b-11ef-82f0-0242ac120002',
    type: 'varchar',
    description: 'uuid of the company',
    required: true,
  })
  uuid: string;
}
