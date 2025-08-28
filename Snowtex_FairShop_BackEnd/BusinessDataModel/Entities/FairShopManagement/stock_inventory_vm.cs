using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class stock_inventory_vm : BaseEntry_WithOutID
    {
        public long id { get; set; }
        public int itemid { get; set; }
        public int storeid { get; set; }
        public int transactiontypeid { get; set; }
        public int locationmappingid { get; set; }
        public string itemcode { get; set; }
        public string itemname { get; set; }
        public string barcode { get; set; }
        public string mesurementunitname { get; set; }
        public decimal quantity { get; set; }
        public decimal purchaseamount { get; set; }
        public decimal salesamount { get; set; }
        public decimal lastqty { get; set; }
        public decimal purchaserate { get; set; }
        public decimal lastsalesrate { get; set; }
        public decimal lastsalesqty { get; set; }
        public decimal balance { get; set; }
        public int isopening { get; set; }
        public int? inventoryid { get; set; }
        public DateTime transactiondate { get; set; }
        public decimal todaysaleqty { get; set; }
        public decimal todaytotalsale { get; set; } 
        public string groupItemIds { get; set; }  
        public decimal weight { get; set; }  
        public decimal salesRate { get; set; }  
        public decimal localRate { get; set; }   
        public int inventoryStoreId { get; set; }    

    }

    public class stock_inventory_split_vm
    {
        public int itemid { get; set; }
        public int storeid { get; set; }
        public decimal quantity { get; set; }
        public decimal weight { get; set; }
        public decimal actualQty { get; set; }
        public decimal salesRate { get; set; }
        public decimal localRate { get; set; } 
    }

}
