import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterJob1723171216259 implements MigrationInterface {
    name = 'AlterJob1723171216259'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`IDX_fb2d45bd11d831ca9403e10e8e\` ON \`job\``);
        await queryRunner.query(`DROP INDEX \`IDX_fdb859f19a2fb5b6c1cf6604d4\` ON \`job\``);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE UNIQUE INDEX \`IDX_fdb859f19a2fb5b6c1cf6604d4\` ON \`job\` (\`phone\`)`);
        await queryRunner.query(`CREATE UNIQUE INDEX \`IDX_fb2d45bd11d831ca9403e10e8e\` ON \`job\` (\`email_contact\`)`);
    }

}
