import { MigrationInterface, QueryRunner } from "typeorm";

export class Migrations1723081787778 implements MigrationInterface {
    name = 'Migrations1723081787778'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_information\` CHANGE \`posision\` \`position\` varchar(50) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_information\` CHANGE \`position\` \`posision\` varchar(50) NOT NULL`);
    }

}
