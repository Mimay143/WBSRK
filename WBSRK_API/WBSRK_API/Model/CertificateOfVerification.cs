namespace WBSRK_API.Model
{
    public class CertificateOfVerification
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string SourceOfLumberPlantationFacility { get; set; }
        public string SpeciesOfTimber { get; set; }
        public double VolumeInCubicMeters { get; set; }
        public string Destination { get; set; }
        public string PurposeOfTransport { get; set; }
    }

}
