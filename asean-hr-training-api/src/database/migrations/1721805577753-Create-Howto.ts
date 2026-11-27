import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateHowto1721805577753 implements MigrationInterface {
    name = 'CreateHowto1721805577753'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`how_to\` (\`id\` int NOT NULL AUTO_INCREMENT, \`image_url\` varchar(255) NOT NULL, \`title\` varchar(100) NOT NULL, \`sub_title\` varchar(80) NOT NULL, \`summary\` varchar(255) NOT NULL, \`content\` text NOT NULL, \`is_published\` tinyint NOT NULL DEFAULT 0, \`publish_at\` datetime NOT NULL, \`country_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`how_to\` ADD CONSTRAINT \`FK_2696aa7f004f6acd3978f81466d\` FOREIGN KEY (\`country_id\`) REFERENCES \`country\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`how_to\` ADD CONSTRAINT \`FK_7244db27e0484d3b502d5b39b2a\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`how_to\` ADD CONSTRAINT \`FK_3e2b395ee39d0aab1751d53fb02\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`how_to\` DROP FOREIGN KEY \`FK_3e2b395ee39d0aab1751d53fb02\``);
        await queryRunner.query(`ALTER TABLE \`how_to\` DROP FOREIGN KEY \`FK_7244db27e0484d3b502d5b39b2a\``);
        await queryRunner.query(`ALTER TABLE \`how_to\` DROP FOREIGN KEY \`FK_2696aa7f004f6acd3978f81466d\``);
        await queryRunner.query(`DROP TABLE \`how_to\``);
    }

}
