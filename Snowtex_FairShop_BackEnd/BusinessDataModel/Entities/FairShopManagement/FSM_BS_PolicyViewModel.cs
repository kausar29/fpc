using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
   public  class FSM_BS_PolicyViewModel:BaseEntry_WithOutID
    {
        public int id { get; set; }
        public DateTime effectiveDate { get; set; }
        public decimal? fixedAmount { get; set; }
        public int? salaryPercent { get; set; }
        public int pFYesNo { get; set; }
        public int? pFPercent { get; set; }
        public int categoryId { get; set; }
    }
}
