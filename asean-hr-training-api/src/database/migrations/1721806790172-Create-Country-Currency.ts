import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCountryCurrency1721806790172 implements MigrationInterface {
    name = 'CreateCountryCurrency1721806790172'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`country_currencies\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`country_id\` int NOT NULL, \`currency_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`country_currencies\` ADD CONSTRAINT \`FK_c92874cdba97f440342b5d593e6\` FOREIGN KEY (\`country_id\`) REFERENCES \`country\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`country_currencies\` ADD CONSTRAINT \`FK_41fb0b46c9827e3cceb5f78c602\` FOREIGN KEY (\`currency_id\`) REFERENCES \`currency\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`country_currencies\` ADD CONSTRAINT \`FK_aedcbf751cb2a429ee67da5153b\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`country_currencies\` ADD CONSTRAINT \`FK_29bf7bb1f46866f427756ca461c\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`country_currencies\` DROP FOREIGN KEY \`FK_29bf7bb1f46866f427756ca461c\``);
        await queryRunner.query(`ALTER TABLE \`country_currencies\` DROP FOREIGN KEY \`FK_aedcbf751cb2a429ee67da5153b\``);
        await queryRunner.query(`ALTER TABLE \`country_currencies\` DROP FOREIGN KEY \`FK_41fb0b46c9827e3cceb5f78c602\``);
        await queryRunner.query(`ALTER TABLE \`country_currencies\` DROP FOREIGN KEY \`FK_c92874cdba97f440342b5d593e6\``);
        await queryRunner.query(`DROP TABLE \`country_currencies\``);
    }

}
