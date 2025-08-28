using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.Security
{
    public class Emp_EmployeeData
    {
       public long Id { get; set; }
        public string EmployeeID { get; set; }
        public string PunchCardNo { get; set; }
        public string EmployeeName { get; set; }
        public string EmployeeBnName { get; set; }
        public string NationalID { get; set; }
        public string ManualID { get; set; }
        public string BioRegistrationNo { get; set; }
        public DateTime Doj { get; set; }
        public DateTime Dob { get; set; }
        public DateTime? Dos { get; set; }
        public int BloodGroup { get; set; }
        public int Gender { get; set; }
        public int Weekend { get; set; }
        public string Photo { get; set; }
        public int BankId { get; set; }
        public string AccountNo { get; set; }
        public string CardNumber { get; set; }
        public string TinNumber { get; set; }
        public int TaxYesNo { get; set; }
        public string MobileNo { get; set; }
        public string EmergencyMobileNo { get; set; }
        public string FamilyMobileNo { get; set; }
        public string PhoneNo { get; set; }
        public string EmailID { get; set; }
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
        public decimal Amount { get; set; }
        public int PayrollConnectId { get; set; }
        //public int SalaryYesNo { get; set; }
        public long PayrollId { get; set; }
        public int Active { get; set; }
        public int? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public int? LastModifiedBy { get; set; }
        public DateTime? LastModifiedOn { get; set; }
        public int SsOgNo { get; set; }
        public string Comments { get; set; }
        public TimeSpan InTime { get; set; }
        public TimeSpan OutTime { get; set; }
        public TimeSpan LunchInTime { get; set; }
        public TimeSpan LunchOutTime { get; set; }
    }
}
