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
    public class InformationManagementController : ControllerBase
    {
        private readonly AppDbContext _context;

        public InformationManagementController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<InformationManagementDTO>>> GetAll()
        {
            var result = await _context.InformationManagementView
                .FromSqlRaw(@"
                   SELECT 
                   a.Id AS ApplicantId,
                   a.FullName AS Applicant,
                   'Certificate of Verifications' AS TableName,
	               a.Status,
	               a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM CertificateOfVerifications cov WHERE cov.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Chainsaw Registrations'  AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM ChainsawRegistrations cr WHERE cr.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Cultural Service Requests'  AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM CulturalServiceRequests csr WHERE csr.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Forest Management Service Requests'  AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM ForestManagementServiceRequests fmsr WHERE fmsr.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Hazard and Risk Maps'  AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM HazardAndRiskMaps hrm WHERE hrm.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Land Use Classification Maps'  AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM LandUseClassificationMaps lucm WHERE lucm.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Land Use Zoning Consultations' AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM LandUseZoningConsultations luzc WHERE luzc.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Private Land Timber Permits' AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM PrivateLandTimberPermits pltp WHERE pltp.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Private Tree Plantation Registrations' AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM PrivateTreePlantationRegistrations ptpr WHERE ptpr.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Protected Area Mappings' AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM ProtectedAreaMappings pam WHERE pam.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Provisioning Service Requests' AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM ProvisioningServiceRequests psr WHERE psr.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Regulating Service Requests' AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM RegulatingServiceRequests rsr WHERE rsr.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Supporting Service Requests' AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM SupportingServiceRequests ssr WHERE ssr.ApplicantId = a.Id)

                   UNION ALL 
                   SELECT a.Id AS ApplicantId, a.FullName, 'Tree Cutting Permits'  AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM TreeCuttingPermits tcp WHERE tcp.ApplicantId = a.Id)

                   UNION ALL
                   SELECT a.Id AS ApplicantId, a.FullName, 'Urban Greening Programs'  AS TableName, a.Status,
	                   a.Created
                   FROM Applicants a
                   WHERE EXISTS (SELECT 1 FROM UrbanGreeningPrograms ugp WHERE ugp.ApplicantId = a.Id)

                   ORDER BY ApplicantId, TableName, Status, Created
        ")
                .ToListAsync();

            return Ok(result);
        }

    }
}
