import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterOutbox1722237830420 implements MigrationInterface {
    name = 'AlterOutbox1722237830420'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`outbox\` DROP COLUMN \`payload\``);
        await queryRunner.query(`ALTER TABLE \`outbox\` ADD \`payload\` text NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`outbox\` DROP COLUMN \`payload\``);
        await queryRunner.query(`ALTER TABLE \`outbox\` ADD \`payload\` varchar(10000) NULL DEFAULT ''`);
    }

}
