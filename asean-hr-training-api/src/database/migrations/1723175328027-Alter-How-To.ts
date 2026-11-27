import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterHowTo1723175328027 implements MigrationInterface {
    name = 'AlterHowTo1723175328027'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`how_to\` ADD \`uuid\` varchar(36) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`how_to\` DROP COLUMN \`image_url\``);
        await queryRunner.query(`ALTER TABLE \`how_to\` ADD \`image_url\` varchar(2048) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`how_to\` DROP COLUMN \`image_url\``);
        await queryRunner.query(`ALTER TABLE \`how_to\` ADD \`image_url\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`how_to\` DROP COLUMN \`uuid\``);
    }

}
