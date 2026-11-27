import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateStateTable1721266604816 implements MigrationInterface {
    name = 'CreateStateTable1721266604816'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`state\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`name\` varchar(200) NOT NULL DEFAULT '', \`initials\` varchar(50) NOT NULL DEFAULT '', \`area_code\` varchar(50) NOT NULL DEFAULT '', \`country_id\` int NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`state\` ADD CONSTRAINT \`FK_dd19065b0813dbffd8170ea6753\` FOREIGN KEY (\`country_id\`) REFERENCES \`country\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`state\` DROP FOREIGN KEY \`FK_dd19065b0813dbffd8170ea6753\``);
        await queryRunner.query(`DROP TABLE \`state\``);
    }

}
