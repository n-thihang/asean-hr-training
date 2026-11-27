import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateJob1721807393554 implements MigrationInterface {
    name = 'CreateJob1721807393554'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`hash_tag\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(70) NOT NULL, \`type\` enum ('job', 'skill') NOT NULL DEFAULT 'job', \`job_id\` int NOT NULL, \`job_template_id\` int NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`job_template\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`title\` varchar(100) NOT NULL, \`summary\` varchar(255) NOT NULL, \`description\` text NOT NULL, \`is_salary_negotiable\` tinyint NOT NULL DEFAULT 0, \`salary_range_from\` int NULL, \`salary_range_to\` int NULL, \`remark\` text NULL, \`benefit\` text NOT NULL, \`requirement\` text NOT NULL, \`company_id\` int NOT NULL, \`currency_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`job_information\` (\`id\` int NOT NULL AUTO_INCREMENT, \`posision\` varchar(50) NOT NULL, \`is_experience_required\` tinyint NOT NULL DEFAULT 0, \`experience_from\` int NOT NULL, \`experience_to\` int NOT NULL, \`experience_level\` varchar(50) NOT NULL, \`num_people_required\` int NOT NULL, \`emplement_type\` enum ('Full-time', 'Past-time') NOT NULL DEFAULT 'Full-time', \`is_gender_required\` tinyint NOT NULL DEFAULT 0, \`gender_requirement\` enum ('Male', 'Female') NULL, \`job_id\` int NOT NULL, \`job_template_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, UNIQUE INDEX \`REL_da5332957e4e903694b78657f8\` (\`job_id\`), UNIQUE INDEX \`REL_af7616885747288a97438bf5b7\` (\`job_template_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`applied_job\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`status\` enum ('applied', 'interviewed', 'rejected', 'accepted') NOT NULL DEFAULT 'applied', \`memo\` varchar(1000) NULL DEFAULT '', \`original_name\` varchar(255) NULL, \`file_name\` varchar(255) NULL, \`file_path\` varchar(2048) NULL, \`cover_letter\` text NULL, \`application_date\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`job_id\` int NOT NULL, \`applicant_id\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`job\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`title\` varchar(100) NOT NULL, \`summary\` varchar(255) NOT NULL, \`description\` text NOT NULL, \`is_salary_negotiable\` tinyint NOT NULL DEFAULT 0, \`salary_range_from\` int NULL, \`salary_range_to\` int NULL, \`remark\` text NULL, \`benefit\` text NOT NULL, \`requirement\` text NOT NULL, \`email_contact\` varchar(70) NOT NULL, \`phone\` varchar(15) NOT NULL, \`is_active\` tinyint NOT NULL DEFAULT 0, \`publish_at\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`application_deadline\` timestamp NOT NULL, \`is_cv_required\` tinyint NOT NULL DEFAULT 0, \`visitor\` int NULL DEFAULT '0', \`job_information_id\` int NOT NULL, \`currency_id\` int NOT NULL, \`country_id\` int NOT NULL, \`state_id\` int NOT NULL, \`city_id\` int NOT NULL, \`district_id\` int NOT NULL, \`company_id\` int NOT NULL, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, UNIQUE INDEX \`IDX_fb2d45bd11d831ca9403e10e8e\` (\`email_contact\`), UNIQUE INDEX \`IDX_fdb859f19a2fb5b6c1cf6604d4\` (\`phone\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` ADD CONSTRAINT \`FK_87a725a7cc3494c62441bacaf38\` FOREIGN KEY (\`job_id\`) REFERENCES \`job\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` ADD CONSTRAINT \`FK_4dbdf4ae217533f5ca7c6d766c2\` FOREIGN KEY (\`job_template_id\`) REFERENCES \`job_template\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_template\` ADD CONSTRAINT \`FK_1a24337a4c041d3c122cfb695c6\` FOREIGN KEY (\`currency_id\`) REFERENCES \`currency\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_template\` ADD CONSTRAINT \`FK_1b0305347af28cb9961c5fe11bd\` FOREIGN KEY (\`company_id\`) REFERENCES \`company\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_template\` ADD CONSTRAINT \`FK_e8506c69a47ddd83c378def3343\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_template\` ADD CONSTRAINT \`FK_65e38c5dcec06d820290434462e\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD CONSTRAINT \`FK_da5332957e4e903694b78657f81\` FOREIGN KEY (\`job_id\`) REFERENCES \`job\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD CONSTRAINT \`FK_af7616885747288a97438bf5b74\` FOREIGN KEY (\`job_template_id\`) REFERENCES \`job_template\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD CONSTRAINT \`FK_01606a9183900e5bb5bb4b9c977\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_information\` ADD CONSTRAINT \`FK_63fbc80ca4ed332e39bcead1410\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`applied_job\` ADD CONSTRAINT \`FK_40725c831fe3f41b93dcf077ae9\` FOREIGN KEY (\`job_id\`) REFERENCES \`job\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`applied_job\` ADD CONSTRAINT \`FK_9c02f8ce1408a3d2f28d74a2713\` FOREIGN KEY (\`applicant_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_51cb12c924d3e8c7465cc8edff2\` FOREIGN KEY (\`company_id\`) REFERENCES \`company\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_87513df8712e6e076b6b6a5ba50\` FOREIGN KEY (\`currency_id\`) REFERENCES \`currency\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_2bb4ae8c68aa0b245254d32660f\` FOREIGN KEY (\`country_id\`) REFERENCES \`country\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_f707ed4d45fac3a411fb30d87de\` FOREIGN KEY (\`state_id\`) REFERENCES \`state\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_1011d8d79ef7087ac45b426dfcc\` FOREIGN KEY (\`city_id\`) REFERENCES \`city\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_f546c887eabd28b51518586a52a\` FOREIGN KEY (\`district_id\`) REFERENCES \`district\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_6614523f381fba2b269e73a04fc\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job\` ADD CONSTRAINT \`FK_f6a72d3838467b9908f752ca826\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_f6a72d3838467b9908f752ca826\``);
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_6614523f381fba2b269e73a04fc\``);
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_f546c887eabd28b51518586a52a\``);
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_1011d8d79ef7087ac45b426dfcc\``);
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_f707ed4d45fac3a411fb30d87de\``);
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_2bb4ae8c68aa0b245254d32660f\``);
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_87513df8712e6e076b6b6a5ba50\``);
        await queryRunner.query(`ALTER TABLE \`job\` DROP FOREIGN KEY \`FK_51cb12c924d3e8c7465cc8edff2\``);
        await queryRunner.query(`ALTER TABLE \`applied_job\` DROP FOREIGN KEY \`FK_9c02f8ce1408a3d2f28d74a2713\``);
        await queryRunner.query(`ALTER TABLE \`applied_job\` DROP FOREIGN KEY \`FK_40725c831fe3f41b93dcf077ae9\``);
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP FOREIGN KEY \`FK_63fbc80ca4ed332e39bcead1410\``);
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP FOREIGN KEY \`FK_01606a9183900e5bb5bb4b9c977\``);
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP FOREIGN KEY \`FK_af7616885747288a97438bf5b74\``);
        await queryRunner.query(`ALTER TABLE \`job_information\` DROP FOREIGN KEY \`FK_da5332957e4e903694b78657f81\``);
        await queryRunner.query(`ALTER TABLE \`job_template\` DROP FOREIGN KEY \`FK_65e38c5dcec06d820290434462e\``);
        await queryRunner.query(`ALTER TABLE \`job_template\` DROP FOREIGN KEY \`FK_e8506c69a47ddd83c378def3343\``);
        await queryRunner.query(`ALTER TABLE \`job_template\` DROP FOREIGN KEY \`FK_1b0305347af28cb9961c5fe11bd\``);
        await queryRunner.query(`ALTER TABLE \`job_template\` DROP FOREIGN KEY \`FK_1a24337a4c041d3c122cfb695c6\``);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` DROP FOREIGN KEY \`FK_4dbdf4ae217533f5ca7c6d766c2\``);
        await queryRunner.query(`ALTER TABLE \`hash_tag\` DROP FOREIGN KEY \`FK_87a725a7cc3494c62441bacaf38\``);
        await queryRunner.query(`DROP INDEX \`IDX_fdb859f19a2fb5b6c1cf6604d4\` ON \`job\``);
        await queryRunner.query(`DROP INDEX \`IDX_fb2d45bd11d831ca9403e10e8e\` ON \`job\``);
        await queryRunner.query(`DROP TABLE \`job\``);
        await queryRunner.query(`DROP TABLE \`applied_job\``);
        await queryRunner.query(`DROP INDEX \`REL_af7616885747288a97438bf5b7\` ON \`job_information\``);
        await queryRunner.query(`DROP INDEX \`REL_da5332957e4e903694b78657f8\` ON \`job_information\``);
        await queryRunner.query(`DROP TABLE \`job_information\``);
        await queryRunner.query(`DROP TABLE \`job_template\``);
        await queryRunner.query(`DROP TABLE \`hash_tag\``);
    }

}
