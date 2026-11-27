import { PaginatedList } from "@/types/common/responses/paginated-list.type";
import { PaginationParams } from "@/types/common/pagination-params.type";
import { getRequest } from "@functions/api";
import { IRequestBuilder, RequestBuilder } from "@functions/api/request-builder";
import { CityResponse } from "@/types/cities";


interface ICityRepository {
  getPaginatedCities(params: PaginationParams): Promise<PaginatedList<CityResponse>>;
  getCitiesByState(stateId: string, params: PaginationParams): Promise<PaginatedList<CityResponse>>;
}

class CityRepository implements ICityRepository {
  private static instance: CityRepository;
  private requestBuilder: IRequestBuilder;

  private constructor(requestBuilder: IRequestBuilder) {
    this.requestBuilder = requestBuilder;
  }

  public static getInstance(requestBuilder: IRequestBuilder): CityRepository {
    if (!CityRepository.instance) {
      CityRepository.instance = new CityRepository(requestBuilder);
    }
    return CityRepository.instance;
  }

  public async getPaginatedCities(params: PaginationParams): Promise<PaginatedList<CityResponse>> {
    const { payload } = await getRequest<PaginatedList<CityResponse>>({
      url: this.requestBuilder.buildUrl(),
      config: { params },
    });
    return payload;
  }

  public async getCitiesByState(stateId: string, params: PaginationParams): Promise<PaginatedList<CityResponse>> {
    const { payload } = await getRequest<PaginatedList<CityResponse>>({
      url: `${this.requestBuilder.buildUrl()}/get-by-state/${stateId}`,
      config: { params },
    });
    return payload;
  }

}

const requestBuilder = new RequestBuilder();
requestBuilder.setResourcePath("cities");
export const cityRepository = CityRepository.getInstance(requestBuilder);
