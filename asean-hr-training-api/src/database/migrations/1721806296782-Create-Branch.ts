import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateBranch1721806296782 implements MigrationInterface {
    name = 'CreateBranch1721806296782'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`branch\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`name\` varchar(50) NOT NULL, \`is_primary\` tinyint NOT NULL DEFAULT 0, \`phone\` varchar(15) NOT NULL, \`email\` varchar(100) NOT NULL, \`address\` varchar(100) NULL, \`country_id\` int NOT NULL, \`state_id\` int NOT NULL, \`city_id\` int NOT NULL, \`district_id\` int NOT NULL, \`company_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, UNIQUE INDEX \`IDX_1d7fa8d3d256bffea94028928f\` (\`phone\`), UNIQUE INDEX \`IDX_6e06693a4255ca9b0a9a366260\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD CONSTRAINT \`FK_1836bba4ee67d8d8225f42e12c9\` FOREIGN KEY (\`country_id\`) REFERENCES \`country\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD CONSTRAINT \`FK_0c67e1cffdbd8d7cd18595e31b4\` FOREIGN KEY (\`state_id\`) REFERENCES \`state\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD CONSTRAINT \`FK_f5ef543824472fcefeaf99d4f67\` FOREIGN KEY (\`city_id\`) REFERENCES \`city\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD CONSTRAINT \`FK_39855b436da8223875fc113e2ed\` FOREIGN KEY (\`district_id\`) REFERENCES \`district\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD CONSTRAINT \`FK_876085341242e41592b0e6b15e0\` FOREIGN KEY (\`company_id\`) REFERENCES \`company\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD CONSTRAINT \`FK_863a51d2a630c461cfdf662273a\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`branch\` ADD CONSTRAINT \`FK_44dbf3ec2e19d77e8e703d700cb\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`branch\` DROP FOREIGN KEY \`FK_44dbf3ec2e19d77e8e703d700cb\``);
        await queryRunner.query(`ALTER TABLE \`branch\` DROP FOREIGN KEY \`FK_863a51d2a630c461cfdf662273a\``);
        await queryRunner.query(`ALTER TABLE \`branch\` DROP FOREIGN KEY \`FK_876085341242e41592b0e6b15e0\``);
        await queryRunner.query(`ALTER TABLE \`branch\` DROP FOREIGN KEY \`FK_39855b436da8223875fc113e2ed\``);
        await queryRunner.query(`ALTER TABLE \`branch\` DROP FOREIGN KEY \`FK_f5ef543824472fcefeaf99d4f67\``);
        await queryRunner.query(`ALTER TABLE \`branch\` DROP FOREIGN KEY \`FK_0c67e1cffdbd8d7cd18595e31b4\``);
        await queryRunner.query(`ALTER TABLE \`branch\` DROP FOREIGN KEY \`FK_1836bba4ee67d8d8225f42e12c9\``);
        await queryRunner.query(`DROP INDEX \`IDX_6e06693a4255ca9b0a9a366260\` ON \`branch\``);
        await queryRunner.query(`DROP INDEX \`IDX_1d7fa8d3d256bffea94028928f\` ON \`branch\``);
        await queryRunner.query(`DROP TABLE \`branch\``);
    }

}
