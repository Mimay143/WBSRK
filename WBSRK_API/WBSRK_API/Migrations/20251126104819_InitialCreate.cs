using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace WBSRK_API.Migrations
{
    public partial class InitialCreate : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Applicants",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FullName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Address = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ContactNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EmailAddress = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Organization = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Created = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Applicants", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "EnvironmentalImpactAssessments",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ProjectName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ProponentOrganizationName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ProjectLocation = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UploadeEIAORIEEDocumentFile = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SummaryOfEnvironmentImpact = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EnvironmentalImpactAssessments", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "InformationManagementView",
                columns: table => new
                {
                    ApplicantId = table.Column<int>(type: "int", nullable: true),
                    Applicant = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TableName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Created = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                });

            migrationBuilder.CreateTable(
                name: "Roles",
                columns: table => new
                {
                    RoleId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    RoleName = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Roles", x => x.RoleId);
                });

            migrationBuilder.CreateTable(
                name: "CertificateOfVerifications",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    SourceOfLumberPlantationFacility = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SpeciesOfTimber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    VolumeInCubicMeters = table.Column<double>(type: "float", nullable: false),
                    Destination = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfTransport = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CertificateOfVerifications", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CertificateOfVerifications_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ChainsawRegistrations",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: true),
                    ProofOfOwnershipFilePath = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ChainsawPhotoWithSerialNumberFilePath = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PurposeOfChainsawUse = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ChainsawRegistrations", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ChainsawRegistrations_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "CulturalServiceRequests",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    TypeOfCulturalService = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TargetAreaOrSite = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EstimatedGroupSize = table.Column<int>(type: "int", nullable: false),
                    ValidIdNumber = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CulturalServiceRequests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CulturalServiceRequests_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ForestManagementServiceRequests",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    TargetForestAreaMunicipality = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TypeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DateNeeded = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ForestManagementServiceRequests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ForestManagementServiceRequests_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "HazardAndRiskMaps",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    AreaOfConcern = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TypeOfHazardMap = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PreferredFormat = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HazardAndRiskMaps", x => x.Id);
                    table.ForeignKey(
                        name: "FK_HazardAndRiskMaps_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "LandUseClassificationMaps",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    TargetAreaMunicipality = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PreferredDataFormat = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DateNeeded = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LandUseClassificationMaps", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LandUseClassificationMaps_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "LandUseZoningConsultations",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    LandLocationAddressOrCoordinates = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ZoningCategory = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfConsultation = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LandUseZoningConsultations", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LandUseZoningConsultations_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PrivateLandTimberPermits",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    LotLocation = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TreeSpecies = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EstimatedNumberOfTrees = table.Column<int>(type: "int", nullable: false),
                    LandTitleReference = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfHarvesting = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PrivateLandTimberPermits", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PrivateLandTimberPermits_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PrivateTreePlantationRegistrations",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    OwnerType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PlantationLocation = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TreeSpeciesPlanted = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TotalAreaInHectares = table.Column<double>(type: "float", nullable: false),
                    PurposeOfRegistration = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PrivateTreePlantationRegistrations", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PrivateTreePlantationRegistrations_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ProtectedAreaMappings",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    ProtectedAreaOfInterest = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PreferredMapFormat = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProtectedAreaMappings", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ProtectedAreaMappings_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ProvisioningServiceRequests",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: true),
                    TypeOfProvisioningRequest = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PurposeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RequestedQuantityArea = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ValidIdNumber = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IntendedUsePeriodInMonths = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProvisioningServiceRequests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ProvisioningServiceRequests_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "RegulatingServiceRequests",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    TypeOfRegulatingService = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ProjectLocationOnSiteAffected = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IntendedDurationInMonths = table.Column<int>(type: "int", nullable: false),
                    ValidIdNumber = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RegulatingServiceRequests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RegulatingServiceRequests_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "SupportingServiceRequests",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    TypeOfSupportingService = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PurposeOfRequest = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ResearchSurveyLocation = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ValidIdNumber = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SupportingServiceRequests", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SupportingServiceRequests_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "TreeCuttingPermits",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    PropertyAddress = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    NumberOfTrees = table.Column<int>(type: "int", nullable: false),
                    ReasonForCutting = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UploadedSupportingDocumentsFilePath = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TreeCuttingPermits", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TreeCuttingPermits_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "UrbanGreeningPrograms",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ApplicantId = table.Column<int>(type: "int", nullable: false),
                    BarangayOrCommunity = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EmailOrContactNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PreferredRole = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UrbanGreeningPrograms", x => x.Id);
                    table.ForeignKey(
                        name: "FK_UrbanGreeningPrograms_Applicants_ApplicantId",
                        column: x => x.ApplicantId,
                        principalTable: "Applicants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    FullName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PhoneNumber = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    UserName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Password = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    RoleId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.UserId);
                    table.ForeignKey(
                        name: "FK_Users_Roles_RoleId",
                        column: x => x.RoleId,
                        principalTable: "Roles",
                        principalColumn: "RoleId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Roles",
                columns: new[] { "RoleId", "RoleName" },
                values: new object[] { 1, "Admin" });

            migrationBuilder.InsertData(
                table: "Roles",
                columns: new[] { "RoleId", "RoleName" },
                values: new object[] { 2, "Staff" });

            migrationBuilder.InsertData(
                table: "Roles",
                columns: new[] { "RoleId", "RoleName" },
                values: new object[] { 3, "Client" });

            migrationBuilder.CreateIndex(
                name: "IX_CertificateOfVerifications_ApplicantId",
                table: "CertificateOfVerifications",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_ChainsawRegistrations_ApplicantId",
                table: "ChainsawRegistrations",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_CulturalServiceRequests_ApplicantId",
                table: "CulturalServiceRequests",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_ForestManagementServiceRequests_ApplicantId",
                table: "ForestManagementServiceRequests",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_HazardAndRiskMaps_ApplicantId",
                table: "HazardAndRiskMaps",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_LandUseClassificationMaps_ApplicantId",
                table: "LandUseClassificationMaps",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_LandUseZoningConsultations_ApplicantId",
                table: "LandUseZoningConsultations",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_PrivateLandTimberPermits_ApplicantId",
                table: "PrivateLandTimberPermits",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_PrivateTreePlantationRegistrations_ApplicantId",
                table: "PrivateTreePlantationRegistrations",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_ProtectedAreaMappings_ApplicantId",
                table: "ProtectedAreaMappings",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_ProvisioningServiceRequests_ApplicantId",
                table: "ProvisioningServiceRequests",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_RegulatingServiceRequests_ApplicantId",
                table: "RegulatingServiceRequests",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_SupportingServiceRequests_ApplicantId",
                table: "SupportingServiceRequests",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_TreeCuttingPermits_ApplicantId",
                table: "TreeCuttingPermits",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_UrbanGreeningPrograms_ApplicantId",
                table: "UrbanGreeningPrograms",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_Users_RoleId",
                table: "Users",
                column: "RoleId");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CertificateOfVerifications");

            migrationBuilder.DropTable(
                name: "ChainsawRegistrations");

            migrationBuilder.DropTable(
                name: "CulturalServiceRequests");

            migrationBuilder.DropTable(
                name: "EnvironmentalImpactAssessments");

            migrationBuilder.DropTable(
                name: "ForestManagementServiceRequests");

            migrationBuilder.DropTable(
                name: "HazardAndRiskMaps");

            migrationBuilder.DropTable(
                name: "InformationManagementView");

            migrationBuilder.DropTable(
                name: "LandUseClassificationMaps");

            migrationBuilder.DropTable(
                name: "LandUseZoningConsultations");

            migrationBuilder.DropTable(
                name: "PrivateLandTimberPermits");

            migrationBuilder.DropTable(
                name: "PrivateTreePlantationRegistrations");

            migrationBuilder.DropTable(
                name: "ProtectedAreaMappings");

            migrationBuilder.DropTable(
                name: "ProvisioningServiceRequests");

            migrationBuilder.DropTable(
                name: "RegulatingServiceRequests");

            migrationBuilder.DropTable(
                name: "SupportingServiceRequests");

            migrationBuilder.DropTable(
                name: "TreeCuttingPermits");

            migrationBuilder.DropTable(
                name: "UrbanGreeningPrograms");

            migrationBuilder.DropTable(
                name: "Users");

            migrationBuilder.DropTable(
                name: "Applicants");

            migrationBuilder.DropTable(
                name: "Roles");
        }
    }
}
