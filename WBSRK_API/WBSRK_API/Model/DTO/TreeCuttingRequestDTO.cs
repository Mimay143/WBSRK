namespace WBSRK_API.Model.DTO
{
    public class TreeCuttingRequestDTO
    {
        public string? Applicant { get; set; }
        public string? PropertyAddress { get; set; }
        public int NumberOfTrees { get; set; }
        public string? ReasonForCutting { get; set; }
        public IFormFile? SupportingDocumentsFile { get; set; }
    }
}
