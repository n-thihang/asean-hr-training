import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateNews1721805411542 implements MigrationInterface {
    name = 'CreateNews1721805411542'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`news\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`image_url\` varchar(255) NULL, \`title\` varchar(100) NOT NULL DEFAULT '', \`sub_title\` varchar(80) NOT NULL DEFAULT '', \`summary\` varchar(255) NOT NULL DEFAULT '', \`content\` text NOT NULL, \`is_published\` tinyint NOT NULL DEFAULT 0, \`published_at\` datetime NOT NULL, \`country_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`news\` ADD CONSTRAINT \`FK_a152775bb58b7f21584e3983722\` FOREIGN KEY (\`country_id\`) REFERENCES \`country\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`news\` ADD CONSTRAINT \`FK_b3eebe4b2354f9779deac18bf50\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`news\` ADD CONSTRAINT \`FK_5ba7f768b1fcb8278686537e14b\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`news\` DROP FOREIGN KEY \`FK_5ba7f768b1fcb8278686537e14b\``);
        await queryRunner.query(`ALTER TABLE \`news\` DROP FOREIGN KEY \`FK_b3eebe4b2354f9779deac18bf50\``);
        await queryRunner.query(`ALTER TABLE \`news\` DROP FOREIGN KEY \`FK_a152775bb58b7f21584e3983722\``);
        await queryRunner.query(`DROP TABLE \`news\``);
    }

}
