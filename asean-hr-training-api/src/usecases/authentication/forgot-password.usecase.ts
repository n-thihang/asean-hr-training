import { IJwtService } from 'src/domain/adapters/jwt.interface';
import { JWTConfig } from 'src/domain/config/jwt.interface';
import { MailerConfig } from 'src/domain/config/mailer.interface';
import { IUnitOfWork } from 'src/domain/repositories/unit-of-work.service.interface';
import { UseCase } from 'src/domain/usecase/usecase.interface';
import { DEFAULT_EXCHANGE_NAME, MAIL_ROUTING_KEY } from '@infrastructure/common/constants/queue.constant';
import { NotFoundException } from '@nestjs/common';
import { SuccessResponseDto } from '@presentations/dtos';
import { CreateResetPasswordLinkRequestDto } from '@presentations/dtos/authentication';
import { EntityTarget, ObjectLiteral, Repository } from 'typeorm';

export class ForgotPasswordUseCases implements UseCase<SuccessResponseDto> {
  constructor(
    private readonly unitOfWork: IUnitOfWork<Repository<ObjectLiteral>, EntityTarget<ObjectLiteral>>,
    private readonly config: JWTConfig & MailerConfig,
    private readonly jwtTokenService: IJwtService,
  ) {}

  public async execute({ email }: CreateResetPasswordLinkRequestDto): Promise<SuccessResponseDto> {
    const userAccountEntity = await this.unitOfWork.getUserAccountRepository().findOneByEmail(email, {
      relations: {
        userLoginData: true,
      },
    });

    if (!userAccountEntity) {
      throw new NotFoundException('Email not found');
    }

    const token = await this.generateResetPasswordToken(userAccountEntity.uuid);

    // !Todo: Send
    await Promise.all([
      this.unitOfWork.getUserLoginDataRepository().updatePasswordRecoveryToken(email, token),
      this.unitOfWork.getOutboxRepository().createOutbox({
        content: {
          to: email,
          subject: 'Welcome to Our App! Please confirm your Email',
          template: './confirmation',
          context: {
            name: `${userAccountEntity.firstName} ${userAccountEntity.lastName}`,
            url: `${this.config.getResetPasswordLink()}?token=${token}`,
          },
        },
        exchange: DEFAULT_EXCHANGE_NAME,
        routingKey: MAIL_ROUTING_KEY,
      }),
    ]);

    return {
      result: true,
    };
  }

  private async generateResetPasswordToken(uuid: string) {
    const expiresIn: string = this.config.getJwtPasswordExpirationTime();
    const secret = this.config.getJwtPasswordSecret();
    const payload = { id: uuid };
    const token = this.jwtTokenService.createPasswordToken(payload, secret, expiresIn);
    return token;
  }
}
