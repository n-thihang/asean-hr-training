import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateJobInformation1723443397090 implements MigrationInterface {
    name = 'UpdateJobInformation1723443397090'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD \`uuid\` varchar(36) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP COLUMN \`uuid\``);
    }

}
