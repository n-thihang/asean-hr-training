import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterHashTag1723603867499 implements MigrationInterface {
    name = 'AlterHashTag1723603867499'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`hash_tag\` ADD \`uuid\` varchar(36) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`hash_tag\` DROP COLUMN \`uuid\``);
    }

}
