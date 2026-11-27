import { SocialMediaType } from '@domain/common/enums/social-media/social-media-type';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreateSocialByAdminMediaDto {
  @IsEnum(SocialMediaType, {
    message: 'Social media type must be one of the follwing values: Google, Facebook, Youtube, LinkedIn ',
  })
  @ApiProperty({
    example: SocialMediaType.LinkedIn,
    type: SocialMediaType,
    enum: SocialMediaType,
    description: 'The type of social media account.',
    required: true,
  })
  type: SocialMediaType;

  @IsNotEmpty()
  @IsUrl()
  @MaxLength(255)
  @IsString({
    message: 'URL must be a valid URL',
  })
  @ApiProperty({
    example: 'https://nestjs.com/account',
    type: 'string',
    description: 'The URL of the social media account.',
    required: true,
  })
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

  baseEntity: BaseEntity;
}
