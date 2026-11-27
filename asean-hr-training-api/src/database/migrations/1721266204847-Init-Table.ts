import { MigrationInterface, QueryRunner } from "typeorm";

export class InitTable1721266204847 implements MigrationInterface {
    name = 'InitTable1721266204847'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`user_login_data_external\` (\`id\` bigint NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`user_account_id\` bigint NOT NULL, \`social_id\` varchar(255) NULL, \`provider\` enum ('facebook', 'google', 'linkedin', 'twitter') NULL, \`token\` varchar(2048) NOT NULL, \`expired_at\` datetime NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_login_data\` (\`id\` bigint NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`user_account_id\` bigint NOT NULL, \`password_hash\` varchar(250) NULL, \`email\` varchar(255) NULL, \`email_status\` enum ('Pending', 'Valid', 'Invalid', 'Expired', 'Error') NULL DEFAULT 'Pending', \`password_recovery_token\` varchar(1024) NULL, \`confirmation_token\` varchar(1024) NULL, \`is_two_factor_enabled\` tinyint NULL DEFAULT 0, \`is_two_factor_verified\` tinyint NULL DEFAULT 0, \`two_factor_secret\` varchar(255) NULL, \`user_position\` enum ('SuperManagement', 'CountryManagement', 'CompanyUser', 'User') NOT NULL DEFAULT 'User', \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, UNIQUE INDEX \`REL_8ae14fa0a8f7632db2c6c19866\` (\`user_account_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`blacklist_token\` (\`id\` int NOT NULL AUTO_INCREMENT, \`user_account_id\` bigint NOT NULL, \`token\` varchar(2048) NULL, \`expired_at\` datetime NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`permission\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`method\` enum ('GET', 'POST', 'PUT', 'DELETE', 'PATCH') NOT NULL, \`slug\` varchar(255) NOT NULL, \`description\` varchar(50) NOT NULL DEFAULT '', \`is_active\` tinyint NULL DEFAULT 1, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`otps\` (\`id\` int NOT NULL AUTO_INCREMENT, \`user_account_id\` bigint NOT NULL, \`code\` varchar(6) NOT NULL, \`active\` tinyint NOT NULL DEFAULT 1, \`type\` enum ('register') NOT NULL, \`expires_at\` datetime NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`role\` (\`id\` int NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`method\` varchar(100) NOT NULL, \`description\` varchar(255) NOT NULL DEFAULT '', \`is_active\` tinyint NULL DEFAULT 1, \`is_global\` tinyint NULL DEFAULT 0, \`created_by\` bigint NOT NULL, \`updated_by\` bigint NOT NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_account\` (\`id\` bigint NOT NULL AUTO_INCREMENT, \`uuid\` varchar(36) NOT NULL, \`first_name\` varchar(100) NULL DEFAULT '', \`last_name\` varchar(100) NULL DEFAULT '', \`gender\` enum ('Male', 'Female') NULL, \`date_of_birth\` datetime NULL, \`phone_number\` varchar(15) NULL, \`avatar\` varchar(255) NULL DEFAULT 'avatar', \`status\` enum ('active', 'blocked', 'inactive') NOT NULL DEFAULT 'inactive', \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_tokens\` (\`id\` int NOT NULL AUTO_INCREMENT, \`user_account_id\` bigint NOT NULL, \`type\` enum ('REFRESH_TOKEN', 'ACCESS_TOKEN') NOT NULL DEFAULT 'ACCESS_TOKEN', \`ip_address\` varchar(45) NOT NULL DEFAULT '', \`user_agent\` text NULL, \`token\` varchar(2048) NULL, \`expired_at\` datetime NULL, \`created_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP, \`updated_at\` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, \`deleted_at\` datetime(6) NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`granted_permissions\` (\`role_id\` int NOT NULL, \`permission_id\` int NOT NULL, INDEX \`IDX_385ec1834efda5403b6e34cdb5\` (\`role_id\`), INDEX \`IDX_51201366416658f5341adad88d\` (\`permission_id\`), PRIMARY KEY (\`role_id\`, \`permission_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_roles\` (\`role_id\` bigint NOT NULL, \`user_account_id\` int NOT NULL, INDEX \`IDX_b23c65e50a758245a33ee35fda\` (\`role_id\`), INDEX \`IDX_94318290f5eaad82ae012b5197\` (\`user_account_id\`), PRIMARY KEY (\`role_id\`, \`user_account_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`user_login_data_external\` ADD CONSTRAINT \`FK_985701e036e08a4c9d2ce2ff922\` FOREIGN KEY (\`user_account_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user_login_data\` ADD CONSTRAINT \`FK_8ae14fa0a8f7632db2c6c198666\` FOREIGN KEY (\`user_account_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`blacklist_token\` ADD CONSTRAINT \`FK_7b1693820adc9bdbc6023fee62c\` FOREIGN KEY (\`user_account_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`otps\` ADD CONSTRAINT \`FK_1087c38713c64e9009cfdcac1ee\` FOREIGN KEY (\`user_account_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`role\` ADD CONSTRAINT \`FK_04a09925beea59e864e921db4a1\` FOREIGN KEY (\`created_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`role\` ADD CONSTRAINT \`FK_858c871a036f61e56e2740c7cda\` FOREIGN KEY (\`updated_by\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user_tokens\` ADD CONSTRAINT \`FK_4a05de82b55d230ff2f0edf1bba\` FOREIGN KEY (\`user_account_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`granted_permissions\` ADD CONSTRAINT \`FK_385ec1834efda5403b6e34cdb5b\` FOREIGN KEY (\`role_id\`) REFERENCES \`role\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`granted_permissions\` ADD CONSTRAINT \`FK_51201366416658f5341adad88d0\` FOREIGN KEY (\`permission_id\`) REFERENCES \`permission\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`user_roles\` ADD CONSTRAINT \`FK_b23c65e50a758245a33ee35fda1\` FOREIGN KEY (\`role_id\`) REFERENCES \`user_account\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`user_roles\` ADD CONSTRAINT \`FK_94318290f5eaad82ae012b51977\` FOREIGN KEY (\`user_account_id\`) REFERENCES \`role\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_roles\` DROP FOREIGN KEY \`FK_94318290f5eaad82ae012b51977\``);
        await queryRunner.query(`ALTER TABLE \`user_roles\` DROP FOREIGN KEY \`FK_b23c65e50a758245a33ee35fda1\``);
        await queryRunner.query(`ALTER TABLE \`granted_permissions\` DROP FOREIGN KEY \`FK_51201366416658f5341adad88d0\``);
        await queryRunner.query(`ALTER TABLE \`granted_permissions\` DROP FOREIGN KEY \`FK_385ec1834efda5403b6e34cdb5b\``);
        await queryRunner.query(`ALTER TABLE \`user_tokens\` DROP FOREIGN KEY \`FK_4a05de82b55d230ff2f0edf1bba\``);
        await queryRunner.query(`ALTER TABLE \`role\` DROP FOREIGN KEY \`FK_858c871a036f61e56e2740c7cda\``);
        await queryRunner.query(`ALTER TABLE \`role\` DROP FOREIGN KEY \`FK_04a09925beea59e864e921db4a1\``);
        await queryRunner.query(`ALTER TABLE \`otps\` DROP FOREIGN KEY \`FK_1087c38713c64e9009cfdcac1ee\``);
        await queryRunner.query(`ALTER TABLE \`blacklist_token\` DROP FOREIGN KEY \`FK_7b1693820adc9bdbc6023fee62c\``);
        await queryRunner.query(`ALTER TABLE \`user_login_data\` DROP FOREIGN KEY \`FK_8ae14fa0a8f7632db2c6c198666\``);
        await queryRunner.query(`ALTER TABLE \`user_login_data_external\` DROP FOREIGN KEY \`FK_985701e036e08a4c9d2ce2ff922\``);
        await queryRunner.query(`DROP INDEX \`IDX_94318290f5eaad82ae012b5197\` ON \`user_roles\``);
        await queryRunner.query(`DROP INDEX \`IDX_b23c65e50a758245a33ee35fda\` ON \`user_roles\``);
        await queryRunner.query(`DROP TABLE \`user_roles\``);
        await queryRunner.query(`DROP INDEX \`IDX_51201366416658f5341adad88d\` ON \`granted_permissions\``);
        await queryRunner.query(`DROP INDEX \`IDX_385ec1834efda5403b6e34cdb5\` ON \`granted_permissions\``);
        await queryRunner.query(`DROP TABLE \`granted_permissions\``);
        await queryRunner.query(`DROP TABLE \`user_tokens\``);
        await queryRunner.query(`DROP TABLE \`user_account\``);
        await queryRunner.query(`DROP TABLE \`role\``);
        await queryRunner.query(`DROP TABLE \`otps\``);
        await queryRunner.query(`DROP TABLE \`permission\``);
        await queryRunner.query(`DROP TABLE \`blacklist_token\``);
        await queryRunner.query(`DROP INDEX \`REL_8ae14fa0a8f7632db2c6c19866\` ON \`user_login_data\``);
        await queryRunner.query(`DROP TABLE \`user_login_data\``);
        await queryRunner.query(`DROP TABLE \`user_login_data_external\``);
    }

}
