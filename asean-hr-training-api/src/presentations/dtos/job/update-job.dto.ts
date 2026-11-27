import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
  Validate,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsSalaryRangeValid } from '@infrastructure/common/decorators';
import { DATETIME_FORMAT_REGEX } from '@infrastructure/common/constants/regex.constant';
import { FORMAT_DATETIME } from '@infrastructure/common/constants';
import { IsDateCustom } from '@infrastructure/common/decorators/is-date-custom.decorator';
import { CreateJobInformationDto } from '@presentations/dtos/job-information';
import { Type } from 'class-transformer';

export class UpdateJobDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({
    example: 'Software Developer',
    required: true,
    description: 'Title of the job.',
  })
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({
    example: 'We are looking for a talented software developer...',
    required: true,
    description: 'Short summary of the job.',
  })
  summary: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Detailed job description...',
    required: true,
    description: 'Full job description.',
  })
  description: string;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty({
    example: false,
    required: true,
    description: 'Is the salary negotiable?',
  })
  isSalaryNegotiable: boolean;

  @IsInt()
  @IsOptional()
  @Validate(IsSalaryRangeValid)
  @ApiProperty({
    example: 1000,
    description: 'Minimum salary range.',
  })
  salaryRangeFrom?: number;

  @IsInt()
  @IsOptional()
  @Validate(IsSalaryRangeValid)
  @ApiProperty({
    example: 2000,
    description: 'Maximum salary range.',
  })
  salaryRangeTo?: number;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Additional remarks...',
    description: 'Additional remarks for the job.',
  })
  remark?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Health insurance, Paid time off...',
    required: true,
    description: 'Benefits provided by the job.',
  })
  benefit: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Bachelor’s degree in Computer Science...',
    required: true,
    description: 'Requirements for the job.',
  })
  requirement: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(70)
  @ApiProperty({
    example: 'hr@example.com',
    required: true,
    description: 'Email contact for the job.',
  })
  emailContact: string;

  @IsString()
  @IsNotEmpty({
    message: `Phone cannot be empty or whitespace`,
  })
  @Length(9, 15, {
    message: 'Phone must be between 9 and 15 characters long',
  })
  @Matches(new RegExp(/^\+?1?\d{9,15}$/), {
    message: 'Phone must be entered in the format: "+999999999". Up to 15 digits allowed.',
  })
  @ApiProperty({
    example: '+84xxxxxxxxxx',
    required: true,
    description: 'Phone number for contact.',
  })
  phone: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: '123 Main Street',
    required: true,
    description: 'Address where the job is located.',
  })
  address: string;

  @IsBoolean()
  @ApiProperty({
    example: true,
    required: true,
    description: 'Is the job currently active?',
  })
  isActive: boolean;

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
    description: `The datetime published of the job. Format: ${FORMAT_DATETIME}`,
  })
  publishedAt: Date;

  @IsNotEmpty({ message: 'application deadline should not be empty' })
  @IsString({ message: 'application deadline is a string' })
  @Matches(DATETIME_FORMAT_REGEX, {
    message: `application deadline must be in ${FORMAT_DATETIME} format`,
  })
  @IsDateCustom('', {
    message: 'the application deadline provided is not a valid datetime',
  })
  @ApiProperty({
    example: '2024-02-01 00:00:00',
    required: true,
    description: `Application deadline for the job. Format: ${FORMAT_DATETIME}`,
  })
  applicationDeadline: Date;

  @IsBoolean()
  @ApiProperty({
    example: true,
    required: true,
    description: 'Is a CV required for the job application?',
  })
  isCvRequired: boolean;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: '1',
    required: true,
    description: 'ID of the related currency.',
  })
  currencyId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: '1',
    required: true,
    description: 'ID of the related country.',
  })
  countryId: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '1',
    description: 'ID of the related state.',
  })
  stateId?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '1',
    description: 'ID of the related city.',
  })
  cityId?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: '1',
    description: 'ID of the related district.',
  })
  districtId?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: '1',
    description: 'ID of the related job information.',
  })
  jobInformationId: string;

  @ValidateNested()
  @Type(() => CreateJobInformationDto)
  @ApiProperty({
    example: CreateJobInformationDto,
    description: 'The job information of the job.',
    type: CreateJobInformationDto,
    required: false,
  })
  jobInformation: CreateJobInformationDto;

  @IsArray()
  @IsString({ each: true })
  @ApiProperty({
    example: ['C#', '.NET', 'Azure'],
    description: 'The hash tags of the job.',
    type: Array<string>,
    required: false,
  })
  hashTags: string[];
}
