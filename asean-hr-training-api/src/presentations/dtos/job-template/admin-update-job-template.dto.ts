import { IsSalaryRangeValid } from '@infrastructure/common/decorators';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Validate,
  ValidateNested,
} from 'class-validator';
import { CreateJobInformationDto } from '@presentations/dtos/job-information';
import { Type } from 'class-transformer';

export class AdminUpdateJobTemplateDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({
    example: 'Job Template Title',
    description: 'The title of the job template.',
    required: true,
    type: 'string',
  })
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({
    example: 'Job Template Summary',
    description: 'The summary of the job template.',
    required: true,
    type: 'string',
  })
  summary: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Job Template Description',
    description: 'The description of the job template.',
    required: true,
    type: 'string',
  })
  description: string;

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty({
    example: false,
    description: 'Check whether the job template is salary negotiable or not',
    required: true,
    type: 'boolean',
  })
  isSalaryNegotiable: boolean;

  @IsNumber()
  @IsOptional()
  @Validate(IsSalaryRangeValid)
  @ApiProperty({
    example: 0,
    description: 'The start point of the salary range',
    required: false,
    type: 'number',
  })
  salaryRangeFrom: number;

  @IsNumber()
  @IsOptional()
  @Validate(IsSalaryRangeValid)
  @ApiProperty({
    example: 1000,
    description: 'The end point of the salary range',
    required: false,
    type: 'number',
  })
  salaryRangeTo: number;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Job Template Remark',
    description: 'The remark of the job template',
    required: false,
    type: 'string',
  })
  remark: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Job Template Benefit',
    description: 'The benefit of the job template',
    required: true,
    type: 'string',
  })
  benefit: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Job Template Requirement',
    description: 'The requirement of the job template',
    required: true,
    type: 'string',
  })
  requirement: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The currency id of the branch.',
    required: true,
    type: 'string',
  })
  currencyId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The company id of the branch.',
    required: true,
    type: 'string',
  })
  companyId: string;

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
    description: 'The job information of the job template.',
    type: CreateJobInformationDto,
    required: false,
  })
  jobInformation: CreateJobInformationDto;

  @IsArray()
  @IsString({ each: true })
  @ApiProperty({
    example: ['C#', '.NET', 'Azure'],
    description: 'The hashtags of the job template.',
    required: false,
    type: Array<string>,
  })
  hashTags: string[];
}
