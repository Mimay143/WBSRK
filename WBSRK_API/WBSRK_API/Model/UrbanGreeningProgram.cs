namespace WBSRK_API.Model
{
    public class UrbanGreeningProgram
    {
        public int Id { get; set; }

        public int ApplicantId { get; set; }
        public Applicant Applicant { get; set; }

        public string BarangayOrCommunity { get; set; }
        public string EmailOrContactNumber { get; set; }
        public string PreferredRole { get; set; }
    }

}
