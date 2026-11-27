import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterRole1721275626704 implements MigrationInterface {
    name = 'AlterRole1721275626704'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`role\` CHANGE \`method\` \`name\` varchar(100) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`role\` CHANGE \`name\` \`method\` varchar(100) NOT NULL`);
    }

}
