import { PaginatedList } from "@/types/common/responses/paginated-list.type";
import { PaginationParams } from "@/types/common/pagination-params.type";
import { getRequest } from "@functions/api";
import { IRequestBuilder, RequestBuilder } from "@functions/api/request-builder";
import { CountryResponse } from "@/types/countries";


interface ICountryRepository {
  getPaginatedCountries(params: PaginationParams): Promise<PaginatedList<CountryResponse>>;
}

class CountryRepository implements ICountryRepository {
  private static instance: CountryRepository;
  private requestBuilder: IRequestBuilder;

  private constructor(requestBuilder: IRequestBuilder) {
    this.requestBuilder = requestBuilder;
  }

  public static getInstance(requestBuilder: IRequestBuilder): CountryRepository {
    if (!CountryRepository.instance) {
      CountryRepository.instance = new CountryRepository(requestBuilder);
    }
    return CountryRepository.instance;
  }

  public async getPaginatedCountries(params: PaginationParams): Promise<PaginatedList<CountryResponse>> {
    const { payload } = await getRequest<PaginatedList<CountryResponse>>({
      url: this.requestBuilder.buildUrl(),
      config: { params },
    });
    return payload;
  }
}

const requestBuilder = new RequestBuilder();
requestBuilder.setResourcePath("countries");
export const countryRepository = CountryRepository.getInstance(requestBuilder);
