namespace WBSRK_API.Model
{
    public class Applicant
    {
        public int Id { get; set; }

        public string FullName { get; set; }
        public string? Address { get; set; }
        public string? ContactNumber { get; set; }
        public string? EmailAddress { get; set; }
        public string? Organization {  get; set; }
        public DateTime? Created { get; set; }
        public string? Status { get; set; }
        public ICollection<ProvisioningServicesRequest>? ProvisioningRequests { get; set; }
        public ICollection<RegulatingServicesRequest>? RegulatingRequests { get; set; }
        public ICollection<CulturalServiceRequest>? CulturalServiceRequests { get; set; }
        public ICollection<SupportingServicesRequest>? SupportingServicesRequests { get; set; }
    }
}
