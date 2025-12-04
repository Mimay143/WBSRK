namespace WBSRK_API.Model
{
    public class PrivateLandTimberPermit
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string LotLocation { get; set; }
        public string TreeSpecies { get; set; }
        public int EstimatedNumberOfTrees { get; set; }
        public string LandTitleReference { get; set; }
        public string PurposeOfHarvesting { get; set; }
    }

}
