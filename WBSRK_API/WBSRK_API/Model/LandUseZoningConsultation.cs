namespace WBSRK_API.Model
{
    public class LandUseZoningConsultation
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string LandLocationAddressOrCoordinates { get; set; }
        public string ZoningCategory { get; set; }
        public string PurposeOfConsultation { get; set; }
    }

}
