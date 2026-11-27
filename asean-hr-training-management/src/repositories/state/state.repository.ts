import { PaginatedList } from "@/types/common/responses/paginated-list.type";
import { PaginationParams } from "@/types/common/pagination-params.type";
import { getRequest } from "@functions/api";
import { IRequestBuilder, RequestBuilder } from "@functions/api/request-builder";
import { StateResponse } from "@/types/states/responses";


interface IStateRepository {
  getPaginatedStates(params: PaginationParams): Promise<PaginatedList<StateResponse>>;
  getStatesByCountry(countryId: string, params: PaginationParams): Promise<PaginatedList<StateResponse>>;
}

class StateRepository implements IStateRepository {
  private static instance: StateRepository;
  private requestBuilder: IRequestBuilder;

  private constructor(requestBuilder: IRequestBuilder) {
    this.requestBuilder = requestBuilder;
  }

  public static getInstance(requestBuilder: IRequestBuilder): StateRepository {
    if (!StateRepository.instance) {
      StateRepository.instance = new StateRepository(requestBuilder);
    }
    return StateRepository.instance;
  }

  public async getPaginatedStates(params: PaginationParams): Promise<PaginatedList<StateResponse>> {
    const { payload } = await getRequest<PaginatedList<StateResponse>>({
      url: this.requestBuilder.buildUrl(),
      config: { params },
    });

    return payload;
  }

  public async getStatesByCountry(countryId: string, params: PaginationParams): Promise<PaginatedList<StateResponse>> {
    const { payload } = await getRequest<PaginatedList<StateResponse>>({
      url: `${this.requestBuilder.buildUrl()}/country/${countryId}`,
      config: { params },
    });

    return payload;
  }

}

const requestBuilder = new RequestBuilder();
requestBuilder.setResourcePath("states");
export const stateRepository = StateRepository.getInstance(requestBuilder);
