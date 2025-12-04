namespace WBSRK_API.Model.DTO
{
    public class InformationManagementDTO
    {
        public int? ApplicantId { get; set; }
        public string Applicant { get; set; }
        public string TableName { get; set; }
        public string Status { get; set; }
        public DateTime? Created {  get; set; }

    }
}
