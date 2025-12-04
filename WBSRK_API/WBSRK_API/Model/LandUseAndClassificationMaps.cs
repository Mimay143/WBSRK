namespace WBSRK_API.Model
{
    public class LandUseAndClassificationMaps
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string TargetAreaMunicipality { get; set; }
        public string PurposeOfRequest { get; set; }
        public string PreferredDataFormat { get; set; }
        public DateTime DateNeeded { get; set; }
    }

}
