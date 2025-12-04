namespace WBSRK_API.Model
{
    public class ForestManagementServiceRequest
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }
        public string TargetForestAreaMunicipality { get; set; }
        public string TypeOfRequest { get; set; }
        public string PurposeOfRequest { get; set; }
        public DateTime DateNeeded { get; set; }
    }

}
