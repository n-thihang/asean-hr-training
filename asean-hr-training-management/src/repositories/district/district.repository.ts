import { PaginatedList } from "@/types/common/responses/paginated-list.type";
import { PaginationParams } from "@/types/common/pagination-params.type";
import { getRequest } from "@functions/api";
import { IRequestBuilder, RequestBuilder } from "@functions/api/request-builder";
import { DistrictResponse } from "@/types/districts";


interface IDistrictRepository {
  getPaginatedDistricts(params: PaginationParams): Promise<PaginatedList<DistrictResponse>>;
}

class DistrictRepository implements IDistrictRepository {
  private static instance: DistrictRepository;
  private requestBuilder: IRequestBuilder;

  private constructor(requestBuilder: IRequestBuilder) {
    this.requestBuilder = requestBuilder;
  }

  public static getInstance(requestBuilder: IRequestBuilder): DistrictRepository {
    if (!DistrictRepository.instance) {
      DistrictRepository.instance = new DistrictRepository(requestBuilder);
    }
    return DistrictRepository.instance;
  }

  public async getPaginatedDistricts(params: PaginationParams): Promise<PaginatedList<DistrictResponse>> {
    const { payload } = await getRequest<PaginatedList<DistrictResponse>>({
      url: this.requestBuilder.buildUrl(),
      config: { params },
    });

    return payload;
  }

  public async getDistrictsByCities(cityId: string, params: PaginationParams): Promise<PaginatedList<DistrictResponse>> {
    const { payload } = await getRequest<PaginatedList<DistrictResponse>>({
      url: `${this.requestBuilder.buildUrl()}/get-by-city/${cityId}`,
      config: { params },
    });

    return payload;
  }

}

const requestBuilder = new RequestBuilder();
requestBuilder.setResourcePath("districts");
export const districtRepository = DistrictRepository.getInstance(requestBuilder);
