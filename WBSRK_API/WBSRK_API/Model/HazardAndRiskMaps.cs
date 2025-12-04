namespace WBSRK_API.Model
{
    public class HazardAndRiskMaps
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string AreaOfConcern { get; set; }
        public string TypeOfHazardMap { get; set; }
        public string PreferredFormat { get; set; }
        public string PurposeOfRequest { get; set; }
    }

}
