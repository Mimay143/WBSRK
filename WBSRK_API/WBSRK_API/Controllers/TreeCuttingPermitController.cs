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
    public class TreeCuttingPermitController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TreeCuttingPermitController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TreeCuttingPermit>>> GetAll()
        {
            return await _context.TreeCuttingPermits.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<TreeCuttingPermit>> Get(int id)
        {
            var item = await _context.TreeCuttingPermits.FindAsync(id);
            return item == null ? NotFound() : item;
        }

        [HttpPost]
        [RequestSizeLimit(10_000_000)]
        public async Task<ActionResult> Create([FromForm] TreeCuttingRequestDTO model)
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
                string supportingDocument = null;
                if (model.SupportingDocumentsFile != null)
                {
                    supportingDocument = Path.Combine(uploadsFolder, model.SupportingDocumentsFile.FileName);
                    using var stream = new FileStream(supportingDocument, FileMode.Create);
                    await model.SupportingDocumentsFile.CopyToAsync(stream);
                }

                // Map to entity
                var application = new TreeCuttingPermit
                {
                    ApplicantId = applicant?.Id ?? 0,
                    PropertyAddress = model.PropertyAddress,
                    NumberOfTrees = model.NumberOfTrees,
                    ReasonForCutting = model.ReasonForCutting,
                    UploadedSupportingDocumentsFilePath = supportingDocument
                };

 
                _context.TreeCuttingPermits.Add(application);
                await _context.SaveChangesAsync();


                return Ok(new { message = "Request successfully submitted!" });
            }

            return BadRequest("Applicant data is missing");
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, TreeCuttingPermit model)
        {
            if (id != model.Id) return BadRequest();

            _context.Entry(model).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var model = await _context.TreeCuttingPermits.FindAsync(id);
            if (model == null) return NotFound();

            _context.TreeCuttingPermits.Remove(model);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
