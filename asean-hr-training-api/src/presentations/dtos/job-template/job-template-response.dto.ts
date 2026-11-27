import { ApiProperty } from '@nestjs/swagger';
import { CurrencyResponseDto } from '@presentations/dtos/currency';
import { CompanyResponseDto } from '@presentations/dtos/company';
import { HashTagResponseDto } from '@presentations/dtos/hash-tag/hash-tag-reponse.dto';
import { JobInformationResponseDto } from '@presentations/dtos/job-information';

export class JobTemplateResponseDto {
  @ApiProperty({
    example: 'Job Template Id',
    description: 'The id of the job template.',
    required: true,
    type: 'string',
  })
  id: string;

  @ApiProperty({
    example: 'Job Template Title',
    description: 'The title of the job template.',
    required: true,
    type: 'string',
  })
  title: string;

  @ApiProperty({
    example: 'Job Template Summary',
    description: 'The summary of the job template.',
    required: true,
    type: 'string',
  })
  summary: string;

  @ApiProperty({
    example: 'Job Template Description',
    description: 'The description of the job template.',
    required: true,
    type: 'string',
  })
  description: string;

  @ApiProperty({
    example: false,
    description: 'Check whether the job template is salary negotiable or not',
    required: true,
    type: 'boolean',
  })
  isSalaryNegotiable: boolean;

  @ApiProperty({
    example: 0,
    description: 'The start point of the salary range',
    required: false,
    type: 'number',
  })
  salaryRangeFrom: number;

  @ApiProperty({
    example: 1000,
    description: 'The end point of the salary range',
    required: false,
    type: 'number',
  })
  salaryRangeTo: number;

  @ApiProperty({
    example: 'Job Template Remark',
    description: 'The remark of the job template',
    required: false,
    type: 'string',
  })
  remark: string;

  @ApiProperty({
    example: 'Job Template Benefit',
    description: 'The benefit of the job template',
    required: true,
    type: 'string',
  })
  benefit: string;

  @ApiProperty({
    example: 'Job Template Requirement',
    description: 'The requirement of the job template',
    required: true,
    type: 'string',
  })
  requirement: string;

  @ApiProperty({
    example: JobInformationResponseDto,
    description: 'The template job information.',
    type: JobInformationResponseDto,
  })
  jobInformation: JobInformationResponseDto;

  @ApiProperty({
    example: CurrencyResponseDto,
    description: 'The currency of the job template',
    type: CurrencyResponseDto,
  })
  currency: CurrencyResponseDto;

  @ApiProperty({
    example: CompanyResponseDto,
    description: 'The company of the job template',
    type: CompanyResponseDto,
  })
  company: CompanyResponseDto;

  @ApiProperty({
    example: [HashTagResponseDto],
    description: 'The hash tags of the job.',
    type: Array<HashTagResponseDto>,
    required: false,
  })
  hashTags: HashTagResponseDto[];
}
