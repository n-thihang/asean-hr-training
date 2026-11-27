import { CreateCityDto } from '@presentations/dtos/city/create-city.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdateCityDto extends CreateCityDto {
  @ApiProperty({
    example: '39c75bb2-73c9-4e9b-a994-5991d5f38469',
    description: 'The UUID of the city.',
    type: 'string',
  })
  @IsString()
  id: string;
}
