import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterUserAccount1722394089831 implements MigrationInterface {
    name = 'AlterUserAccount1722394089831'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_account\` ADD \`company_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`user_account\` ADD CONSTRAINT \`FK_b2f82a5d38cb83d8b992ae7748f\` FOREIGN KEY (\`company_id\`) REFERENCES \`company\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_account\` DROP FOREIGN KEY \`FK_b2f82a5d38cb83d8b992ae7748f\``);
        await queryRunner.query(`ALTER TABLE \`user_account\` DROP COLUMN \`company_id\``);
    }

}
