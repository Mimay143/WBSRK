using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;
using WBSRK_API.DataContext;
using WBSRK_API.Model;
using WBSRK_API.Model.DTO;

namespace WBSRK_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChainsawRegistrationController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChainsawRegistrationController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ChainsawRegistration>>> GetAll()
        {
            return await _context.ChainsawRegistrations.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ChainsawRegistration>> Get(int id)
        {
            var item = await _context.ChainsawRegistrations.FindAsync(id);
            return item == null ? NotFound() : item;
        }

        [HttpPost]
        [RequestSizeLimit(10_000_000)]
        public async Task<ActionResult> Create([FromForm] ChainsawRegistrationRequestDTO model)
        {
            if (!string.IsNullOrEmpty(model.Applicant))
            {
                // Deserialize applicant
                var applicant = JsonSerializer.Deserialize<Applicant>(
                    model.Applicant,
                    new JsonSerializerOptions { PropertyNameCaseInsensitive = true }
                );

                if (applicant != null)
                {
                   applicant.Status = "Pending";
                   applicant.Created = DateTime.Now;
                    _context.Applicants.Add(applicant);
                    await _context.SaveChangesAsync();
                }

                // Ensure Uploads folder exists
                string uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "Uploads");
                if (!Directory.Exists(uploadsFolder))
                    Directory.CreateDirectory(uploadsFolder);

                // Save Proof of Ownership
                string proofPath = null;
                if (model.ProofOfOwnershipFile != null)
                {
                    proofPath = Path.Combine(uploadsFolder, model.ProofOfOwnershipFile.FileName);
                    using var stream = new FileStream(proofPath, FileMode.Create);
                    await model.ProofOfOwnershipFile.CopyToAsync(stream);
                }

                // Save Chainsaw Photo
                string chainsawPath = null;
                if (model.ChainsawPhotoWithSerialNumberFile != null)
                {
                    chainsawPath = Path.Combine(uploadsFolder, model.ChainsawPhotoWithSerialNumberFile.FileName);
                    using var stream = new FileStream(chainsawPath, FileMode.Create);
                    await model.ChainsawPhotoWithSerialNumberFile.CopyToAsync(stream);
                }

                // Map to entity
                var registration = new ChainsawRegistration
                {
                    ApplicantId = applicant?.Id ?? 0,
                    ProofOfOwnershipFilePath = proofPath,
                    PurposeOfChainsawUse = model.PurposeOfChainsawUse,
                    ChainsawPhotoWithSerialNumberFilePath = chainsawPath
                };

                _context.ChainsawRegistrations.Add(registration);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Request successfully submitted!" });
            }

            return BadRequest("Applicant data is missing");
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, ChainsawRegistration model)
        {
            if (id != model.Id) return BadRequest();

            _context.Entry(model).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var model = await _context.ChainsawRegistrations.FindAsync(id);
            if (model == null) return NotFound();

            _context.ChainsawRegistrations.Remove(model);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
