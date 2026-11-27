import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCurriculumVitae1721805969367 implements MigrationInterface {
    name = 'CreateCurriculumVitae1721805969367'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`curriculum_vitae\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(50) NOT NULL, \`original_name\` varchar(255) NOT NULL, \`file_name\` varchar(255) NOT NULL, \`file_path\` varchar(2048) NOT NULL, \`file_size\` varchar(15) NOT NULL, \`user_id\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`curriculum_vitae\` ADD CONSTRAINT \`FK_c1764d2622ff823148dc1875006\` FOREIGN KEY (\`user_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`curriculum_vitae\` DROP FOREIGN KEY \`FK_c1764d2622ff823148dc1875006\``);
        await queryRunner.query(`DROP TABLE \`curriculum_vitae\``);
    }

}
