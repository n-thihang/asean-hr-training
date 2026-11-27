import { Module } from '@nestjs/common';
import { AuthenticationModule } from './authentication/authentication.module';
import { UserAccountModule } from './user-account/user-account.module';
import { BranchesModule } from './branches/branches.module';
import { CurriculumVitaeModule } from './curriculum-vitae/curriculum-vitae.module';
import { JobTemplatesModule } from './job-templates/job-templates.module';
import { FirebaseModule } from '@infrastructure/services/firebase/firebase.module';
import { AppliedJobsModule } from './applied-jobs/applied-jobs.module';
import { NewsModule } from './news/news.module';
import { IndustryModule } from './industry/industry.module';
import { CurrencyModule } from './currency/currency.module';
import { HowToModule } from './how-to/how-to.module';
import { SocialMediaModule } from './social-media/social-media.module';
import { NewsInteractionsModule } from './news-interactions/news-interactions.module';
import { JobInformationModule } from './job-information/job-information.module';
import { JobModule } from './job/job.module';
import { CountryCurrencyModule } from './country-currency/country-currency.module';
import { CompanyModule } from './companies/company.module';
import { CitiesModule } from './cities/cities.module';
import { DistrictsModule } from './districts/districts.module';
import { StateModule } from './state/state.module';
import { HashTagModule } from './hash-tag/hash-tag.module';
import { CountryModule } from './country/country.module';

import { TwoFAModule } from './2fa/twofa.module';
@Module({
  imports: [
    TwoFAModule,
    BranchesModule,
    FirebaseModule,
    JobTemplatesModule,
    AppliedJobsModule,
    NewsModule,
    IndustryModule,
    CurrencyModule,
    HowToModule,
    SocialMediaModule,
    NewsInteractionsModule,
    JobInformationModule,
    JobModule,
    CountryCurrencyModule,
    CompanyModule,
    HashTagModule,
    CitiesModule,
    DistrictsModule,
    StateModule,
    CountryModule,
    AuthenticationModule,
    UserAccountModule,
    CurriculumVitaeModule,
  ],
  providers: [],
})
export class ControllersModule {}
