using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class fsm_item_select_vm
    {
        public int id { get; set; }
        public int value { get; set; }
        public string label { get; set; }
        public decimal weight { get; set; }
        public decimal rate { get; set; }
        public decimal localrate { get; set; }
        public decimal discount { get; set; }
        public decimal quantity { get; set; }
        public string code { get; set; }
        public string barcode { get; set; }
        public string description { get; set; }
        public string routingname { get; set; }
        public string? mainurl { get; set; }
        public int serialno { get; set; }
        public int storeid { get; set; }
        public int locationid { get; set; }
        public int parentid { get; set; }
        public int salerateyesno { get; set; }
        public decimal limitqty { get; set; }
        public string productImagebase64 { get; set; } 
        public string groupItemIds { get; set; }  
        public decimal maxOrderQty { get; set; }    
        public decimal alreadyOrderedQty { get; set; }     
        public int IsNotBalaceReduce { get; set; }      
        public int? itemgroupid { get; set; }
        public string? itemgroupname { get; set; }  
        public List<fsm_item_select_vm> itemList { get; set; } 
    }
}
