namespace WBSRK_API.Model
{
    public class CulturalServiceRequest
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string TypeOfCulturalService { get; set; }
        public string PurposeOfRequest { get; set; }
        public string TargetAreaOrSite { get; set; }
        public int EstimatedGroupSize { get; set; }
        public string ValidIdNumber { get; set; }
    }

}
