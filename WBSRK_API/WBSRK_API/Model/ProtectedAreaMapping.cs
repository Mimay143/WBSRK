namespace WBSRK_API.Model
{
    public class ProtectedAreaMapping
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string ProtectedAreaOfInterest { get; set; }
        public string PurposeOfRequest { get; set; }
        public string PreferredMapFormat { get; set; }
    }

}
