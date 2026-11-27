import { ApiProperty } from '@nestjs/swagger';
import { Gender } from '@domain/common/enums/user-account';
import { EmplementType } from '@domain/common/enums/job-information/emplement-type.enum';

export class JobInformationResponseDto {
  @ApiProperty({
    example: 'Job Information UUID',
    description: 'The UUID of the job information',
    required: true,
    type: 'string',
  })
  id: string;

  @ApiProperty({
    example: 'Job Information Position',
    description: 'The hiring position of the job information',
    required: true,
    type: 'string',
  })
  position: string;

  @ApiProperty({
    example: 'Job Information Experience Require',
    description: 'The job information require experience or not',
    required: true,
    type: 'boolean',
  })
  isExperienceRequired: boolean;

  @ApiProperty({
    example: 'Job Information Experience From',
    description: 'The job information experience required from ...',
    required: true,
    type: 'number',
  })
  experienceFrom: number;

  @ApiProperty({
    example: 'Job Information Experience To',
    description: 'The job information experience required to ...',
    required: true,
    type: 'number',
  })
  experienceTo: number;

  @ApiProperty({
    example: 'Job Information Experience Level',
    description: 'The job information experience level required ',
    required: true,
    type: 'string',
  })
  experienceLevel: string;

  @ApiProperty({
    example: 'Job Information Number Of People',
    description: 'The job information require how many people',
    required: true,
    type: 'number',
  })
  numPeopleRequired: number;

  @ApiProperty({
    example: 'Job Information Emplement Type',
    description: 'The job information require what kind of emplement (fulltime or part-time)',
    required: true,
    type: 'string',
  })
  emplementType: EmplementType;

  @ApiProperty({
    example: 'Job Information Gender Require',
    description: 'The job information require gender or not',
    required: true,
    type: 'boolean',
  })
  isGenderRequired: boolean;

  @ApiProperty({
    example: 'Job Information Gender Requirement',
    description: 'The job information gender require male or female',
    required: true,
    type: 'string',
  })
  genderRequirement: Gender;
}
