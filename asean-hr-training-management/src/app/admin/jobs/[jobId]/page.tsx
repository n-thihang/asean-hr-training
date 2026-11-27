export default function JobDetailPage({ params }: { params: { jobId: string } }) {
  return <div>Job Detail: {params.jobId}</div>;
}
