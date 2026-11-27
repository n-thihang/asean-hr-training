import { AppliedJobStatus } from '@domain/common/enums/applied-job';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';

export class UpdateAppliedJobStatusDto {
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
}
