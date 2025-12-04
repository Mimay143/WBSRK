using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WBSRK_API.DataContext;
using WBSRK_API.Model;

namespace WBSRK_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CertificateOfVerificationController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CertificateOfVerificationController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CertificateOfVerification>>> GetAll()
        {
            return await _context.CertificateOfVerifications.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CertificateOfVerification>> Get(int id)
        {
            var item = await _context.CertificateOfVerifications.FindAsync(id);
            return item == null ? NotFound() : item;
        }

        [HttpPost]
        public async Task<ActionResult> Create(CertificateOfVerification model)
        {
            if (model.Applicant != null)
            {
                model.Applicant.Status = "Pending";
                model.Applicant.Created = DateTime.Now;
                _context.Applicants.Add(model.Applicant);
                await _context.SaveChangesAsync();

                model.ApplicantId = model.Applicant.Id;
            }

            _context.CertificateOfVerifications.Add(model);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Request successfully submitted!" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, CertificateOfVerification model)
        {
            if (id != model.Id) return BadRequest();

            _context.Entry(model).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var model = await _context.CertificateOfVerifications.FindAsync(id);
            if (model == null) return NotFound();

            _context.CertificateOfVerifications.Remove(model);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
