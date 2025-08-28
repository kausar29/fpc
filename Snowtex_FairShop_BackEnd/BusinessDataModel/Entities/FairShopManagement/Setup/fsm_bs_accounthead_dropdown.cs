using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement.Setup
{
    public class fsm_bs_accounthead_dropdown : BaseEntry_WithOutID
    {
        public int id { get; set; }
        public int value { get; set; }
        public string label { get; set; } 
        public int debitorcredit { get; set; }
        public int includingemployee { get; set; }
        public int debitid { get; set; }
        public int creditid { get; set; }
        public int CheckVoucher { get; set; }
                                       
    }
}
