import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';
import { CityResponseDto } from '../city';
import { CompanyResponseDto } from '../company';
import { CountryResponseDto } from '../country';
import { CurrencyResponseDto } from '../currency';
import { DistrictResponseDto } from '../district';
import { StateResponseDto } from '../state';
import { AppliedJobResponseDto } from '../applied-job';
import { FORMAT_DATETIME } from '@infrastructure/common/constants';
import { HashTagResponseDto } from '@presentations/dtos/hash-tag/hash-tag-reponse.dto';
import { JobInformationResponseDto } from '@presentations/dtos/job-information';

export class JobResponseDto {
  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the job.',
    type: 'string',
  })
  @IsString()
  id: string;

  @ApiProperty({
    example: 'Software Engineer',
    description: 'The title of the job.',
    type: 'string',
  })
  @IsString()
  title: string;

  @ApiProperty({
    example: 'Responsible for developing software solutions.',
    description: 'A brief summary of the job.',
    type: 'string',
  })
  @IsString()
  summary: string;

  @ApiProperty({
    example: 'Develop and maintain software applications.',
    description: 'A detailed description of the job.',
    type: 'string',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: true,
    description: 'Indicates if the salary is negotiable.',
    type: 'boolean',
  })
  @IsBoolean()
  isSalaryNegotiable: boolean;

  @ApiProperty({
    example: 50000,
    description: 'The minimum salary range for the job.',
    type: 'number',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  salaryRangeFrom?: number;

  @ApiProperty({
    example: 100000,
    description: 'The maximum salary range for the job.',
    type: 'number',
    required: false,
  })
  @IsOptional()
  @IsNumber()
  salaryRangeTo?: number;

  @ApiProperty({
    example: 'Experience with Node.js preferred.',
    description: 'Additional remarks about the job.',
    type: 'string',
    required: false,
  })
  @IsOptional()
  @IsString()
  remark?: string;

  @ApiProperty({
    example: 'Health insurance, flexible working hours.',
    description: 'The benefits offered with the job.',
    type: 'string',
  })
  @IsString()
  benefit: string;

  @ApiProperty({
    example: 'Must have strong problem-solving skills.',
    description: 'The requirements for the job.',
    type: 'string',
  })
  @IsString()
  requirement: string;

  @ApiProperty({
    example: 'contact@company.com',
    description: 'The email contact for the job.',
    type: 'string',
  })
  @IsEmail()
  emailContact: string;

  @ApiProperty({
    example: '+84123456789',
    description: 'The phone number for the job.',
    type: 'string',
  })
  @IsString()
  phone: string;

  @ApiProperty({
    example: '123 Main St, Cityville',
    description: 'The address where the job is located.',
    type: 'string',
  })
  @IsString()
  address: string;

  @ApiProperty({
    example: true,
    description: 'Indicates if the job is active.',
    type: 'boolean',
  })
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({
    example: '2024-08-01T00:00:00Z',
    description: 'The date and time when the job was published.',
    type: FORMAT_DATETIME,
  })
  @IsString()
  publishedAt: string;

  @ApiProperty({
    example: '2024-12-31T23:59:59Z',
    description: 'The application deadline for the job.',
    type: FORMAT_DATETIME,
  })
  @IsString()
  applicationDeadline: string;

  @ApiProperty({
    example: true,
    description: 'Indicates if a CV is required for the job application.',
    type: 'boolean',
  })
  @IsBoolean()
  isCvRequired: boolean;

  @ApiProperty({
    example: 1234,
    description: 'The number of visitors to the job listing.',
    type: 'number',
  })
  @IsNumber()
  visitor: number;

  @ApiProperty({
    example: JobInformationResponseDto,
    description: 'The job information.',
    type: JobInformationResponseDto,
  })
  jobInformation: JobInformationResponseDto;

  @ApiProperty({
    example: CompanyResponseDto,
    description: 'The company posting the job.',
    type: CompanyResponseDto,
  })
  company: CompanyResponseDto;

  @ApiProperty({
    example: CurrencyResponseDto,
    description: 'The currency for the salary.',
    type: CurrencyResponseDto,
  })
  currency: CurrencyResponseDto;

  @ApiProperty({
    example: CountryResponseDto,
    description: 'The country where the job is located.',
    type: CountryResponseDto,
  })
  country: CountryResponseDto;

  @ApiProperty({
    example: StateResponseDto,
    description: 'The state where the job is located.',
    type: StateResponseDto,
    required: false,
  })
  @IsOptional()
  state?: StateResponseDto;

  @ApiProperty({
    example: CityResponseDto,
    description: 'The city where the job is located.',
    type: CityResponseDto,
    required: false,
  })
  @IsOptional()
  city?: CityResponseDto;

  @ApiProperty({
    example: DistrictResponseDto,
    description: 'The district where the job is located.',
    type: DistrictResponseDto,
    required: false,
  })
  @IsOptional()
  district?: DistrictResponseDto;

  @ApiProperty({
    example: [AppliedJobResponseDto],
    description: 'The applied curriculum vitaes of the job.',
    type: Array<AppliedJobResponseDto>,
    required: false,
  })
  appliedJobs?: AppliedJobResponseDto[];

  @ApiProperty({
    example: [HashTagResponseDto],
    description: 'The hash tags of the job.',
    type: Array<HashTagResponseDto>,
    required: false,
  })
  hashTags: HashTagResponseDto[];
}
