import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateOutbox1722219645413 implements MigrationInterface {
    name = 'CreateOutbox1722219645413'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`outbox\` (\`id\` bigint NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`is_sent\` tinyint NOT NULL DEFAULT 0, \`is_handle\` tinyint NOT NULL DEFAULT 0, \`is_error\` tinyint NOT NULL DEFAULT 0, \`exchange\` varchar(32) NOT NULL DEFAULT '', \`routing_key\` varchar(32) NOT NULL DEFAULT '', \`payload\` varchar(10000) NULL DEFAULT '', \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`outbox\``);
    }

}
