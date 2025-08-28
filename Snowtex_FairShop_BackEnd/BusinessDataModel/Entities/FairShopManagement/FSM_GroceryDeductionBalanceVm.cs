using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class FSM_GroceryDeductionBalanceVm
    {
        public long Id { get; set; }
        public long PayrollId { get; set; }
        public int Year { get; set; }
        public int Month { get; set; }
        public int NextMonth { get; set; }
    }
}
