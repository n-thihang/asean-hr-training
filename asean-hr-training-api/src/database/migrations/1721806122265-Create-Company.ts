import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCompany1721806122265 implements MigrationInterface {
    name = 'CreateCompany1721806122265'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`company\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`name\` varchar(100) NOT NULL, \`tax_code\` varchar(255) NOT NULL, \`fax_code\` varchar(50) NOT NULL, \`email\` varchar(100) NOT NULL, \`website\` varchar(255) NOT NULL, \`phone\` varchar(15) NOT NULL, \`established_date\` datetime NOT NULL, \`operation_date\` datetime NOT NULL, \`summary\` varchar(255) NOT NULL, \`description\` text NOT NULL, \`num_people\` int NOT NULL, \`logo\` varchar(255) NULL, \`address\` varchar(100) NOT NULL, \`country_id\` int NOT NULL, \`state_id\` int NOT NULL, \`city_id\` int NOT NULL, \`district_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, UNIQUE INDEX \`IDX_743592efc5e82ead8bf0b1e303\` (\`tax_code\`), UNIQUE INDEX \`IDX_ad16555d97123332046ae4cfcd\` (\`fax_code\`), UNIQUE INDEX \`IDX_b0fc567cf51b1cf717a9e8046a\` (\`email\`), UNIQUE INDEX \`IDX_e53ef0697f9d5d933fa075be1c\` (\`phone\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`company\` ADD CONSTRAINT \`FK_da8d0ef69eca5c05097d839d854\` FOREIGN KEY (\`country_id\`) REFERENCES \`country\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`company\` ADD CONSTRAINT \`FK_dd11711c017f302ee54503835d9\` FOREIGN KEY (\`state_id\`) REFERENCES \`state\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`company\` ADD CONSTRAINT \`FK_d7b20d7c22571e893baa057406a\` FOREIGN KEY (\`city_id\`) REFERENCES \`city\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`company\` ADD CONSTRAINT \`FK_e9c930cafb2f065a348a7c109e9\` FOREIGN KEY (\`district_id\`) REFERENCES \`district\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`company\` ADD CONSTRAINT \`FK_02d6084f6eb9912c0d8a35f9d0d\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`company\` ADD CONSTRAINT \`FK_b8fdf420e133fe881a11a5f7068\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`company\` DROP FOREIGN KEY \`FK_b8fdf420e133fe881a11a5f7068\``);
        await queryRunner.query(`ALTER TABLE \`company\` DROP FOREIGN KEY \`FK_02d6084f6eb9912c0d8a35f9d0d\``);
        await queryRunner.query(`ALTER TABLE \`company\` DROP FOREIGN KEY \`FK_e9c930cafb2f065a348a7c109e9\``);
        await queryRunner.query(`ALTER TABLE \`company\` DROP FOREIGN KEY \`FK_d7b20d7c22571e893baa057406a\``);
        await queryRunner.query(`ALTER TABLE \`company\` DROP FOREIGN KEY \`FK_dd11711c017f302ee54503835d9\``);
        await queryRunner.query(`ALTER TABLE \`company\` DROP FOREIGN KEY \`FK_da8d0ef69eca5c05097d839d854\``);
        await queryRunner.query(`DROP INDEX \`IDX_e53ef0697f9d5d933fa075be1c\` ON \`company\``);
        await queryRunner.query(`DROP INDEX \`IDX_b0fc567cf51b1cf717a9e8046a\` ON \`company\``);
        await queryRunner.query(`DROP INDEX \`IDX_ad16555d97123332046ae4cfcd\` ON \`company\``);
        await queryRunner.query(`DROP INDEX \`IDX_743592efc5e82ead8bf0b1e303\` ON \`company\``);
        await queryRunner.query(`DROP TABLE \`company\``);
    }

}
