import { IsNotEmpty, IsString } from 'class-validator';
import { CreateBranchDto } from './create-branch.dto';
import { ApiProperty } from '@nestjs/swagger';

export class AdminCreateBranchDto extends CreateBranchDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    description: 'The company id of the branch.',
    required: true,
    type: 'string',
  })
  companyId: string;
}
