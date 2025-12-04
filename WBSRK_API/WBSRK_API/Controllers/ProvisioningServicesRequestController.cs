using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WBSRK_API.DataContext;
using WBSRK_API.Model;
using WBSRK_API.Model.DTO;

namespace WBSRK_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProvisioningServicesRequestController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProvisioningServicesRequestController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProvisioningServicesRequest>>> GetAll()
        {
            var data = await _context.ProvisioningServiceRequests.Include(x => x.Applicant).
                Select( x => new
                {
                    x.Id,
                    x.TypeOfProvisioningRequest,
                    x.PurposeOfRequest,
                    x.RequestedQuantityArea,
                    x.ValidIdNumber,
                    x.IntendedUsePeriodInMonths,
                    Applicant = new ApplicantDTO
                    {
                        FullName = x.Applicant.FullName ?? null,
                        Address = x.Applicant.Address,
                        ContactNumber = x.Applicant.ContactNumber,
                        EmailAddress = x.Applicant.EmailAddress,
                    }
                }).ToListAsync();
            return Ok(data);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ProvisioningServicesRequest>> Get(int id)
        {
            var item = await _context.ProvisioningServiceRequests.FindAsync(id);
            if (item == null) return NotFound();
            return item;
        }

        [HttpPost]
        public async Task<ActionResult> Create(ProvisioningServicesRequest model)
        {
            if (model.Applicant != null)
            {
                model.Applicant.Status = "Pending";
                model.Applicant.Created = DateTime.Now;
                _context.Applicants.Add(model.Applicant);
                await _context.SaveChangesAsync();

                model.ApplicantId = model.Applicant.Id;
            }

            _context.ProvisioningServiceRequests.Add(model);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Request successfully submitted!" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, ProvisioningServicesRequest model)
        {
            if (id != model.Id) return BadRequest();

            _context.Entry(model).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var model = await _context.ProvisioningServiceRequests.FindAsync(id);
            if (model == null) return NotFound();

            _context.ProvisioningServiceRequests.Remove(model);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
