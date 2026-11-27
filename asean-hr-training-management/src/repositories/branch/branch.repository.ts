import { PaginatedList } from "@/types/common/responses/paginated-list.type";
import { PaginationParams } from "@/types/common/pagination-params.type";
import { deleteRequest, getRequest, postRequest, putRequest } from "@functions/api";
import { IRequestBuilder, RequestBuilder } from "@functions/api/request-builder";
import { BranchResponse } from "@/types/branches/responses/branch.type";

interface IBranchRepository {
  getPaginatedBranches(params: PaginationParams): Promise<PaginatedList<BranchResponse>>;
  createAdminBranch(branchData: Partial<BranchResponse>): Promise<BranchResponse>;
  updateAdminBranch(branchId: string, branchData: Partial<BranchResponse>): Promise<BranchResponse>;
  deleteBranchByAdmin(branchId: string): Promise<void>;

  getDetailBranch(branchId: string): Promise<BranchResponse>;

  getCompanyUserBranches(params: PaginationParams): Promise<PaginatedList<BranchResponse>>;

  getCompanyUserBranch(branchId: string): Promise<BranchResponse>;
  createCompanyUserBranch(branchData: Partial<BranchResponse>): Promise<BranchResponse>;
  updateCompanyUserBranch(branchId: string, branchData: Partial<BranchResponse>): Promise<BranchResponse>;
  deleteBranchByCompanyManager(branchId: string): Promise<void>;
}

class BranchRepository implements IBranchRepository {
  private static instance: BranchRepository;
  private requestBuilder: IRequestBuilder;

  private constructor(requestBuilder: IRequestBuilder) {
    this.requestBuilder = requestBuilder;
  }

  public static getInstance(requestBuilder: IRequestBuilder): BranchRepository {
    if (!BranchRepository.instance) {
      BranchRepository.instance = new BranchRepository(requestBuilder);
    }
    return BranchRepository.instance;
  }

  public async getPaginatedBranches(params: PaginationParams): Promise<PaginatedList<BranchResponse>> {
    const { payload } = await getRequest<PaginatedList<BranchResponse>>({
      url: this.requestBuilder.buildUrl(),
      config: { params },
    });
    return payload;
  }

  public async createAdminBranch(branchData: Partial<BranchResponse>): Promise<BranchResponse> {
    const { payload } = await postRequest<BranchResponse, Partial<BranchResponse>>({
      url: this.requestBuilder.buildUrl("admin"),
      body: branchData,
    });
    return payload;
  }

  public async updateAdminBranch(branchId: string, branchData: Partial<BranchResponse>): Promise<BranchResponse> {
    const { payload } = await putRequest<BranchResponse, Partial<BranchResponse>>({
      url: this.requestBuilder.buildUrl(`admin/${branchId}`),
      body: branchData,
    });
    return payload;
  }

  public async deleteBranchByAdmin(branchId: string): Promise<void> {
    await deleteRequest<void>({
      url: this.requestBuilder.buildUrl(`admin/${branchId}`),
    });
  }

  public async getDetailBranch(branchId: string): Promise<BranchResponse> {
    const { payload } = await getRequest<BranchResponse>({
      url: this.requestBuilder.buildUrl(branchId),
    });
    return payload;
  }

  public async getCompanyUserBranches(params: PaginationParams): Promise<PaginatedList<BranchResponse>> {
    const { payload } = await getRequest<PaginatedList<BranchResponse>>({
      url: this.requestBuilder.buildUrl("company-user"),
      config: { params },
    });
    return payload;
  }



  public async deleteBranchByCompanyManager(branchId: string): Promise<void> {
    await deleteRequest<void>({
      url: this.requestBuilder.buildUrl(`company-manager/${branchId}`),
    });
  }



  public async updateCompanyUserBranch(branchId: string, branchData: Partial<BranchResponse>): Promise<BranchResponse> {
    const { payload } = await putRequest<BranchResponse, Partial<BranchResponse>>({
      url: this.requestBuilder.buildUrl("company-user"),
      body: branchData,
    });
    return payload;
  }

  public async createCompanyUserBranch(branchData: Partial<BranchResponse>): Promise<BranchResponse> {
    const { payload } = await postRequest<BranchResponse, Partial<BranchResponse>>({
      url: this.requestBuilder.buildUrl("company-user"),
      body: branchData,
    });
    return payload;
  }



  public async getCompanyUserBranch(branchId: string): Promise<BranchResponse> {
    const { payload } = await getRequest<BranchResponse>({
      url: this.requestBuilder.buildUrl(`company-user/${branchId}`),
    });
    return payload;
  }

}

const requestBuilder = new RequestBuilder();
requestBuilder.setResourcePath("branches");
export const branchRepository = BranchRepository.getInstance(requestBuilder);
