import { RequestMethod } from 'src/domain/common/enums/http/method.enum';
import { ApiProperty } from '@nestjs/swagger';

export class PermissionResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  method: RequestMethod;

  @ApiProperty()
  description: string;

  @ApiProperty()
  isActive: boolean;
}
