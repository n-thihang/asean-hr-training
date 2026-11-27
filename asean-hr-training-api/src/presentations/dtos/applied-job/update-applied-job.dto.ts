import { AppliedJobStatus } from '@domain/common/enums/applied-job';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator';
import { IsDateCustom } from '@infrastructure/common/decorators/is-date-custom.decorator';
import { DATE_FORMAT_REGEX } from '@infrastructure/common/constants/regex.constant';
import { FORMAT_DATE } from '@infrastructure/common/constants';

export class UpdateAppliedJobDto {
  @IsEnum(AppliedJobStatus)
  @IsNotEmpty()
  @ApiProperty({
    example: AppliedJobStatus.Applied,
    description: 'The status of the applied job.',
    type: 'enum',
    enum: AppliedJobStatus,
    required: true,
  })
  status: AppliedJobStatus;

  @IsString()
  @IsOptional()
  @MaxLength(1000)
  @ApiProperty({
    example: 'Applied Job Memo',
    description: 'The memo of the applied job.',
    required: false,
    type: 'string',
  })
  memo?: string;

  @IsOptional()
  @ApiProperty({
    description: 'The curriculum vitae file of the applied job.',
    required: false,
    type: 'file',
  })
  curriculumVitaeFile?: Express.Multer.File;

  @IsString()
  @IsOptional()
  @ApiProperty({
    example: 'Applied Job Cover Letter',
    description: 'The cover letter of the applied job.',
    required: false,
    type: 'string',
  })
  coverLetter?: string;

  @IsNotEmpty({ message: 'application date should not be empty' })
  @IsString({ message: 'application date is a string' })
  @Matches(DATE_FORMAT_REGEX, {
    message: `application date must be in ${FORMAT_DATE} format`,
  })
  @IsDateCustom('', {
    message: 'the application date provided is not a valid date',
  })
  @ApiProperty({
    example: '06/03/2023',
    description: `The application date of the applied job. Format: ${FORMAT_DATE}`,
    type: 'string',
  })
  applicationDate: Date;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: '1',
    description: 'The id of the job that was applied.',
    required: true,
    type: 'string',
  })
  jobId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: '1',
    description: 'The applicant id of the applied job.',
    required: true,
    type: 'string',
  })
  applicantId: string;
}
