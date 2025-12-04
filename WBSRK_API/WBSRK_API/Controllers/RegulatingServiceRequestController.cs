using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WBSRK_API.DataContext;
using WBSRK_API.Model;

namespace WBSRK_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RegulatingServiceRequestController : ControllerBase
    {
        private readonly AppDbContext _context;

        public RegulatingServiceRequestController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<RegulatingServicesRequest>>> GetAll()
        {
            return await _context.RegulatingServiceRequests.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<RegulatingServicesRequest>> Get(int id)
        {
            var item = await _context.RegulatingServiceRequests.FindAsync(id);
            return item == null ? NotFound() : item;
        }

        [HttpPost]
        public async Task<ActionResult> Create(RegulatingServicesRequest model)
        {
          
            if (model.Applicant != null)
            {
                model.Applicant.Status = "Pending";
                model.Applicant.Created = DateTime.Now;
                _context.Applicants.Add(model.Applicant);
                await _context.SaveChangesAsync();

                model.ApplicantId = model.Applicant.Id;
            }
            _context.RegulatingServiceRequests.Add(model);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Request successfully submitted!" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, RegulatingServicesRequest model)
        {
            if (id != model.Id) return BadRequest();

            _context.Entry(model).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var model = await _context.RegulatingServiceRequests.FindAsync(id);
            if (model == null) return NotFound();

            _context.RegulatingServiceRequests.Remove(model);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
