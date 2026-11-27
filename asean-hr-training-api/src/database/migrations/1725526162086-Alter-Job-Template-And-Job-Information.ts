import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterJobTemplateAndJobInformation1725526162086 implements MigrationInterface {
    name = 'AlterJobTemplateAndJobInformation1725526162086'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_template\` ADD \`job_information_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`job_template\` ADD UNIQUE INDEX \`IDX_2a11edf1ff2e632567b55a0eb1\` (\`job_information_id\`)`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD UNIQUE INDEX \`IDX_1b4a99a13502201b43e47853a5\` (\`job_information_id\`)`);
        await queryRunner.query(`ALTER TABLE \`curriculum_vitae\` ADD UNIQUE INDEX \`IDX_05babeb104fb18288fca1a12d0\` (\`name\`)`);
        await queryRunner.query(`CREATE UNIQUE INDEX \`REL_2a11edf1ff2e632567b55a0eb1\` ON \`job_template\` (\`job_information_id\`)`);
        await queryRunner.query(`CREATE UNIQUE INDEX \`REL_1b4a99a13502201b43e47853a5\` ON \`job\` (\`job_information_id\`)`);
        await queryRunner.query(`ALTER TABLE \`job_template\` ADD CONSTRAINT \`FK_2a11edf1ff2e632567b55a0eb19\` FOREIGN KEY (\`job_information_id\`) REFERENCES \`job_information\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_1b4a99a13502201b43e47853a54\` FOREIGN KEY (\`job_information_id\`) REFERENCES \`job_information\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_1b4a99a13502201b43e47853a54\``);
        await queryRunner.query(`ALTER TABLE \`job_template\` DROP FOREIGN KEY \`FK_2a11edf1ff2e632567b55a0eb19\``);
        await queryRunner.query(`DROP INDEX \`REL_1b4a99a13502201b43e47853a5\` ON \`job\``);
        await queryRunner.query(`DROP INDEX \`REL_2a11edf1ff2e632567b55a0eb1\` ON \`job_template\``);
        await queryRunner.query(`ALTER TABLE \`curriculum_vitae\` DROP INDEX \`IDX_05babeb104fb18288fca1a12d0\``);
        await queryRunner.query(`ALTER TABLE \`job\` DROP INDEX \`IDX_1b4a99a13502201b43e47853a5\``);
        await queryRunner.query(`ALTER TABLE \`job_template\` DROP INDEX \`IDX_2a11edf1ff2e632567b55a0eb1\``);
        await queryRunner.query(`ALTER TABLE \`job_template\` DROP COLUMN \`job_information_id\``);
    }

}
