import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterJob1723169259591 implements MigrationInterface {
    name = 'AlterJob1723169259591'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job\` ADD \`address\` varchar(100) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job\` DROP COLUMN \`address\``);
    }

}
