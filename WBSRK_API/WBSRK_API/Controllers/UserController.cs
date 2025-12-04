using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WBSRK_API.DataContext;
using WBSRK_API.Model;
using WBSRK_API.Model.DTO;
using WBSRK_API.Model.ViewModel;

namespace WBSRK_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UserController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<UsersViewModel>>> GetUsers()
        {
            var users = await _context.Users
                .Include(u => u.Role)
                .Select(u => new UsersViewModel
                {
                    UserName = u.UserName,
                    Password = u.Password,
                    Role = u.Role.RoleName
                })
                .ToListAsync();

            return users;
        }


        [HttpGet("{id}")]
        public async Task<ActionResult<User>> GetUser(Guid id)
        {
            var user = await _context.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.UserId == id);

            if (user == null) return NotFound();

            return user;
        }


        [HttpPost]
        public async Task<ActionResult<User>> CreateUser(UserDTO userDto)
        {
            // Validate role
            var role = await _context.Roles
                .FirstOrDefaultAsync(r => r.RoleName == userDto.RoleName);

            if (role == null)
                return BadRequest("Invalid role. Allowed roles: Admin, Staff, Client.");

            var user = new User
            {
                FullName = userDto.FullName,
                Email = userDto.Email,
                PhoneNumber = userDto.PhoneNumber,
                UserName = userDto.UserName,
                Password = userDto.Password,
                RoleId = role.RoleId 
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok(new { message = "User registered successfully" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(Guid id, UserDTO userDto)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            var role = await _context.Roles
                .FirstOrDefaultAsync(r => r.RoleName == userDto.RoleName);

            if (role == null)
                return BadRequest("Invalid role. Allowed roles: Admin, Staff, Client.");

            user.FullName = userDto.FullName;
            user.Email = userDto.Email;
            user.PhoneNumber = userDto.PhoneNumber;
            user.UserName = userDto.UserName;
            user.Password = userDto.Password;
            user.RoleId = role.RoleId;

            await _context.SaveChangesAsync();

            return NoContent();
        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
