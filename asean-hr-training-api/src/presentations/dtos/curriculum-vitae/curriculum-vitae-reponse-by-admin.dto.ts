import { ApiProperty } from '@nestjs/swagger';
import { UserAccountResponseDto } from '../user-account';

export class CurriculumVitaeResponseDtoByAdmin {
  @ApiProperty({
    example: '1',
    description: 'The unique identifier of the currculum vitae.',
    type: 'string',
  })
  id: number;

  @ApiProperty({
    example: 'John Best-CV',
    type: 'string',
    description: 'The file name of the CV',
  })
  name: string;

  @ApiProperty({
    example: 'john_best_cv.pdf',
    type: 'string',
    description: 'Original file name',
  })
  originalName: string;

  @ApiProperty({
    example: '1234-myfile.pdf',
    type: 'string',
    description: 'Generated file name',
  })
  fileName: string;

  @ApiProperty({
    example: 'https://firebase.storage.com/1234-myfile.pdf',
    type: 'string',
    description: 'The file URL',
  })
  filePath: string;
  @ApiProperty({
    example: '10',
    type: 'string',
    description: 'The file size in MB',
  })
  fileSize: string;

  @ApiProperty({
    example: UserAccountResponseDto,
    description: 'The curriculum vitae of User.',
    type: UserAccountResponseDto,
    required: true,
  })
  user: UserAccountResponseDto;
}
