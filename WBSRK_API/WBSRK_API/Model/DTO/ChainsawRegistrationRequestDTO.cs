namespace WBSRK_API.Model.DTO
{
    public class ChainsawRegistrationRequestDTO
    {
        public string? Applicant { get; set; }
        public IFormFile? ProofOfOwnershipFile { get; set; }
        public string? PurposeOfChainsawUse { get; set; }
        public IFormFile? ChainsawPhotoWithSerialNumberFile { get; set; }
    }
}
