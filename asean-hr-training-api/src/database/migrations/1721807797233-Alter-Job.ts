import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterJob1721807797233 implements MigrationInterface {
    name = 'AlterJob1721807797233'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job\` CHANGE \`publish_at\` \`published_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE \`how_to\` CHANGE \`publish_at\` \`published_at\` datetime NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP FOREIGN KEY \`FK_da5332957e4e903694b78657f81\``);
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP FOREIGN KEY \`FK_af7616885747288a97438bf5b74\``);
        await queryRunner.query(`ALTER TABLE \`job_information\` CHANGE \`job_id\` \`job_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`job_information\` CHANGE \`job_template_id\` \`job_template_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD CONSTRAINT \`FK_da5332957e4e903694b78657f81\` FOREIGN KEY (\`job_id\`) REFERENCES \`job\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD CONSTRAINT \`FK_af7616885747288a97438bf5b74\` FOREIGN KEY (\`job_template_id\`) REFERENCES \`job_template\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP FOREIGN KEY \`FK_af7616885747288a97438bf5b74\``);
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP FOREIGN KEY \`FK_da5332957e4e903694b78657f81\``);
        await queryRunner.query(`ALTER TABLE \`job_information\` CHANGE \`job_template_id\` \`job_template_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`job_information\` CHANGE \`job_id\` \`job_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD CONSTRAINT \`FK_af7616885747288a97438bf5b74\` FOREIGN KEY (\`job_template_id\`) REFERENCES \`job_template\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD CONSTRAINT \`FK_da5332957e4e903694b78657f81\` FOREIGN KEY (\`job_id\`) REFERENCES \`job\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`how_to\` CHANGE \`published_at\` \`publish_at\` datetime NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`job\` CHANGE \`published_at\` \`publish_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP`);
    }

}
