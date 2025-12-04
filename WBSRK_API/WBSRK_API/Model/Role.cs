using System.ComponentModel.DataAnnotations;

namespace WBSRK_API.Model
{
    public class Role
    {
        [Key]
        public int RoleId { get; set; } 

        public string RoleName { get; set; }

        public ICollection<User> Users { get; set; }
    }

}
