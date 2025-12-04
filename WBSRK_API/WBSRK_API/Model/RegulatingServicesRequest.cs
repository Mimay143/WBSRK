namespace WBSRK_API.Model
{
    public class RegulatingServicesRequest
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string TypeOfRegulatingService { get; set; }
        public string PurposeOfRequest { get; set; }
        public string ProjectLocationOnSiteAffected { get; set; }
        public int IntendedDurationInMonths { get; set; }
        public string ValidIdNumber { get; set; }
    }

}
