namespace WBSRK_API.Model
{
    public class PrivateTreePlantationRegistration
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string OwnerType { get; set; }
        public string PlantationLocation { get; set; }
        public string TreeSpeciesPlanted { get; set; }
        public double TotalAreaInHectares { get; set; }
        public string PurposeOfRegistration { get; set; }
    }

}
