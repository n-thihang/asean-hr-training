import { IsNotEmpty, IsString, IsBoolean, IsNumber, IsEnum, IsOptional, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Gender } from '@domain/common/enums/user-account';
import { EmplementType } from '@domain/common/enums/job-information/emplement-type.enum';

export class AdminUpdateJobInformationDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({
    example: 'Sale',
    description: 'Job Information Position',
    required: true,
    type: 'string',
  })
  position: string;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty({
    example: true,
    description: 'Job Information Experience Requirement',
    required: true,
    type: 'boolean',
  })
  isExperienceRequired: boolean;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @ApiProperty({
    example: 1,
    description: 'Job Information Experience From <number>',
    required: true,
    type: 'number',
  })
  experienceFrom: number;

  @IsNotEmpty()
  @IsNumber()
  @Max(10)
  @ApiProperty({
    example: 4,
    description: 'Job Information Experience To <number>',
    required: true,
    type: 'number',
  })
  experienceTo: number;

  @ApiProperty({
    example: 'Senior',
    description: 'Job Information Experience Level',
    required: true,
    type: 'string',
  })
  @IsNotEmpty()
  @IsString()
  experienceLevel: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({
    example: 1,
    description: 'Job Information Number Of People Requirement',
    required: true,
    type: 'number',
  })
  numPeopleRequired: number;

  @IsNotEmpty()
  @IsEnum(EmplementType)
  @ApiProperty({
    example: EmplementType.FullTime,
    description: 'Job Information Emplement Type',
    required: true,
    type: 'string',
  })
  emplementType: EmplementType;

  @IsBoolean()
  @ApiProperty({
    example: false,
    description: 'Job Information Gender Requirement',
    required: true,
    type: 'boolean',
  })
  isGenderRequired: boolean;

  @IsNotEmpty()
  @IsEnum(Gender)
  @IsOptional()
  @ApiProperty({
    example: Gender.Male,
    description: 'Job Information Gender',
    required: true,
    type: 'string',
  })
  genderRequirement: Gender;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 1,
    description: 'Job Information Job ID',
  })
  jobId: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 1,
    description: 'Job Information Job Template ID',
  })
  jobTemplateId: string;
}
