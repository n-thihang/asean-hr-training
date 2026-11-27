import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCountryTable1721266542805 implements MigrationInterface {
    name = 'CreateCountryTable1721266542805'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`country\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`name\` varchar(200) NULL, \`initials\` varchar(50) NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, UNIQUE INDEX \`IDX_2c5aa339240c0c3ae97fcc9dc4\` (\`name\`), UNIQUE INDEX \`IDX_baf5d792814d7ed3da943dfd39\` (\`initials\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`IDX_baf5d792814d7ed3da943dfd39\` ON \`country\``);
        await queryRunner.query(`DROP INDEX \`IDX_2c5aa339240c0c3ae97fcc9dc4\` ON \`country\``);
        await queryRunner.query(`DROP TABLE \`country\``);
    }

}
