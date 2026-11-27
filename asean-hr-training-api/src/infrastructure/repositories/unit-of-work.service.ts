import { IUnitOfWork } from '@domain/repositories/unit-of-work.service.interface';
import { Inject } from '@nestjs/common';
import { DataSource, EntityManager, EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import {
  IBlacklistTokenRepository,
  IBranchRepository,
  ICityRepository,
  ICountryCurrencyRepository,
  ICurrencyRepository,
  IDistrictRepository,
  IHashTagRepository,
  ICountryRepository,
  IIndustryRepository,
  IJobRepository,
  IJobTemplateRepository,
  IOtpRepository,
  IOutboxRepository,
  IPermissionRepository,
  IRoleRepository,
  IStateRepository,
  IUserAccountRepository,
  IUserLoginDataRepository,
  IUserTokenRepository,
  IJobInformationRepository,
  ICurriculumVitaeRepository,
} from '@domain/repositories';
import { BlacklistTokenRepository } from './blacklist-token.repository';
import { UserAccountRepository } from './user-account.repository';
import { UserLoginDataRepository } from './user-login-data.repository';
import { UserTokenRepository } from './user-token.repository';
import { OtpRepository } from './otp.repository';
import { PermissionRepository } from './permission.repository';
import { RoleRepository } from './role.repository';
import { AsyncLocalStorage } from 'async_hooks';
import { OutboxRepository } from './outbox.repository';
import { BranchRepository } from './branch.repository';
import { CurriculumVitaRepository } from './curriculum-vitae.repository';
import { JobTemplateRepository } from './job-template.repository';
import { NewsRepository } from './news.repository';
import { INewsRepository } from '@domain/repositories/news-repository.interface';
import { JobInformationRepository } from './job-information.repository';
import { IAppliedJobRepository } from '@domain/repositories/applied-job-repository.interface';
import { AppliedJobRepository } from './applied-job.repository';
import { IndustryRepository } from './industry.repository';
import { NewsInteractionRepository } from './news-interaction.repository';
import { INewsInteractionRepository } from '@domain/repositories/news-interaction-repository.interface';
import { CurrencyRepository } from './currency.repository';
import { IHowToRepository } from '@domain/repositories/how-to-repository.interface';
import { HowToRepository } from './how-to.repository';
import { SocialMediaRepository } from './social-media.repository';
import { ISocialMediaRepository } from '@domain/repositories/social-media-repository.interface';
import { JobRepository } from './job.repository';
import { CountryCurrencyRepository } from './country-currency.repository';
import { CompanyRepository } from './company.repository';
import { ICompanyRepository } from '@domain/repositories/company-repository.interface';
import { CityRepository } from '@infrastructure/repositories/city.repository';
import { DistrictRepository } from '@infrastructure/repositories/district.repository';
import { HashTagRepository } from './hash-tag.repository';
import { StateRepository } from './state.repository';
import { CountryRepository } from './country.repository';

export class UnitOfWork implements IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>> {
  constructor(
    private readonly dataSource: DataSource,
    @Inject('LocalStorage')
    private readonly _asyncLocalStorage: AsyncLocalStorage<any>,
    @Inject(UserAccountRepository)
    private readonly userAccountRepository: IUserAccountRepository,
    @Inject(UserLoginDataRepository)
    private readonly userLoginDataRepository: IUserLoginDataRepository,
    @Inject(BlacklistTokenRepository)
    private readonly blacklistTokenRepository: IBlacklistTokenRepository,
    @Inject(JobTemplateRepository)
    private readonly jobTemplateRepository: IJobTemplateRepository,
    @Inject(JobInformationRepository)
    private readonly jobInformationRepository: IJobInformationRepository,
    @Inject(BranchRepository)
    private readonly branchRepository: IBranchRepository,
    @Inject(AppliedJobRepository)
    private readonly appliedJobRepository: IAppliedJobRepository,
    @Inject(CountryCurrencyRepository)
    private readonly countryCurrencyRepository: ICountryCurrencyRepository,
    @Inject(UserTokenRepository)
    private readonly userTokenRepository: IUserTokenRepository,
    @Inject(OtpRepository)
    private readonly otpRepository: IOtpRepository,
    @Inject(PermissionRepository)
    private readonly permissionRepository: IPermissionRepository,
    @Inject(RoleRepository)
    private readonly roleRepository: IRoleRepository,
    @Inject(OutboxRepository)
    private readonly outboxRepository: IOutboxRepository,
    @Inject(IndustryRepository)
    private readonly industryRepository: IIndustryRepository,
    @Inject(NewsRepository)
    private readonly newsRepository: INewsRepository,
    @Inject(NewsInteractionRepository)
    private readonly newsInteractionRepository: INewsInteractionRepository,

    @Inject(CurrencyRepository)
    private readonly currencyRepository: ICurrencyRepository,
    @Inject(HowToRepository)
    private readonly howToRepository: IHowToRepository,
    @Inject(SocialMediaRepository)
    private readonly socialMediaRepository: ISocialMediaRepository,
    @Inject(JobRepository)
    private readonly jobRepository: IJobRepository,
    @Inject(CompanyRepository)
    private readonly companyRepository: ICompanyRepository,
    @Inject(CityRepository)
    private readonly cityRepository: ICityRepository,
    @Inject(DistrictRepository)
    private readonly districtRepository: IDistrictRepository,
    @Inject(HashTagRepository)
    private readonly hashTagRepository: IHashTagRepository,

    @Inject(StateRepository)
    private readonly stateRepository: IStateRepository,
    @Inject(CountryRepository)
    private readonly countryRepository: ICountryRepository,
    @Inject(CurriculumVitaRepository)
    private readonly curriculumVitaRepository: ICurriculumVitaeRepository,
  ) {}
  getHashTagRepository(): IHashTagRepository {
    return this.hashTagRepository;
  }
  getHowToRepository(): IHowToRepository {
    return this.howToRepository;
  }

  getNewsInteractionsRepository(): INewsInteractionRepository {
    return this.newsInteractionRepository;
  }

  getNewsRepository(): INewsRepository {
    return this.newsRepository;
  }

  getCountryRepository(): ICountryRepository {
    return this.countryRepository;
  }

  getJobTemplateRepository(): IJobTemplateRepository {
    return this.jobTemplateRepository;
  }

  getCurriculumVitaeRepository(): ICurriculumVitaeRepository {
    return this.curriculumVitaRepository;
  }

  getOutboxRepository(): IOutboxRepository {
    return this.outboxRepository;
  }

  getUserAccountRepository(): IUserAccountRepository {
    return this.userAccountRepository;
  }
  getUserLoginDataRepository(): IUserLoginDataRepository {
    return this.userLoginDataRepository;
  }
  getUserTokenRepository(): IUserTokenRepository {
    return this.userTokenRepository;
  }
  getOtpRepository(): IOtpRepository {
    return this.otpRepository;
  }
  getPermissionRepository(): IPermissionRepository {
    return this.permissionRepository;
  }
  getRoleRepository(): IRoleRepository {
    return this.roleRepository;
  }

  getBlacklistTokenRepository(): IBlacklistTokenRepository {
    return this.blacklistTokenRepository;
  }

  getJobInformationRepository(): IJobInformationRepository {
    return this.jobInformationRepository;
  }
  getBranchRepository(): IBranchRepository {
    return this.branchRepository;
  }
  getAppliedJobRepository(): IAppliedJobRepository {
    return this.appliedJobRepository;
  }
  getIndustryRepository(): IIndustryRepository {
    return this.industryRepository;
  }

  getCompanyRepository(): ICompanyRepository {
    return this.companyRepository;
  }

  getCurrencyRepository(): ICurrencyRepository {
    return this.currencyRepository;
  }
  getSocialMediaRepository(): ISocialMediaRepository {
    return this.socialMediaRepository;
  }
  getJobRepository(): IJobRepository {
    return this.jobRepository;
  }

  getCountryCurrencyRepository(): ICountryCurrencyRepository {
    return this.countryCurrencyRepository;
  }

  getCityRepository(): ICityRepository {
    return this.cityRepository;
  }

  getDistrictRepository(): IDistrictRepository {
    return this.districtRepository;
  }

  getStateRepository(): IStateRepository {
    return this.stateRepository;
  }

  getRepository(target: EntityTarget<ObjectLiteral>): Repository<ObjectLiteral> {
    return this.dataSource.getRepository(target);
  }

  getTransactionManager(): EntityManager | null {
    const storage = this._asyncLocalStorage.getStore();
    if (storage && storage.has('typeOrmEntityManager')) {
      return storage.get('typeOrmEntityManager');
    }
    return null;
  }

  getDataSource(): DataSource {
    return this.dataSource;
  }

  async doTransactional<W>(work: () => W | Promise<W>): Promise<W> {
    const queryRunner = this.getDataSource().createQueryRunner('master');
    return await this._asyncLocalStorage.run(new Map<string, EntityManager>(), async () => {
      try {
        await queryRunner.connect();
        await queryRunner.startTransaction();
        this._asyncLocalStorage.getStore().set('typeOrmEntityManager', queryRunner.manager);
        const result: W = await work();
        await queryRunner.commitTransaction();
        return result;
      } catch (error) {
        await queryRunner.rollbackTransaction();
        throw error;
      } finally {
        await queryRunner.release();
      }
    });
  }
}
