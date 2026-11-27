import { UserAccountModel } from '@domain/model';
import { CurriculumVitaeModel } from '@domain/model/curriculum-vitae.model';
import { PaginationRequest } from '@presentations/dtos';

export interface ICurriculumVitaeRepository {
  getEntityManager(): any;

  createCurriculumVitae(cv: CurriculumVitaeModel): Promise<CurriculumVitaeModel>;

  getListCurriculumVitaeAndCount(
    pagination: PaginationRequest,
    user?: UserAccountModel,
  ): Promise<[curriculumVitaes: CurriculumVitaeModel[], totalCurriculumVitaes: number]>;

  getListCurriculumVitaeAndCountByAdmin(
    pagination: PaginationRequest,
  ): Promise<[curriculumVitaes: CurriculumVitaeModel[], totalCurriculumVitaes: number]>;

  getDetailCurriculumVitae(cvId: number, userId?: number): Promise<CurriculumVitaeModel>;

  updateCurriculumVitae(cv: CurriculumVitaeModel): Promise<boolean>;

  softDelete(cvId: number): Promise<boolean>;

  getUserIdByCvId(cvId: number): Promise<number>;
}
