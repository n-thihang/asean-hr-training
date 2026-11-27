import { ApiProperty } from '@nestjs/swagger';
import { FORMAT_DATETIME } from '@infrastructure/common/constants';

export class HowToResponseDto {
  @ApiProperty({
    example: 'f3dbd343-cb88-4204-80be-74273e83fefa',
    description: 'The id of the how to.',
    type: 'string',
  })
  id: string;

  @ApiProperty({
    example:
      'https://storage.googleapis.com/asean-19902.appspot.com/how-to/1723111185181_02.png?GoogleAccessId=firebase-adminsdk-u3m2g%40asean-19902.iam.gserviceaccount.com&Expires=1723111389&Signature=BbkWWT8yPAnYVzXcuF7zkfoM8VtxUEosBnLkGQT5kyt895IribB49y4cJ9Sigkop2gUj8byvyC7d79fk8LTr45sSs0t7f2J2kXhXAVW2zw0x3BQFH%2FH0SPJEGRff0zD8dArtXrHysFJDk3eFF9aOHacNO%2BNkCuPNmjE3MQ5DZ31flBGxPWJkmRIceb9yk7%2Fpl90HmazLRCoLgYozWhskyeeAYj%2BeweAtBViZT1e8rifzywb64CY5wwl3o1UgsKuR6orYMitWb5s3M3GOuLg7w4WkG5ftpQ9B2RppMJhvr5xbPPaZAowZK%2BBIX98%2Bs0WO6LWhwhRd29iAIf6x47ey2g%3D%3D',
    description: 'The image url of how to.',
    type: 'string',
  })
  imageUrl: string;

  @ApiProperty({
    example: 'How to  draw',
    description: 'The title of how to.',
    type: 'string',
  })
  title: string;

  @ApiProperty({
    example: 'Using pencil',
    description: 'The subTitle of how to.',
    type: 'string',
  })
  subTitle: string;

  @ApiProperty({
    example: 'How to draw using pencil',
    description: 'The summary of how to.',
    type: 'string',
  })
  summary: string;

  @ApiProperty({
    example: 'Art',
    description: 'The content of how to.',
    type: 'string',
  })
  content: string;

  @ApiProperty({
    example: 'true',
    description: 'The status published of how to.',
    type: 'boolean',
  })
  isPublished: boolean;

  @ApiProperty({
    example: '2024-07-26 01:59:04',
    description: 'The datetime published of how to.',
    type: FORMAT_DATETIME,
  })
  publishedAt: string;

  @ApiProperty({
    example: '2',
    description: 'The countryID of how to.',
    type: 'number',
  })
  countryId: number;

  @ApiProperty({
    example: '2024-07-26 01:59:04',
    description: 'The date created of how to.',
    type: 'Date',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2024-07-27 01:59:04',
    description: 'The date updated of how to.',
    type: 'Date',
  })
  updatedAt: Date;
}
