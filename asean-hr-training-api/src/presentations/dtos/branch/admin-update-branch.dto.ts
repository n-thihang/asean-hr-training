import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { UpdateBranchDto } from '.';

export class AdminUpdateBranchDto extends UpdateBranchDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The company id of the branch.',
    required: true,
    type: 'string',
  })
  companyId: string;
}
