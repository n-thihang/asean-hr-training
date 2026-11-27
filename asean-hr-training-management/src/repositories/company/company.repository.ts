import { PaginatedList } from "@/types/common/responses/paginated-list.type";
import { PaginationParams } from "@/types/common/pagination-params.type";
import { getRequest } from "@functions/api";
import { IRequestBuilder, RequestBuilder } from "@functions/api/request-builder";
import { CompanyResponse } from "@/types/companies";

interface ICompanyRepository {
  getPaginatedCompanies(params: PaginationParams): Promise<PaginatedList<CompanyResponse>>;
  getDetailCompany(companyId: string): Promise<CompanyResponse>;
}

class CompanyRepository implements ICompanyRepository {
  private static instance: CompanyRepository;
  private requestBuilder: IRequestBuilder;

  private constructor(requestBuilder: IRequestBuilder) {
    this.requestBuilder = requestBuilder;
  }

  public static getInstance(requestBuilder: IRequestBuilder): CompanyRepository {
    if (!CompanyRepository.instance) {
      CompanyRepository.instance = new CompanyRepository(requestBuilder);
    }
    return CompanyRepository.instance;
  }

  public async getPaginatedCompanies(params: PaginationParams): Promise<PaginatedList<CompanyResponse>> {
    const { payload } = await getRequest<PaginatedList<CompanyResponse>>({
      url: this.requestBuilder.buildUrl(),
      config: { params },
    });
    return payload;
  }

  public async getDetailCompany(companyId: string): Promise<CompanyResponse> {
    const { payload } = await getRequest<CompanyResponse>({
      url: this.requestBuilder.buildUrl(companyId),
    });
    return payload;
  }

}

const requestBuilder = new RequestBuilder();
requestBuilder.setResourcePath("companies");
export const companyRepository = CompanyRepository.getInstance(requestBuilder);
