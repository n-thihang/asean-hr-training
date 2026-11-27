import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterJobInformation1724137636216 implements MigrationInterface {
    name = 'AlterJobInformation1724137636216'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_information\` CHANGE \`emplement_type\` \`emplement_type\` enum ('Full-time', 'Part-time') NOT NULL DEFAULT 'Full-time'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_information\` CHANGE \`emplement_type\` \`emplement_type\` enum ('Full-time', 'Past-time') NOT NULL DEFAULT 'Full-time'`);
    }

}
