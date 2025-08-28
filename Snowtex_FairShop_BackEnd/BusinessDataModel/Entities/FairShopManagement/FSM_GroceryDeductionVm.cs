using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class FSM_GroceryDeductionVm
    {
        public long Id { get; set; }
        public int ReferType { get; set; } //0=fpc, 1=fire
        public long PayrollId { get; set; }
       // public string EmployeeID { get; set; }
       // public string EmployeeName { get; set; }
        public decimal Balance { get; set; }
        public int Year { get; set; }
       // public int Month { get; set; }
        //public string DesignationName { get; set; }
        //public string DepartmentName { get; set; }
        //public string SectionName { get; set; }
        public DateTime Doj { get; set; }
        //public decimal Amount { get; set; }
       // public string UrlText { get; set; }
    }
}
