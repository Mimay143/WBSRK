using System.ComponentModel.DataAnnotations.Schema;

namespace WBSRK_API.Model
{
    public class ChainsawRegistration
    {
        public int Id { get; set; }

        public int? ApplicantId { get; set; }
        public Applicant? Applicant { get; set; }

        [NotMapped]
        public IFormFile? ProofOfOwnershipFile { get; set; }
        [NotMapped]
        public IFormFile? ChainsawPhotoWithSerialNumberFile { get; set; }

        public string? ProofOfOwnershipFilePath { get; set; }
        public string? ChainsawPhotoWithSerialNumberFilePath { get; set; }

        public string? PurposeOfChainsawUse { get; set; }
    }


}
