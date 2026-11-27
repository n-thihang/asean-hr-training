import { CreateDistrictDto } from '@presentations/dtos/district/create-district.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdateDistrictDto extends CreateDistrictDto {
  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the district.',
    type: 'string',
  })
  @IsString()
  id: string;
}
