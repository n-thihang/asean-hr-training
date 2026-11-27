import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterHashtag1724296460116 implements MigrationInterface {
    name = 'AlterHashtag1724296460116'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`hash_tag\` DROP FOREIGN KEY \`FK_87a725a7cc3494c62441bacaf38\``);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` DROP FOREIGN KEY \`FK_4dbdf4ae217533f5ca7c6d766c2\``);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` CHANGE \`job_id\` \`job_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` CHANGE \`job_template_id\` \`job_template_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` ADD CONSTRAINT \`FK_87a725a7cc3494c62441bacaf38\` FOREIGN KEY (\`job_id\`) REFERENCES \`job\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` ADD CONSTRAINT \`FK_4dbdf4ae217533f5ca7c6d766c2\` FOREIGN KEY (\`job_template_id\`) REFERENCES \`job_template\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`hash_tag\` DROP FOREIGN KEY \`FK_4dbdf4ae217533f5ca7c6d766c2\``);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` DROP FOREIGN KEY \`FK_87a725a7cc3494c62441bacaf38\``);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` CHANGE \`job_template_id\` \`job_template_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` CHANGE \`job_id\` \`job_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` ADD CONSTRAINT \`FK_4dbdf4ae217533f5ca7c6d766c2\` FOREIGN KEY (\`job_template_id\`) REFERENCES \`job_template\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` ADD CONSTRAINT \`FK_87a725a7cc3494c62441bacaf38\` FOREIGN KEY (\`job_id\`) REFERENCES \`job\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
