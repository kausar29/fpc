using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.Security
{
    public class SEC_EmployeeInfoVm : BaseEntity
    {
        public long Id { get; set; }
        public string EmployeeID { get; set; }
        public string PunchCardNo { get; set; }
        public string EmployeeName { get; set; }
        public string EmployeeBnName { get; set; }
        public DateTime Doj { get; set; }
        public DateTime Dob { get; set; }
        public DateTime? Dos { get; set; }
        public string NationalID { get; set; }
        public string ManualID { get; set; }
        public string BioRegistrationNo { get; set; }
        public string BloodGroup { get; set; }
        public int BloodGroupId { get; set; }
        public string Gender { get; set; }
        public int GenderId { get; set; }
        public int DayId { get; set; }
        public string Weekend { get; set; }

        public string Photo { get; set; }

        public string BankName { get; set; }
        public int BankId { get; set; }
        public string TinNumber { get; set; }
        public string CardNumber { get; set; }
        public string AccountNo { get; set; }
        public int TaxYesNo { get; set; }
        public string MobileNo { get; set; }
        public string EmergencyMobileNo { get; set; }
        public string FamilyMobileNo { get; set; }
        public string PhoneNo { get; set; }
        public string EmailID { get; set; }

        public string Designation { get; set; }
        public string Category { get; set; }
        public string Grade { get; set; }




        public string CompanyCode { get; set; }
        public string Unit { get; set; }
        public string Department { get; set; }
        public string Section { get; set; }
        public string SubSection { get; set; }
        public string Floor { get; set; }
        public string Line { get; set; }
        public decimal Amount { get; set; }
        public int Active { get; set; }

        public int DesignationId { get; set; }
        public int GradeId { get; set; }
        public int CategoryId { get; set; }
        public int CompanyId { get; set; }
        public int UnitId { get; set; }
        public int DepartmentId { get; set; }
        public int SectionId { get; set; }
        public int SubSectionId { get; set; }
        public int FloorId { get; set; }
        public int LineId { get; set; }
        public int PayrollConnectId { get; set; }
        public long PayrollId { get; set; }
        public DateTime CreatedBy { get; set; }
        public int CreatedOn { get; set; }
        public int LastModifiedBy { get; set; }
        public DateTime LastModifiedOn { get; set; }
        public int SsOgNo { get; set; }
        public int Comments { get; set; }
        // public int SalaryYesNo { get; set; }
        public DateTime InTime { get; set; }
        public DateTime OutTime { get; set; }
        public DateTime LunchInTime { get; set; }
        public DateTime LunchOutTime { get; set; }
    }
    public class PFCLimitVm
    {
        public long Id { get; set; }
        public string CardNo { get; set; }
        public decimal CreditLimit { get; set; }
    }
}
