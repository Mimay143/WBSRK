namespace WBSRK_API.Model
{
    public class SupportingServicesRequest
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string TypeOfSupportingService { get; set; }
        public string PurposeOfRequest { get; set; }
        public string ResearchSurveyLocation { get; set; }
        public string ValidIdNumber { get; set; }
    }

}
