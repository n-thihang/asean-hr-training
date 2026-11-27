import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCurrency1721806633939 implements MigrationInterface {
    name = 'CreateCurrency1721806633939'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`currency\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`currency\` varchar(50) NOT NULL, \`initials\` varchar(10) NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`currency\` ADD CONSTRAINT \`FK_6d2e77f0e2b061f2cb8d7aae4f1\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`currency\` ADD CONSTRAINT \`FK_4fb777e298bb4af658036c88ff2\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`currency\` DROP FOREIGN KEY \`FK_4fb777e298bb4af658036c88ff2\``);
        await queryRunner.query(`ALTER TABLE \`currency\` DROP FOREIGN KEY \`FK_6d2e77f0e2b061f2cb8d7aae4f1\``);
        await queryRunner.query(`DROP TABLE \`currency\``);
    }

}
