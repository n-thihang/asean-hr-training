import { SocialMediaType } from '@domain/common/enums/social-media/social-media-type';
import { BaseEntity } from '@infrastructure/common/entities/base.entity';
import { CompanyEntity } from '@infrastructure/entities';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsString, IsUrl } from 'class-validator';

export class CreateSocialMediaResponseDto {
  uuid: string;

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
  @IsString()
  @ApiProperty({
    example: 'https://www.google.com/profile',
    type: 'string',
    description: 'The URL of the social media account.',
    required: true,
  })
  url: string;

  @IsNumber()
  @ApiProperty({
    example: 1,
    type: 'number',
    description: 'The ID of the company that owns the social media account.',
    required: true,
  })
  companyId: number;

  company: CompanyEntity;

  @ApiProperty({
    example: '2022-01-01T00:00:00.000Z',
    type: 'date-time',
    description: 'The creation date of the social media account.',
    required: true,
  })
  createdAt: Date;

  @ApiProperty({
    example: '2022-01-01T00:00:00.000Z',
    type: 'date-time',
    description: 'The updation date of the social media account.',
    required: true,
  })
  updatedAt: Date;

  baseEntity: BaseEntity;
}
