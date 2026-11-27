import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterBranch1722585762991 implements MigrationInterface {
    name = 'AlterBranch1722585762991'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`IDX_1d7fa8d3d256bffea94028928f\` ON \`branch\``);
        await queryRunner.query(`DROP INDEX \`IDX_6e06693a4255ca9b0a9a366260\` ON \`branch\``);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE UNIQUE INDEX \`IDX_6e06693a4255ca9b0a9a366260\` ON \`branch\` (\`email\`)`);
        await queryRunner.query(`CREATE UNIQUE INDEX \`IDX_1d7fa8d3d256bffea94028928f\` ON \`branch\` (\`phone\`)`);
    }

}
