import { AppliedJobStatus } from '@domain/common/enums/applied-job';
import { UserAccountResponseDto } from '../user-account';
import { ApiProperty } from '@nestjs/swagger';
import { JobResponseDto } from '../job';
import { FORMAT_DATE } from '@infrastructure/common/constants';

export class AppliedJobResponseDto {
  id: string;

  @ApiProperty({
    example: AppliedJobStatus.Applied,
    description: 'The status of the applied job.',
    type: 'enum',
    enum: AppliedJobStatus,
    required: true,
  })
  status: AppliedJobStatus;

  @ApiProperty({
    example: 'Applied Job Memo',
    description: 'The memo of the applied job.',
    required: false,
    type: 'string',
  })
  memo?: string;

  @ApiProperty({
    description: 'The original name of the curriculum vitae file.',
    required: false,
    type: 'string',
  })
  originalName?: string;

  @ApiProperty({
    description: 'The modified file name of the curriculum vitae file.',
    required: false,
    type: 'string',
  })
  fileName?: string;

  @ApiProperty({
    description: 'The file path of the curriculum vitae file.',
    required: false,
    type: 'string',
  })
  filePath?: string;

  @ApiProperty({
    example: 'Applied Job Cover Letter',
    description: 'The cover letter of the applied job.',
    required: false,
    type: 'string',
  })
  coverLetter?: string;

  @ApiProperty({
    example: '06/03/2023',
    description: 'The application date of the applied job.',
    type: FORMAT_DATE,
  })
  applicationDate: string;

  @ApiProperty({
    example: JobResponseDto,
    description: 'The job of the applied job.',
    type: JobResponseDto,
    required: true,
  })
  job: JobResponseDto;

  @ApiProperty({
    example: UserAccountResponseDto,
    description: 'The applicant of the applied job.',
    type: UserAccountResponseDto,
    required: true,
  })
  applicant: UserAccountResponseDto;
}
