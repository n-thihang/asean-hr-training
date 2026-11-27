import { MigrationInterface, QueryRunner } from "typeorm";

export class AddUrlFieldToSocialMediaTable1722391203817 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`social_media\` ADD \`url\` varchar(255) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`social_media\` DROP COLUMN \`url\``);
    }

}
