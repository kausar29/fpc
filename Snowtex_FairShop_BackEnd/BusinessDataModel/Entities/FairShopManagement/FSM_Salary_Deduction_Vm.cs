using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class FSM_Salary_Deduction_Vm
    {
        public long Id { get; set; }
        public long PayrollId { get; set; }
        public long PayrollConnectId { get; set; }
        public string MemberShipNo { get; set; }
        public decimal TotalAmount { get; set; }
    }
}
