namespace WBSRK_API.Model
{
    public class ProvisioningServicesRequest
    {
        public int Id { get; set; }

        public int? ApplicantId { get; set; }
        public Applicant? Applicant { get; set; }

        public string? TypeOfProvisioningRequest { get; set; }
        public string? PurposeOfRequest { get; set; }
        public string? RequestedQuantityArea { get; set; }
        public string? ValidIdNumber { get; set; }
        public int? IntendedUsePeriodInMonths { get; set; }
    }

}
