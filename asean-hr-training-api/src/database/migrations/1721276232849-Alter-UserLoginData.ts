import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterUserLoginData1721276232849 implements MigrationInterface {
    name = 'AlterUserLoginData1721276232849'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_login_data\` CHANGE \`user_position\` \`user_position\` enum ('User', 'CompanyUser', 'CompanyManager', 'Admin') NOT NULL DEFAULT 'User'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_login_data\` CHANGE \`user_position\` \`user_position\` enum ('SuperManagement', 'CountryManagement', 'CompanyUser', 'User') NOT NULL DEFAULT 'User'`);
    }

}
