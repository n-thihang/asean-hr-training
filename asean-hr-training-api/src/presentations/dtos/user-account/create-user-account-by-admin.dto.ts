import { ApiProperty } from '@nestjs/swagger';
import { CreateUserAccountDto } from './create-user-account.dto';
import { IsOptional, IsUUID } from 'class-validator';

export class CreateUserAccountByAdminDto extends CreateUserAccountDto {
  @ApiProperty({
    example: '9969bd48-d3a1-4635-b862-ec4b5cc69776',
    description: 'A company id',
    required: false,
    type: 'string',
  })
  @IsUUID()
  @IsOptional()
  companyId: string;
}
