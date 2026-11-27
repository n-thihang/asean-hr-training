import { PaginatedList } from "@/types/common/responses/paginated-list.type";
import { PaginationParams } from "@/types/common/pagination-params.type";
import { JobReponse } from "@/types/job";
import { deleteRequest, getRequest } from "@functions/api";
import { IRequestBuilder, RequestBuilder } from "@functions/api/request-builder";

interface IJobRepository {
  getPaginatedJobs(params: PaginationParams): Promise<PaginatedList<JobReponse>>;
  getDetailJob(jobId: string): Promise<JobReponse>;
  deleteJobByAdmin(jobId: string): Promise<void>;
}

class JobRepository implements IJobRepository {
  private static instance: JobRepository;
  private requestBuilder: IRequestBuilder;

  private constructor(requestBuilder: IRequestBuilder) {
    this.requestBuilder = requestBuilder;
  }

  public static getInstance(requestBuilder: IRequestBuilder): JobRepository {
    if (!JobRepository.instance) {
      JobRepository.instance = new JobRepository(requestBuilder);
    }
    return JobRepository.instance;
  }

  public async getPaginatedJobs(params: PaginationParams): Promise<PaginatedList<JobReponse>> {
    const { payload } = await getRequest<PaginatedList<JobReponse>>({
      url: this.requestBuilder.buildUrl(),
      config: { params },
    });
    return payload;
  }

  public async getDetailJob(jobId: string): Promise<JobReponse> {
    const { payload } = await getRequest<JobReponse>({
      url: this.requestBuilder.buildUrl(jobId),
    });
    return payload;
  }

  public async deleteJobByAdmin(jobId: string): Promise<void> {
    await deleteRequest<void>({
      url: this.requestBuilder.buildUrl(`admin/${jobId}`),
    });
  }
}

const requestBuilder = new RequestBuilder();
requestBuilder.setResourcePath("jobs");
export const jobRepository = JobRepository.getInstance(requestBuilder);
