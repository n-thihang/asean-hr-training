import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterCompany1721806481018 implements MigrationInterface {
    name = 'AlterCompany1721806481018'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`company\` ADD \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`company\` ADD \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`company\` ADD \`deleted_at\` datetime(6) NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`company\` DROP COLUMN \`deleted_at\``);
        await queryRunner.query(`ALTER TABLE \`company\` DROP COLUMN \`updated_at\``);
        await queryRunner.query(`ALTER TABLE \`company\` DROP COLUMN \`created_at\``);
    }

}
