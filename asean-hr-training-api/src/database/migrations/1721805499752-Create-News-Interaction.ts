import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateNewsInteraction1721805499752 implements MigrationInterface {
    name = 'CreateNewsInteraction1721805499752'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`news_interaction\` (\`id\` int NOT NULL AUTO_INCREMENT, \`interaction_type\` enum ('View', 'Read') NOT NULL DEFAULT 'Read', \`news_id\` int NOT NULL, \`user_id\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`news_interaction\` ADD CONSTRAINT \`FK_12c7de7c30343d5352277a8375f\` FOREIGN KEY (\`news_id\`) REFERENCES \`news\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`news_interaction\` ADD CONSTRAINT \`FK_d73037d49acada26c122c900787\` FOREIGN KEY (\`user_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`news_interaction\` DROP FOREIGN KEY \`FK_d73037d49acada26c122c900787\``);
        await queryRunner.query(`ALTER TABLE \`news_interaction\` DROP FOREIGN KEY \`FK_12c7de7c30343d5352277a8375f\``);
        await queryRunner.query(`DROP TABLE \`news_interaction\``);
    }

}
