using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
   public class fsm_member_info: BaseEntry_WithOutID
    {
        public long id { get; set; }
        public string membershipno { get; set; }
        public string membername { get; set; }
        public string mobilenumber { get; set; }
        public string address { get; set; }
        public int membertype { get; set; }
        public int checkno { get; set; }
        public decimal balance { get; set; }
      //  public int? salaryyesno { get; set; }
        public long? payrollid { get; set; }
        public int? payrollconnectid { get; set; }
        public string memberimage { get; set; }
        public DateTime doj { get; set; }
        public string employeeid { get; set; }
        public string mainurl { get; set; }
        public string photo { get; set; }
        public string email { get; set; } 
        public string availableOrderTime { get; set; }  

    }
    public class fsm_approval_status_changed : BaseEntry_WithOutID
    {
        public long id { get; set; }
        public int completed { get; set; }
    }
    public class ItemStockVm
    {
        //public long Id { get; set; }
        public int ItemId { get; set; }
        public decimal Quantity { get; set; }
        //public decimal TotalAmount { get; set; }
    }
}
