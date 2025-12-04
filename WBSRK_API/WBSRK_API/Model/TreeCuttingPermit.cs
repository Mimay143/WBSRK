using System.ComponentModel.DataAnnotations.Schema;

namespace WBSRK_API.Model
{
    public class TreeCuttingPermit
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string PropertyAddress { get; set; }
        public int NumberOfTrees { get; set; }
        public string ReasonForCutting { get; set; }
        [NotMapped]
        public IFormFile? UploadedSupportingDocumentsFile { get; set; }

        public string? UploadedSupportingDocumentsFilePath { get; set; }
    }

}
