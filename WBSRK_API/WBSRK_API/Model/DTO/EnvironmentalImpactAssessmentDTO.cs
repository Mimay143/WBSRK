namespace WBSRK_API.Model.DTO
{
    public class EnvironmentalImpactAssessmentDTO
    {
        public string? ProjectName { get; set; }
        public string? Applicant {  get; set; }
        public string? ProponentOrganizationName { get; set; }
        public string? ProjectLocation {  get; set; }
        public string? SummaryOfEnvironmentImpact { get; set; }
        public IFormFile? UploadeEIAORIEEDocumentFile { get; set; }
    }
}
