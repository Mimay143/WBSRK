using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WBSRK_API.DataContext;
using WBSRK_API.Model;
using WBSRK_API.Model.DTO;
using static System.Net.Mime.MediaTypeNames;

namespace WBSRK_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EnvironmentalImpactAssessmentController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EnvironmentalImpactAssessmentController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<EnvironmentalImpactAssessment>>> GetAll()
        {
            return await _context.EnvironmentalImpactAssessments.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<EnvironmentalImpactAssessment>> Get(int id)
        {
            var item = await _context.EnvironmentalImpactAssessments.FindAsync(id);
            return item == null ? NotFound() : item;
        }

        [HttpPost]
        [RequestSizeLimit(10_000_000)]
        public async Task<ActionResult> Create([FromForm] EnvironmentalImpactAssessmentDTO model)
        {

            // Ensure Uploads folder exists
            string uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "Uploads");
            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            // Save Proof of Ownership
            string documents = null;
            if (model.UploadeEIAORIEEDocumentFile != null)
            {
                documents = Path.Combine(uploadsFolder, model.UploadeEIAORIEEDocumentFile.FileName);
                using var stream = new FileStream(documents, FileMode.Create);
                await model.UploadeEIAORIEEDocumentFile.CopyToAsync(stream);
            }

            // Map to entity
            var data = new EnvironmentalImpactAssessment
            {
                ProjectName = model.ProjectName,
                ProponentOrganizationName = model.ProponentOrganizationName,
                ProjectLocation = model.ProjectLocation,
                SummaryOfEnvironmentImpact = model.SummaryOfEnvironmentImpact,
                UploadeEIAORIEEDocumentFile = documents
            };

            _context.EnvironmentalImpactAssessments.Add(data);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Request successfully submitted!" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, EnvironmentalImpactAssessment model)
        {
            if (id != model.Id) return BadRequest();

            _context.Entry(model).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var model = await _context.EnvironmentalImpactAssessments.FindAsync(id);
            if (model == null) return NotFound();

            _context.EnvironmentalImpactAssessments.Remove(model);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
