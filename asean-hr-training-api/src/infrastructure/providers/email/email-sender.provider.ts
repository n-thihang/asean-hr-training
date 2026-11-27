import { UsecasesProxyProvide } from '@infrastructure/common/enums/provider.enums';
import { MailService } from '@infrastructure/mailer/mailer.service';
import { UnitOfWork } from '@infrastructure/repositories';
import { UseCaseProxy } from '@infrastructure/usecases-proxy/usecases-proxy';
import { EmailSenderUseCases } from 'src/usecases/consumers/email/email-sender.usecase';

export const EmailSenderProvider = {
  inject: [MailService, UnitOfWork],
  provide: UsecasesProxyProvide.EmailSender,
  useFactory: (mailer: MailService, uow: UnitOfWork) => new UseCaseProxy(new EmailSenderUseCases(mailer, uow)),
};
