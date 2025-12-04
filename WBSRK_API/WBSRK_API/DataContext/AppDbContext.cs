using Microsoft.EntityFrameworkCore;
using WBSRK_API.Model;
using WBSRK_API.Model.DTO;

namespace WBSRK_API.DataContext
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // ---------------------------
        // User & Roles
        // ---------------------------
        public DbSet<User> Users { get; set; }
        public DbSet<Role> Roles { get; set; }

        // ---------------------------
        // Common
        // ---------------------------
        public DbSet<Applicant> Applicants { get; set; }

        // ---------------------------
        // Biodiversity Services
        // ---------------------------
        public DbSet<ProvisioningServicesRequest> ProvisioningServiceRequests { get; set; }
        public DbSet<RegulatingServicesRequest> RegulatingServiceRequests { get; set; }
        public DbSet<CulturalServiceRequest> CulturalServiceRequests { get; set; }
        public DbSet<SupportingServicesRequest> SupportingServiceRequests { get; set; }

        // ---------------------------
        // Forestry Services
        // ---------------------------
        public DbSet<PrivateTreePlantationRegistration> PrivateTreePlantationRegistrations { get; set; }
        public DbSet<ChainsawRegistration> ChainsawRegistrations { get; set; }
        public DbSet<CertificateOfVerification> CertificateOfVerifications { get; set; }
        public DbSet<PrivateLandTimberPermit> PrivateLandTimberPermits { get; set; }

        // ---------------------------
        // Map-Based Services
        // ---------------------------
        public DbSet<LandUseAndClassificationMaps> LandUseClassificationMaps { get; set; }
        public DbSet<ForestManagementServiceRequest> ForestManagementServiceRequests { get; set; }
        public DbSet<ProtectedAreaMapping> ProtectedAreaMappings { get; set; }
        public DbSet<HazardAndRiskMaps> HazardAndRiskMaps { get; set; }

        // ---------------------------
        // Land Services
        // ---------------------------
        public DbSet<TreeCuttingPermit> TreeCuttingPermits { get; set; }
        public DbSet<EnvironmentalImpactAssessment> EnvironmentalImpactAssessments { get; set; }
        public DbSet<LandUseZoningConsultation> LandUseZoningConsultations { get; set; }
        public DbSet<UrbanGreeningProgram> UrbanGreeningPrograms { get; set; }

        public DbSet<InformationManagementDTO> InformationManagementView { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed default roles
            modelBuilder.Entity<Role>().HasData(
                new Role { RoleId = 1, RoleName = "Admin" },
                new Role { RoleId = 2, RoleName = "Staff" },
                new Role { RoleId = 3, RoleName = "Client" }
            );

            modelBuilder.Entity<InformationManagementDTO>().HasNoKey();
        }
    }
}
