import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSocialMedia1721806548157 implements MigrationInterface {
    name = 'CreateSocialMedia1721806548157'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`social_media\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`type\` enum ('Google', 'Facebook', 'Youtube', 'LinkedIn') NOT NULL, \`company_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`social_media\` ADD CONSTRAINT \`FK_5000cefc881bde093a7f3af0bea\` FOREIGN KEY (\`company_id\`) REFERENCES \`company\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`social_media\` ADD CONSTRAINT \`FK_a91bb0c6c51dd36dd92ae45defb\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`social_media\` ADD CONSTRAINT \`FK_1d8eead59cb32524221cb8a47d5\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`social_media\` DROP FOREIGN KEY \`FK_1d8eead59cb32524221cb8a47d5\``);
        await queryRunner.query(`ALTER TABLE \`social_media\` DROP FOREIGN KEY \`FK_a91bb0c6c51dd36dd92ae45defb\``);
        await queryRunner.query(`ALTER TABLE \`social_media\` DROP FOREIGN KEY \`FK_5000cefc881bde093a7f3af0bea\``);
        await queryRunner.query(`DROP TABLE \`social_media\``);
    }

}
